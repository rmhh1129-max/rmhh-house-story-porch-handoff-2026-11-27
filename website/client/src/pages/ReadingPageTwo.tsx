import { ArrowRight, BookOpen, Fingerprint } from "lucide-react";
import { Link } from "wouter";
import { weaverOpening } from "../data/weaverOpening";

export default function ReadingPageTwo() {
  return (
    <main className="rmhh-weaver-page">
      <div className="rmhh-weaver-wash" aria-hidden="true" />
      <div className="rmhh-weaver-inner">
        <header className="rmhh-weaver-header">
          <p className="rmhh-flow-kicker"><BookOpen size={15} /> Reading room 01 / 03</p>
          <h1>Weaver’s Manuscript</h1>
          <div className="rmhh-weaver-boundary"><Fingerprint size={16} /><span>Three opening source passages · preserved as found</span></div>
        </header>
        <section className="rmhh-weaver-chapter" aria-label="Weaver's Manuscript opening passages">
          {weaverOpening.map((passage, index) => (
            <article className="rmhh-weaver-passage" key={index}>
              <span className="rmhh-weaver-index">{String(index + 1).padStart(2, "0")}</span>
              <p>{passage}</p>
            </article>
          ))}
        </section>
        <footer className="rmhh-weaver-footer">
          <p>Source text remains distinct from editorial framing. The next room opens the Thread Builder conversations.</p>
          <Link className="rmhh-flow-button" href="/page-three">Enter Thread Builder <ArrowRight size={17} /></Link>
        </footer>
      </div>
    </main>
  );
}
