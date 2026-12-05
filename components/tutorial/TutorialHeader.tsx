import { Clock3 } from "lucide-react";

interface TutorialHeaderProps {
  subject: string;
  title: string;
  description: string;
  readingTime?: string;
  difficulty?: string;
}

export default function TutorialHeader({
  subject,
  title,
  description,
  readingTime,
  difficulty,
}: TutorialHeaderProps) {
  return (
    <header className="tutorial-header">
      <div className="tutorial-eyebrow"><span className="tutorial-eyebrow-dot" /> {subject} learning path</div>
      <h1>{title}</h1>
      <p>{description}</p>
      {readingTime || difficulty ? (
        <div className="tutorial-meta">
          <Clock3 aria-hidden="true" size={14} />
          {readingTime}
          {readingTime && difficulty ? <span aria-hidden="true">·</span> : null}
          {difficulty}
        </div>
      ) : null}
    </header>
  );
}
