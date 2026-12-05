"use client";

import { useRef, useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { python } from "@codemirror/lang-python";
import { ChevronDown } from "lucide-react";
import type { PyodideInterface } from "pyodide";
import type { PyProxy } from "pyodide/ffi";

type LoadPyodide = typeof import("pyodide").loadPyodide;

declare global {
  interface Window {
    loadPyodide?: LoadPyodide;
  }
}

const initialCode = `print("Hello, World!")
print("Welcome to Python!")`;

const editorExtensions = [python()];
let pyodideScriptPromise: Promise<void> | null = null;

function loadPyodideScript(scriptUrl: string) {
  if (window.loadPyodide) return Promise.resolve();

  if (!pyodideScriptPromise) {
    pyodideScriptPromise = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = scriptUrl;
      script.async = true;
      script.onload = () => {
        if (window.loadPyodide) {
          resolve();
        } else {
          pyodideScriptPromise = null;
          reject(new Error("The Python runtime script did not initialize."));
        }
      };
      script.onerror = () => {
        pyodideScriptPromise = null;
        reject(new Error("Failed to download the Python runtime script."));
      };
      document.head.appendChild(script);
    });
  }

  return pyodideScriptPromise;
}

export default function PythonPlayground() {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "running">("idle");
  const [hasError, setHasError] = useState(false);
  const pyodideRef = useRef<Promise<PyodideInterface> | null>(null);

  async function runCode() {
    setStatus("loading");
    setOutput("");
    setHasError(false);

    try {
      if (!pyodideRef.current) {
        const { version } = await import("pyodide");
        const indexURL = `https://cdn.jsdelivr.net/pyodide/v${version}/full/`;
        await loadPyodideScript(`${indexURL}pyodide.js`);

        if (!window.loadPyodide) {
          throw new Error("The Python runtime script did not initialize.");
        }

        pyodideRef.current = window.loadPyodide({ indexURL });
      }

      const pyodide = await pyodideRef.current;
      setStatus("running");

      const result: PyProxy = await pyodide.runPythonAsync(`
import io
import sys
import traceback

_playground_output = io.StringIO()
_playground_original_stdout, _playground_original_stderr = sys.stdout, sys.stderr
_playground_failed = False
sys.stdout = sys.stderr = _playground_output
try:
    exec(compile(${JSON.stringify(code)}, "<playground>", "exec"), {"__name__": "__main__"})
except BaseException:
    _playground_failed = True
    traceback.print_exc()
finally:
    sys.stdout, sys.stderr = _playground_original_stdout, _playground_original_stderr
(_playground_output.getvalue(), _playground_failed)
`);

      try {
        const resultValues = result.toJs();
        if (
          !Array.isArray(resultValues) ||
          typeof resultValues[0] !== "string" ||
          typeof resultValues[1] !== "boolean"
        ) {
          throw new Error("Python returned an invalid result.");
        }
        setOutput(resultValues[0]);
        setHasError(resultValues[1]);
      } finally {
        result.destroy();
      }
    } catch (error) {
      setHasError(true);
      setOutput(
        error instanceof Error
          ? `Unable to start Python: ${error.message}`
          : `Unable to start Python: ${String(error)}`,
      );
      pyodideRef.current = null;
    } finally {
      setStatus("idle");
    }
  }

  function reset() {
    setCode(initialCode);
    setOutput("");
    setHasError(false);
  }

  return (
    <details className="python-playground" open>
      <summary className="python-playground-summary">
        <span>Try it</span>
        <ChevronDown aria-hidden="true" size={18} />
      </summary>
      <div className="python-playground-content">
        <div className="python-playground-editor">
          <div className="python-playground-toolbar">Python Demo</div>
          <CodeMirror
            aria-label="Python code editor"
            extensions={editorExtensions}
            height="230px"
            onChange={setCode}
            value={code}
          />
        </div>
        <div className="python-playground-result">
          <div className="python-playground-controls">
            <button
              type="button"
              onClick={runCode}
              disabled={status !== "idle"}
            >
              {status === "loading" ? "Loading..." : status === "running" ? "Running..." : "Run"}
            </button>
            <button type="button" onClick={reset} disabled={status !== "idle"}>
              Reset
            </button>
          </div>
          <pre
            className={hasError ? "has-error" : ""}
            aria-label="Program output"
            aria-live="polite"
          >
            {output}
          </pre>
        </div>
      </div>
    </details>
  );
}
