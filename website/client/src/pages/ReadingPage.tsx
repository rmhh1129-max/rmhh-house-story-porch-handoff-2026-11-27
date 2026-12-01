import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import type { ReadingChapter } from "@/content/readingContent";

type ReadingPageProps = {
  bookTitle: string;
  eyebrow: string;
  chapters: ReadingChapter[];
  showBack?: boolean;
  backHref?: string;
  backLabel?: string;
  nextLabel?: string;
  nextHref?: string;
};

export default function ReadingPage({ bookTitle, eyebrow, chapters, showBack = false, backHref = "/", backLabel = "Back", nextLabel, nextHref }: ReadingPageProps) {
  return (
    <main className="rmhh-reading-page">
      <header className="rmhh-reading-header">
        {showBack ? <Link className="rmhh-reading-back" href={backHref} aria-label={backLabel}><ArrowLeft size={16} /> {backLabel}</Link> : <span />}
        {nextLabel && nextHref ? <Link className="rmhh-reading-next" href={nextHref}>{nextLabel} <ArrowRight size={16} /></Link> : null}
      </header>
      <article className="rmhh-reading-article">
        <p className="rmhh-reading-eyebrow">{eyebrow}</p>
        <h1>{bookTitle}</h1>
        <p className="rmhh-reading-note">Selected source paragraphs are kept separate so the reading remains readable and the manuscript boundaries stay visible.</p>
        {chapters.map((chapter) => (
          <section className="rmhh-reading-chapter" key={chapter.title}>
            <h2>{chapter.title}</h2>
            {chapter.paragraphs.map((paragraph, index) => <p key={`${chapter.title}-${index}`}>{paragraph}</p>)}
          </section>
        ))}
        <footer className="rmhh-reading-footer">
          {showBack ? <Link className="rmhh-reading-back rmhh-reading-footer-link" href={backHref}><ArrowLeft size={16} /> {backLabel}</Link> : <span />}
          {nextLabel && nextHref ? <Link className="rmhh-reading-next" href={nextHref}>{nextLabel} <ArrowRight size={16} /></Link> : null}
        </footer>
      </article>
    </main>
  );
}
