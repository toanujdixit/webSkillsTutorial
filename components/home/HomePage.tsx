import Link from "next/link";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import SiteHeader from "@/components/layout/SiteHeader";
import TechnologyNavigation from "@/components/layout/TechnologyNavigation";
import { technologyNavigation } from "@/config/site-navigation";

export default function HomePage() {
  return (
    <div className="learning-app">
      <SiteHeader />
      <TechnologyNavigation />
      <main className="home-main">
        <section className="home-hero">
          <div className="home-hero-copy">
            <span className="home-kicker"><Sparkles aria-hidden="true" size={14} /> LEARN BY EXPLORING</span>
            <h1>Make something<br />you&apos;re proud of.</h1>
            <p>Clear tutorials and hands-on examples to help you build your skills, one idea at a time.</p>
            <Link className="home-primary-action" href="/python/introduction">
              Start learning Python <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div className="home-hero-art" aria-hidden="true">
            <span className="home-art-orbit home-art-orbit-one" />
            <span className="home-art-orbit home-art-orbit-two" />
            <span className="home-art-icon"><BookOpen size={42} strokeWidth={1.5} /></span>
            <span className="home-art-sparkle">✳</span>
          </div>
        </section>

        <section className="home-subjects" aria-labelledby="home-subjects-title">
          <div className="home-section-heading">
            <div>
              <span>YOUR NEXT BIG IDEA STARTS HERE</span>
              <h2 id="home-subjects-title">Choose a learning path</h2>
            </div>
            <p>Pick a subject and explore at your own pace.</p>
          </div>
          <div className="home-subject-grid">
            {technologyNavigation.map((technology, index) => (
              <Link className="home-subject-card" href={technology.href} key={technology.slug}>
                <span className={`home-subject-number subject-tone-${index % 4}`}>
                  {technology.label.slice(0, 2)}
                </span>
                <span className="home-subject-copy">
                  <strong>{technology.label}</strong>
                  <small>Explore {technology.label} tutorials</small>
                </span>
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
