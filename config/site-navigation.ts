import type { TechnologyItem } from "@/types/navigation";
import { subjects } from "@/data/tutorials/navigation";

export const technologyNavigation: TechnologyItem[] = Object.values(subjects).map(
  ({ slug, label }) => ({
    slug,
    label,
    href: `/${slug}/introduction`,
  }),
);

export const primaryNavigation: { label: string; href: string }[] = [
 /* { label: "Tutorials", href: "/html/introduction" },
  { label: "Exercises", href: "/html/introduction#exercise" },
  { label: "References", href: "/html/introduction#references" },
  { label: "Quizzes", href: "/html/introduction#quiz" },*/
];
