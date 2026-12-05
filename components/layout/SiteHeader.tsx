import Link from "next/link";
import { BookOpen, Search } from "lucide-react";
import PrimaryNavigation from "./PrimaryNavigation";
import ThemeToggle from "./ThemeToggle";

export default function SiteHeader() {
  return (
    <header className="learning-site-header">
      <Link className="learning-brand" href="/" aria-label="ADSchool home">
        <span className="learning-brand-mark" aria-hidden="true">
          <BookOpen size={19} strokeWidth={2.2} />
        </span>
        <span className="learning-brand-copy">
          <strong>ADSchool</strong>
          <small>ACADEMY OF DISCOVERY</small>
        </span>
      </Link>
      <PrimaryNavigation />
      {/* <div className="learning-header-actions">
        <form className="learning-search" role="search" action="/html/introduction">
          <Search aria-hidden="true" size={16} />
          <label className="sr-only" htmlFor="learning-search">Search tutorials</label>
          <input id="learning-search" name="q" placeholder="Search lessons..." />
          <kbd>⌘ K</kbd>
        </form>
        <ThemeToggle />
        <Link className="learning-sign-in" href="#sign-in">Sign in</Link>
      </div> */}
    </header>
  );
}
