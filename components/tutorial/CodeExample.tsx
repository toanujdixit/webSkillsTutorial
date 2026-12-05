"use client";

import { useState } from "react";
import { Check, Code2, Copy } from "lucide-react";

interface CodeExampleProps {
  title: string;
  code: string;
  language?: string;
}

export default function CodeExample({
  title,
  code,
  language = "html",
}: CodeExampleProps) {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">(
    "idle",
  );
  const isOutput = title.trim().toLowerCase() === "output";

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyStatus("copied");
      window.setTimeout(() => setCopyStatus("idle"), 2000);
    } catch {
      setCopyStatus("error");
    }
  }

  return (
    <figure className={`code-example${isOutput ? " code-example-output" : ""}`}>
      <figcaption className="code-example-toolbar">
        <span><Code2 aria-hidden="true" size={15} /> {title}</span>
        <span className="code-example-actions">
          {language && <span className="code-language">{language}</span>}
          <button
            className="code-copy-button"
            type="button"
            onClick={copyCode}
            aria-label={copyStatus === "copied" ? "Code copied" : "Copy code"}
            title={copyStatus === "error" ? "Copy failed. Try again." : "Copy code"}
          >
            {copyStatus === "copied" ? (
              <Check aria-hidden="true" size={13} />
            ) : (
              <Copy aria-hidden="true" size={13} />
            )}
            {copyStatus === "copied"
              ? "Copied"
              : copyStatus === "error"
                ? "Copy failed"
                : "Copy"}
          </button>
        </span>
      </figcaption>
      <pre><code>{code}</code></pre>
    </figure>
  );
}
