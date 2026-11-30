import { useState } from "react";
import { ArrowUpRight, Mail, X } from "lucide-react";
import { Link } from "wouter";

const STORY_VIDEO = "/rmhh-cart-story.mp4";

const credits = [
  { label: "Maders Matrix", href: "/books", text: "The working philosophy and the map." },
  { label: "RMHH services", href: "/sessions", text: "The public-facing service paths." },
  { label: "Cleo's Promise", href: "/archive", text: "The archive of the companion and the road." },
  { label: "Original front line", href: "/original", text: "The page that came before this landing page." },
  { label: "The House", href: "https://house.rmhh1129.org", text: "The separate technical House.", external: true },
];

export default function PublicHome() {
  const [storyOpen, setStoryOpen] = useState(false);
  const [storyEnded, setStoryEnded] = useState(false);
  const openStory = () => { setStoryEnded(false); setStoryOpen(true); };
  const closeStory = () => { setStoryOpen(false); setStoryEnded(false); };

  return (
    <main className="rmhh-landing">
      <img className="rmhh-landing-art" src="/rmhh-front-page.png" alt="RMHH colorful road landscape with mountains, books, a shopping cart, and a walking silhouette" />
      <div className="rmhh-landing-card" aria-hidden="true"><img src="/rmhh-business-card-backdrop.png" alt="" /></div>
      <div className="rmhh-landing-shade" aria-hidden="true" />

      <header className="rmhh-landing-nav">
        <Link className="rmhh-landing-contact" href="/contact" aria-label="Private Signal" title="Private Signal"><Mail size={18} /></Link>
      </header>

      <button className="rmhh-story-hotspot" type="button" aria-label="Play the story from the road, shopping cart, and walking silhouette" onClick={openStory} />

      {storyOpen && (
        <div className="rmhh-video-modal" role="dialog" aria-modal="true" aria-labelledby="rmhh-video-title" onClick={(event) => { if (event.target === event.currentTarget) closeStory(); }}>
          <div className="rmhh-video-panel">
            <button className="rmhh-video-close" type="button" aria-label="Close the story video" onClick={closeStory}><X size={22} /></button>
            <h2 id="rmhh-video-title" className="sr-only">The RMHH story</h2>
            <video src={STORY_VIDEO} controls autoPlay playsInline onEnded={() => setStoryEnded(true)}>Your browser does not support HTML video playback.</video>
            {storyEnded && (
              <section className="rmhh-post-story-credits" aria-label="Story credits">
                <p className="rmhh-credits-label">THE STORY CONTINUES THROUGH</p>
                <div className="rmhh-credit-grid">
                  {credits.map((credit) => (
                    <a key={credit.label} className="rmhh-credit" href={credit.href} target={credit.external ? "_blank" : undefined} rel={credit.external ? "noreferrer" : undefined}>
                      <strong>{credit.label}</strong><span>{credit.text}</span><ArrowUpRight size={15} />
                    </a>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
