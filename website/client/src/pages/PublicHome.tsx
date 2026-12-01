import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";

const STORY_VIDEO = "/rmhh-cart-story.mp4";
const LANDING_DELAY_MS = 4000;

export default function PublicHome() {
  const [, navigate] = useLocation();
  const [storyOpen, setStoryOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setStoryOpen(true), LANDING_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!storyOpen || !videoRef.current) return;
    void videoRef.current.play().catch(() => {
      // Some browsers require a direct gesture before audio/video playback.
      // The native video controls remain available in that case.
    });
  }, [storyOpen]);

  return (
    <main className="rmhh-landing" aria-label="RMHH front page">
      <img className="rmhh-landing-art" src="/rmhh-front-page.png" alt="RMHH colorful road landscape with mountains, books, a shopping cart, and a walking silhouette" />
      <div className="rmhh-landing-card" aria-hidden="true"><img src="/rmhh-business-card-backdrop.png" alt="" /></div>
      <div className="rmhh-landing-shade" aria-hidden="true" />
      <button className="rmhh-story-hotspot" type="button" aria-label="Open the RMHH story video" onClick={() => setStoryOpen(true)} />

      {storyOpen && (
        <div className="rmhh-video-modal" role="dialog" aria-modal="true" aria-labelledby="rmhh-video-title">
          <div className="rmhh-video-panel">
            <h2 id="rmhh-video-title" className="sr-only">The RMHH story</h2>
            <video ref={videoRef} src={STORY_VIDEO} controls autoPlay playsInline onEnded={() => navigate("/weaver")}>Your browser does not support HTML video playback.</video>
          </div>
        </div>
      )}
    </main>
  );
}
