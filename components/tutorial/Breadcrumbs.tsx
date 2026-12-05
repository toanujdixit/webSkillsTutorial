import Link from "next/link";
import { ChevronRight, House } from "lucide-react";
import type { BreadcrumbItem } from "@/types/tutorial";

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className="tutorial-breadcrumbs" aria-label="Breadcrumb">
      <Link href="/" aria-label="ADSchool home"><House aria-hidden="true" size={15} /></Link>
      {items.map((item, index) => (
        <span className="breadcrumb-item" key={`${item.label}-${index}`}>
          <ChevronRight aria-hidden="true" size={14} />
          {item.href && index < items.length - 1 ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
        </span>
      ))}
    </nav>
  );
}
