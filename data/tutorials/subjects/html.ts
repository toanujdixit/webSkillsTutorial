import type { SubjectConfig, SidebarGroup } from "@/types/navigation";
import { htmlIntroductionSidebar } from "../html-introduction";

export const htmlNavigation: SidebarGroup[] = [
  {
    title: "Getting started",
    items: [
      { label: "HTML Introduction", href: "/html/introduction", slug: "introduction" },
      { label: "HTML Editors", comingSoon: true },
      { label: "HTML Basic Examples", comingSoon: true },
    ],
  },
  {
    title: "HTML fundamentals",
    items: [
      { label: "HTML Elements", comingSoon: true },
      { label: "HTML Attributes", comingSoon: true },
      { label: "HTML Headings", comingSoon: true },
      { label: "HTML Paragraphs", comingSoon: true },
      { label: "HTML Links", comingSoon: true },
      { label: "HTML Images", comingSoon: true },
    ],
  },
  {
    title: "Explore more",
    items: [
      { label: "HTML Forms", comingSoon: true },
      { label: "HTML Media", comingSoon: true },
      { label: "HTML Reference", comingSoon: true },
    ],
  },
];

export const htmlSubject = {
  slug: "html",
  label: "HTML",
  description: "Build the structure of the web.",
  navigation: htmlNavigation,
  rightSidebar: htmlIntroductionSidebar,
} satisfies SubjectConfig;
