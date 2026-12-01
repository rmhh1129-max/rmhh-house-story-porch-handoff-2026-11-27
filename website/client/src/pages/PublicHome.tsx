import { Mail } from "lucide-react";
import { Link } from "wouter";

export default function PublicHome() {
  return (
    <main className="rmhh-landing">
      <img className="rmhh-landing-art" src="/rmhh-front-page.png" alt="RMHH colorful road landscape with mountains, books, a shopping cart, and a walking silhouette" />
      <div className="rmhh-landing-card" aria-hidden="true"><img src="/rmhh-business-card-backdrop.png" alt="" /></div>
      <div className="rmhh-landing-shade" aria-hidden="true" />

      <header className="rmhh-landing-nav">
        <Link className="rmhh-landing-contact" href="/contact" aria-label="Private Signal" title="Private Signal"><Mail size={18} /></Link>
      </header>

      <Link className="rmhh-story-hotspot" href="/story" aria-label="Play the story from the road, shopping cart, and walking silhouette" />
    </main>
  );
}
