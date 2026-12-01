import ConversationRoom from "../components/ConversationRoom";
import { readingThreads } from "../data/readingThreads";

export default function ReadingPageFour() {
  return (
    <ConversationRoom
      thread={readingThreads[2]}
      roomNumber="03 / 03"
      intro="The signal room: a conversation left recognizably conversational, where the broadcast voice, the archive, and the lived texture collide without being cleaned into a monologue."
      backHref="/page-three"
      backLabel="Back to The Hollow Road"
    />
  );
}
