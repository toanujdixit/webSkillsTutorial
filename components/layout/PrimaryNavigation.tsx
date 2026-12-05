import Link from "next/link";
import { Menu } from "lucide-react";
import { primaryNavigation } from "@/config/site-navigation";

export default function PrimaryNavigation() {
  function links() {
    return primaryNavigation.map((item, index) => (
      <Link
        className={index === 0 ? "learning-primary-link is-current" : "learning-primary-link"}
        href={item.href}
        key={item.label}
      >
        {item.label}
      </Link>
    ));
  }

  return (
    <>
      <nav className="learning-primary-nav" aria-label="Main navigation">
        {links()}
      </nav>
      <details className="mobile-primary-navigation">
        <summary aria-label="Open main navigation" title="Open main navigation">
          <Menu aria-hidden="true" size={18} />
        </summary>
        <nav className="mobile-primary-navigation-menu" aria-label="Main navigation">
          {links()}
        </nav>
      </details>
    </>
  );
}
