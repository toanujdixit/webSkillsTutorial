import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

interface ExerciseCardProps {
  title: string;
  description: string;
  href: string;
}

export default function ExerciseCard({
  title,
  description,
  href,
}: ExerciseCardProps) {
  return (
    <section className="exercise-card" id="exercise">
      <div className="exercise-card-icon"><Check aria-hidden="true" size={18} /></div>
      <div className="exercise-card-copy"><span>QUICK PRACTICE</span><h3>{title}</h3><p>{description}</p></div>
      <Link href={href} aria-label={`Go to ${title}`}><ArrowRight aria-hidden="true" size={18} /></Link>
    </section>
  );
}
