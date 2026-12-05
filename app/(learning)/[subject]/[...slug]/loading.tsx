export default function LoadingLesson() {
  return (
    <main className="tutorial-main lesson-loading" aria-live="polite">
      <div className="loading-line loading-short" />
      <div className="loading-line loading-title" />
      <div className="loading-line" />
      <div className="loading-line loading-wide" />
      <span className="sr-only">Loading lesson...</span>
    </main>
  );
}
