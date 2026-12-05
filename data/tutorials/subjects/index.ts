import type { SubjectConfig, SubjectSlug } from "@/types/navigation";
import { htmlSubject } from "./html";
import { pythonSubject } from "./python";

export { htmlSubject };
export { pythonSubject } from "./python";

export const subjects = {
  html: htmlSubject,
  python: pythonSubject,
} satisfies Partial<Record<SubjectSlug, SubjectConfig>>;

export function getSubject(value: string): SubjectConfig | undefined {
  return Object.values(subjects).find((subject) => subject.slug === value);
}
