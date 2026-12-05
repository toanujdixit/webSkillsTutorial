import type { SidebarLinkItem, SubjectConfig } from "@/types/navigation";
import type { LessonNavigationTarget } from "@/types/tutorial";

export function getLessons(items: SidebarLinkItem[]): SidebarLinkItem[] {
  return items.flatMap((item) => {
    const isLesson =
      ("href" in item && typeof item.href === "string") ||
      ("comingSoon" in item && item.comingSoon === true);
    const currentItem = isLesson ? [item] : [];
    const children =
      "children" in item && item.children ? getLessons(item.children) : [];
    return [...currentItem, ...children];
  });
}

function getNavigationTarget(
  lesson: SidebarLinkItem | undefined,
): LessonNavigationTarget | undefined {
  if (!lesson) return undefined;
  if ("href" in lesson && typeof lesson.href === "string") {
    return { label: lesson.label, href: lesson.href };
  }
  return { label: lesson.label, disabled: true };
}

export function getNextLesson(
  subject: SubjectConfig,
  currentSlug: string,
): LessonNavigationTarget | undefined {
  const lessons = subject.navigation.flatMap((group) => getLessons(group.items));
  const currentIndex = lessons.findIndex(
    (item) => "slug" in item && item.slug === currentSlug,
  );
  if (currentIndex < 0) return undefined;

  return getNavigationTarget(lessons[currentIndex + 1]);
}

export function getPreviousLesson(
  subject: SubjectConfig,
  currentSlug: string,
): LessonNavigationTarget | undefined {
  const lessons = subject.navigation.flatMap((group) => getLessons(group.items));
  const currentIndex = lessons.findIndex(
    (item) => "slug" in item && item.slug === currentSlug,
  );
  if (currentIndex <= 0) return undefined;

  return getNavigationTarget(lessons[currentIndex - 1]);
}
