import type { RightSidebarConfig, TableOfContentsItem } from "@/types/tutorial";

export const htmlIntroductionToc: TableOfContentsItem[] = [
  { id: "what-is-html", label: "What is HTML?" },
  { id: "html-document", label: "A simple HTML document" },
  { id: "how-it-works", label: "How HTML works" },
  { id: "try-it", label: "Try it yourself" },
];

export const htmlIntroductionSidebar: RightSidebarConfig = {
  tableOfContents: htmlIntroductionToc,
  relatedTopics: [
    { label: "HTML Editors", href: "#references" },
    { label: "HTML Elements", href: "#references" },
  ],
  resources: [{ label: "Semantic HTML checklist", href: "#references" }],
  promotion: {
    title: "Make it yours",
    description: "Save your place and keep your learning journey moving.",
    linkLabel: "Create a free account",
    href: "#sign-in",
  },
};
