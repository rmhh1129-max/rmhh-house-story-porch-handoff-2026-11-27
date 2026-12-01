import ConversationRoom from "../components/ConversationRoom";
import { readingThreads } from "../data/readingThreads";

export default function ReadingPageThree() {
  return (
    <ConversationRoom
      thread={readingThreads[1]}
      roomNumber="02 / 03"
      heading="Thread Builder"
      intro="A full conversation, released in chapter-sized fragments. The raw exchange stays visible; the reader decides when to ask for the next signal."
      backHref="/page-two"
      backLabel="Back to Love and Presence"
      nextHref="/page-four"
      nextLabel="Enter Brother Matthew's Transmission"
    />
  );
}
