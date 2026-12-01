import ReadingPage from "./ReadingPage";
import { threadBuilderChapters } from "@/content/readingContent";

export default function ThreadBuilder() {
  return <ReadingPage bookTitle="The Thread Builder Manuscript" eyebrow="RMHH / SECOND READING PAGE" chapters={threadBuilderChapters} showBack backHref="/weaver" backLabel="Back to Weaver" nextLabel="Contact" nextHref="/contact" />;
}
