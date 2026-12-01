import { useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, Clock3, Fingerprint, Radio, UserRound, WandSparkles } from "lucide-react";
import { Link } from "wouter";
import type { ReadingThread } from "../data/readingThreads";

type ConversationRoomProps = {
  thread: ReadingThread;
  roomNumber: string;
  intro: string;
  heading?: string;
  backHref?: string;
  backLabel?: string;
  nextHref?: string;
  nextLabel?: string;
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(value));
}

function formatTimestamp(value: string) {
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }).format(new Date(value));
}

export default function ConversationRoom({
  thread,
  roomNumber,
  intro,
  heading,
  backHref,
  backLabel,
  nextHref,
  nextLabel,
}: ConversationRoomProps) {
  const fragmentSize = 8;
  const [visibleCount, setVisibleCount] = useState(fragmentSize);
  const visibleTurns = thread.turns.slice(0, visibleCount);
  const hasMoreTurns = visibleCount < thread.turns.length;
  const fragmentNumber = Math.ceil(visibleCount / fragmentSize);
  const fragmentTotal = Math.ceil(thread.turns.length / fragmentSize);

  return (
    <main className="rmhh-conversation-room">
      <div className="rmhh-room-aurora" aria-hidden="true" />
      <div className="rmhh-room-grid" aria-hidden="true" />
      <header className="rmhh-room-header">
        <div className="rmhh-room-header-top">
          <p className="rmhh-flow-kicker"><Radio size={15} /> Reading room {roomNumber}</p>
          <span className="rmhh-room-live"><i /> source thread active</span>
        </div>
        <div className="rmhh-room-title-grid">
          <div>
            <p className="rmhh-room-overline">Thread Builder · chapter fragment {String(fragmentNumber).padStart(2, "0")} / {String(fragmentTotal).padStart(2, "0")}</p>
            <h1>{heading ?? thread.title}</h1>
            <p className="rmhh-room-intro">{intro}</p>
          </div>
          <aside className="rmhh-room-source-card">
            <p className="rmhh-reading-label">SOURCE CARD</p>
            <strong>Thread {String(thread.number).padStart(4, "0")}</strong>
            <dl>
              <div><dt>turns</dt><dd>{thread.userTurns + thread.assistantTurns}</dd></div>
              <div><dt>created</dt><dd>{formatDate(thread.created)}</dd></div>
              <div><dt>layers</dt><dd>USER / ASSISTANT</dd></div>
            </dl>
            <code>{thread.conversationId}</code>
          </aside>
        </div>
      </header>

      <section className="rmhh-room-boundary" aria-label="Source boundary">
        <Fingerprint size={17} />
        <p><strong>Source boundary.</strong> USER turns are raw conversation content. ASSISTANT turns are generated responses. This room preserves both without presenting them as the same voice.</p>
      </section>

      <section className="rmhh-thread" aria-label={`${thread.title} conversation`}>
        <div className="rmhh-thread-spine" aria-hidden="true" />
        {visibleTurns.map((turn, index) => {
          const isUser = turn.role === "user";
          return (
            <article className={`rmhh-turn ${isUser ? "is-user" : "is-assistant"}`} key={`${thread.conversationId}-${index}`}>
              <div className="rmhh-turn-marker" aria-hidden="true">
                {isUser ? <UserRound size={16} /> : <WandSparkles size={16} />}
              </div>
              <div className="rmhh-turn-card">
                <div className="rmhh-turn-meta">
                  <span className="rmhh-turn-speaker">{isUser ? "Matthew · USER" : "Assistant · GENERATED"}</span>
                  <time dateTime={turn.timestamp}><Clock3 size={13} /> {formatTimestamp(turn.timestamp)}</time>
                </div>
                <div className="rmhh-turn-text">{turn.text}</div>
              </div>
            </article>
          );
        })}
        {hasMoreTurns && (
          <div className="rmhh-fragment-reveal">
            <p>There is more in this conversation, but not all of it has to arrive at once.</p>
            <button type="button" className="rmhh-fragment-button" onClick={() => setVisibleCount((count) => Math.min(count + fragmentSize, thread.turns.length))}>
              Read the next fragment <ArrowDown size={16} />
            </button>
          </div>
        )}
      </section>

      <footer className="rmhh-room-footer">
        <div>
          <p className="rmhh-reading-label">END OF THREAD {String(thread.number).padStart(4, "0")}</p>
          <p className="rmhh-room-footnote">The archive continues. This room offers a chapter at a time, leaving the next signal just beyond the page.</p>
        </div>
        <nav className="rmhh-flow-navigation" aria-label="Reading room navigation">
          {backHref && backLabel ? <Link className="rmhh-flow-secondary-button" href={backHref}><ArrowLeft size={17} /> {backLabel}</Link> : <span />}
          {nextHref && nextLabel ? <Link className="rmhh-flow-button" href={nextHref}>{nextLabel} <ArrowRight size={17} /></Link> : <Link className="rmhh-flow-secondary-button" href="/page-three">Back to page three <ArrowLeft size={17} /></Link>}
        </nav>
      </footer>
    </main>
  );
}
