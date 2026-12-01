import ReadingPage from "./ReadingPage";
import { weaverChapters } from "@/content/readingContent";

export default function Weaver() {
  return <ReadingPage bookTitle="The Weaver Manuscript" eyebrow="RMHH / FIRST READING PAGE" chapters={weaverChapters} nextLabel="ThreadBuilder" nextHref="/thread-builder" />;
}
