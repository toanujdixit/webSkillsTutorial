declare module "*.mdx" {
  import type { LessonMetadata } from "./tutorial";

  export const metadata: LessonMetadata;
}
