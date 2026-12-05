import Link from "next/link";

export default function LessonNotFound() {
  return (
    <main className="tutorial-main lesson-not-found">
      <span>404 · LESSON NOT FOUND</span>
      <h1>We can’t find that lesson.</h1>
      <p>It may have moved, or it may not be part of the learning path yet.</p>
      <Link href="/html/introduction">Return to HTML Introduction</Link>
    </main>
  );
}
