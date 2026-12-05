import type { SubjectConfig } from "@/types/navigation";
import { htmlIntroductionToc } from "@/data/tutorials/html-introduction";
import Callout from "./Callout";
import CodeExample from "./CodeExample";
import ExerciseCard from "./ExerciseCard";
import MainContent from "./MainContent";
import TryItYourself from "./TryItYourself";
import { getNextLesson } from "@/lib/tutorial-navigation";

interface HtmlIntroductionContentProps {
  subject: SubjectConfig;
}

export default function HtmlIntroductionContent({
  subject,
}: HtmlIntroductionContentProps) {
  return (
    <MainContent
      breadcrumbs={[
        { label: subject.label, href: `/${subject.slug}/introduction` },
        { label: `${subject.label} Introduction` },
      ]}
      description="Learn the building blocks of every web page and write your first lines of HTML."
      difficulty="Beginner"
      readingTime="5 min read"
      subject={subject.label}
      tableOfContents={htmlIntroductionToc}
      title={`${subject.label} Introduction`}
      next={getNextLesson(subject, "introduction")}
    >
      <section id="what-is-html" className="tutorial-section">
        <h2>What is HTML?</h2>
        <p>
          HTML (HyperText Markup Language) is the standard language used to describe the structure
          of a web page. It tells a browser which parts of your content are headings, paragraphs,
          links, images, and more.
        </p>
        <p>
          HTML uses <strong>elements</strong> to label content. Most elements have an opening tag,
          some content, and a closing tag.
        </p>
        <Callout title="Think of HTML as the structure">
          HTML gives your page meaning and order. CSS adds its visual style, while JavaScript can
          make it interactive.
        </Callout>
      </section>

      <section id="html-document" className="tutorial-section">
        <h2>A simple HTML document</h2>
        <p>
          Here is a small, complete HTML page. The doctype tells the browser to use modern HTML, and
          the content inside <code>&lt;body&gt;</code> is what visitors see.
        </p>
        <CodeExample
          title="Your first HTML page"
          code={`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <title>My first page</title>
  </head>
  <body>
    <h1>Hello, world!</h1>
    <p>I'm learning HTML with ADSchool.</p>
  </body>
</html>`}
        />
      </section>

      <section id="how-it-works" className="tutorial-section">
        <h2>How HTML works</h2>
        <p>
          A browser reads your HTML from top to bottom and turns its elements into the page you see.
          For example, <code>&lt;h1&gt;</code> marks the most important heading, and{" "}
          <code>&lt;p&gt;</code> marks a paragraph.
        </p>
        <Callout title="Good to know" variant="warning">
          HTML describes content, not appearance. Use semantic elements to make your pages easier to
          understand for people and assistive technologies.
        </Callout>
      </section>

      <section id="try-it" className="tutorial-section">
        <h2>Try it yourself</h2>
        <p>Change the heading or paragraph in this example and see what your browser displays.</p>
        <TryItYourself
          code={`<h1>My first page</h1>
<p>I'm learning HTML with ADSchool.</p>`}
          description="Start with a heading and a paragraph."
          title="Write your first markup"
        />
      </section>

      <ExerciseCard
        description="Add a heading and a paragraph to make a tiny HTML page."
        href="#try-it"
        title="Create your first page"
      />
      <div id="references" className="lesson-reference-note">
        <strong>Keep exploring</strong>
        <span>HTML elements and attributes are the next building blocks to learn.</span>
      </div>
      <div id="quiz" className="lesson-reference-note">
        <strong>Quick check</strong>
        <span>Can you explain what the HTML doctype does?</span>
      </div>
    </MainContent>
  );
}
