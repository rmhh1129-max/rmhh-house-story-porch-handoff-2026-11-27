#!/usr/bin/env python3
"""Safe local automation helper for RMHH website updates.

This helper deliberately manages source updates only. It validates the website,
creates attributed local commits, and can push a feature branch. It never
pushes main/1-duck, force-pushes, changes DNS, or publishes production.
"""
from __future__ import annotations

import argparse
import json
import shlex
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
WEBSITE = ROOT / "website"
MANIFEST = WEBSITE / "client/public/manus-routes.json"
PROTECTED_BRANCHES = {"main", "master", "1-duck"}
TRAILER = "Co-authored-by: Manus <dev-agent@manus.ai>"
EXPECTED_REPOSITORY = "rmhh-house-story-porch-handoff-2026-11-27"


def run(command: list[str], *, cwd: Path = ROOT, dry_run: bool = False) -> None:
    print("$", shlex.join(command))
    if dry_run:
        return
    subprocess.run(command, cwd=cwd, check=True)


def output(command: list[str], *, cwd: Path = ROOT) -> str:
    return subprocess.check_output(command, cwd=cwd, text=True).strip()


def current_branch() -> str:
    return output(["git", "branch", "--show-current"])


def remote_url(remote: str = "origin") -> str:
    return output(["git", "remote", "get-url", remote])


def verify_github_remote(remote: str = "origin") -> str:
    url = remote_url(remote)
    if "github.com" not in url:
        raise SystemExit(f"Refusing non-GitHub remote: {url}")
    if EXPECTED_REPOSITORY not in url:
        raise SystemExit(
            f"Refusing unexpected repository URL: {url}\n"
            f"Expected repository name: {EXPECTED_REPOSITORY}"
        )
    return url


def ensure_safe_branch() -> str:
    branch = current_branch()
    if not branch:
        raise SystemExit("Refusing to operate from a detached HEAD.")
    if branch in PROTECTED_BRANCHES:
        raise SystemExit(
            f"Refusing to modify protected branch '{branch}'. "
            "Use a feature branch such as rmhh-four-page-reading-flow."
        )
    return branch


def ensure_clean_index_for_commit() -> None:
    status = output(["git", "status", "--porcelain"])
    if status:
        return
    raise SystemExit("No changes to commit; the worktree is already clean.")


def validate() -> None:
    if not MANIFEST.is_file():
        raise SystemExit(f"Missing route manifest: {MANIFEST}")
    try:
        data = json.loads(MANIFEST.read_text())
    except json.JSONDecodeError as exc:
        raise SystemExit(f"Invalid route manifest: {exc}") from exc
    if not isinstance(data.get("routes"), list):
        raise SystemExit("Route manifest must contain a top-level routes array.")
    run(["pnpm", "run", "check"], cwd=WEBSITE)
    run(["pnpm", "run", "build"], cwd=WEBSITE)
    print(f"Validated {len(data['routes'])} declared routes.")


def commit(message: str, dry_run: bool = False) -> None:
    ensure_safe_branch()
    ensure_clean_index_for_commit()
    if not message.strip():
        raise SystemExit("Commit message cannot be empty.")
    run(["git", "add", "website"], dry_run=dry_run)
    run(
        ["git", "commit", "-m", message, "-m", TRAILER],
        dry_run=dry_run,
    )


def push(branch: str | None = None, remote: str = "origin", dry_run: bool = False) -> None:
    active = ensure_safe_branch()
    verify_github_remote(remote)
    target = branch or active
    if target in PROTECTED_BRANCHES:
        raise SystemExit(f"Refusing to push protected branch '{target}'.")
    if target != active:
        raise SystemExit(
            f"Refusing to push a different branch ({target}) from active branch ({active})."
        )
    run(
        ["git", "push", "--set-upstream", remote, f"HEAD:refs/heads/{target}"],
        dry_run=dry_run,
    )


def status() -> None:
    print(f"Repository: {ROOT}")
    print(f"Branch: {current_branch() or '(detached HEAD)'}")
    run(["git", "status", "--short", "--branch"])
    print("Production publication: intentionally not automated by this helper.")


def doctor(remote: str = "origin") -> None:
    """Run read-only checks for the GitHub push path."""
    url = verify_github_remote(remote)
    print(f"Remote: {url}")
    print(f"Branch: {current_branch() or '(detached HEAD)'}")
    run(["git", "ls-remote", "--heads", remote])
    if subprocess.run(["gh", "--version"], capture_output=True).returncode == 0:
        run(["gh", "auth", "status"])
    else:
        print("GitHub CLI: not installed; Git may still use an SSH agent or credential helper.")
    print("Doctor is read-only; it does not test a write or change credentials.")


def release(message: str, *, push_after: bool, dry_run: bool = False) -> None:
    validate()
    if output(["git", "status", "--porcelain"]):
        commit(message, dry_run=dry_run)
    else:
        print("No uncommitted changes; skipping commit.")
    if push_after:
        push(dry_run=dry_run)
    else:
        print("Push not requested. Use --push when the feature branch is ready.")


def parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--dry-run", action="store_true", help="Print actions without changing files or Git refs.")
    sub = p.add_subparsers(dest="command", required=True)
    sub.add_parser("status", help="Show branch and worktree status.")
    d = sub.add_parser("doctor", help="Read-only check of the GitHub remote and authentication path.")
    d.add_argument("--remote", default="origin", help="Git remote to inspect (default: origin).")
    sub.add_parser("validate", help="Run manifest, TypeScript, and production-build checks.")
    c = sub.add_parser("commit", help="Validate separately, then create an attributed local commit.")
    c.add_argument("-m", "--message", required=True, help="Commit subject.")
    pu = sub.add_parser("push", help="Push only the current feature branch; never a protected branch.")
    pu.add_argument("--branch", help="Optional explicit name; must match the current branch.")
    pu.add_argument("--remote", default="origin", help="GitHub remote to push (default: origin).")
    r = sub.add_parser("release", help="Validate, commit pending changes, and optionally push the feature branch.")
    r.add_argument("-m", "--message", default="Update RMHH website", help="Commit subject when changes exist.")
    r.add_argument("--push", action="store_true", help="Push the current feature branch after validation and commit.")
    return p


def main() -> int:
    args = parser().parse_args()
    try:
        if args.command == "status":
            status()
        elif args.command == "doctor":
            doctor(args.remote)
        elif args.command == "validate":
            validate()
        elif args.command == "commit":
            commit(args.message, dry_run=args.dry_run)
        elif args.command == "push":
            push(args.branch, args.remote, dry_run=args.dry_run)
        elif args.command == "release":
            release(args.message, push_after=args.push, dry_run=args.dry_run)
        return 0
    except subprocess.CalledProcessError as exc:
        print(f"Command failed with exit code {exc.returncode}.", file=sys.stderr)
        if exc.cmd and exc.cmd[:2] == ["git", "push"]:
            print("GitHub push failed; check connector Contents: Read and write permission.", file=sys.stderr)
        return exc.returncode or 1
    except OSError as exc:
        print(f"Unable to run helper: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
