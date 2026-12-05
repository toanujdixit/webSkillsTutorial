import { ArrowUpRight, Play } from "lucide-react";

interface TryItYourselfProps {
  title: string;
  description: string;
  code: string;
}

export default function TryItYourself({
  title,
  description,
  code,
}: TryItYourselfProps) {
  return (
    <section className="try-it-card" aria-labelledby="try-it-title">
      <div className="try-it-heading">
        <span className="try-it-icon"><Play aria-hidden="true" size={15} fill="currentColor" /></span>
        <div><h3 id="try-it-title">{title}</h3><p>{description}</p></div>
      </div>
      <div className="try-it-preview">
        <div className="preview-toolbar"><span /><span /><span /><small>your-first-page.html</small></div>
        <pre><code>{code}</code></pre>
      </div>
      <button className="try-it-button" type="button" disabled title="Interactive editor coming soon">
        Open the editor <ArrowUpRight aria-hidden="true" size={15} />
      </button>
      <p className="try-it-note">The interactive editor is coming soon. For now, try this example in your own editor.</p>
    </section>
  );
}
