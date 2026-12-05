import type { ReactNode } from "react";
import { Lightbulb, TriangleAlert } from "lucide-react";

interface CalloutProps {
  variant?: "info" | "warning";
  title: string;
  children: ReactNode;
}

export default function Callout({
  variant = "info",
  title,
  children,
}: CalloutProps) {
  const Icon = variant === "warning" ? TriangleAlert : Lightbulb;
  return (
    <aside className={`tutorial-callout is-${variant}`} role="note">
      <Icon aria-hidden="true" size={18} />
      <div><strong>{title}</strong><p>{children}</p></div>
    </aside>
  );
}
