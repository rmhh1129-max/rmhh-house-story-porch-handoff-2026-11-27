import { useEffect } from "react";
import { Film, Play } from "lucide-react";
import { useLocation } from "wouter";

const STORY_VIDEO = "/rmhh-cart-story.mp4";

export default function StoryVideo() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <main className="rmhh-flow-page rmhh-flow-video-page">
      <div className="rmhh-flow-inner">
        <p className="rmhh-flow-kicker"><Film size={15} /> The road opens the story</p>
        <h1>Watch the first transmission.</h1>
        <p className="rmhh-flow-lede">When the film ends, the reading flow continues forward. This page does not send you back to the landing artwork.</p>
        <div className="rmhh-flow-video-frame">
          <video
            className="rmhh-flow-video"
            src={STORY_VIDEO}
            controls
            autoPlay
            playsInline
            onEnded={() => setLocation("/page-two")}
          >
            Your browser does not support HTML video playback.
          </video>
        </div>
        <p className="rmhh-flow-caption"><Play size={14} /> The next page opens automatically when playback ends.</p>
      </div>
    </main>
  );
}
