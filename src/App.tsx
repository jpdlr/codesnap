import { useMemo, useRef, useState } from "react";
import { toPng } from "html-to-image";
import { THEMES, THEME_STYLES, type SnapTheme } from "./lib/themes";
import "./styles/app.css";

export default function App() {
  const previewRef = useRef<HTMLDivElement | null>(null);
  const [code, setCode] = useState(`function greet(name: string) {
  return \`Hello, \${name}\`;
}

console.log(greet("CodeSnap"));`);
  const [theme, setTheme] = useState<SnapTheme>("graphite");
  const [fontSize, setFontSize] = useState(16);
  const [padding, setPadding] = useState(28);
  const [showLineNumbers, setShowLineNumbers] = useState(true);
  const [fileName, setFileName] = useState("snippet");
  const [status, setStatus] = useState("");

  const lines = useMemo(() => code.split("\n"), [code]);
  const palette = THEME_STYLES[theme];

  const exportPng = async () => {
    const node = previewRef.current;
    if (!node) return;

    try {
      const dataUrl = await toPng(node, { pixelRatio: 2, cacheBust: true });
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `${fileName || "snippet"}.png`;
      link.click();
      setStatus("Exported PNG successfully.");
    } catch (error) {
      setStatus(`Export failed: ${String(error)}`);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div>
          <p className="eyebrow">CodeSnap</p>
          <h1>Code to Image, Without Heavy Setup</h1>
          <p className="subtitle">Choose a theme, tune typography, and export a high-res PNG.</p>
        </div>
      </header>

      <main className="layout">
        <section className="panel controls">
          <h2>Controls</h2>
          <label>
            File name
            <input aria-label="File name" value={fileName} onChange={(event) => setFileName(event.target.value)} />
          </label>

          <label>
            Theme
            <select aria-label="Theme" value={theme} onChange={(event) => setTheme(event.target.value as SnapTheme)}>
              {THEMES.map((option) => (
                <option key={option.id} value={option.id}>{option.label}</option>
              ))}
            </select>
          </label>

          <label>
            Font size: {fontSize}px
            <input
              aria-label="Font size"
              type="range"
              min={12}
              max={24}
              step={1}
              value={fontSize}
              onChange={(event) => setFontSize(Number(event.target.value))}
            />
          </label>

          <label>
            Padding: {padding}px
            <input
              aria-label="Padding"
              type="range"
              min={12}
              max={52}
              step={2}
              value={padding}
              onChange={(event) => setPadding(Number(event.target.value))}
            />
          </label>

          <label className="toggle">
            <input
              aria-label="Show line numbers"
              type="checkbox"
              checked={showLineNumbers}
              onChange={(event) => setShowLineNumbers(event.target.checked)}
            />
            Show line numbers
          </label>

          <button type="button" onClick={() => void exportPng()}>Export PNG</button>
          {status ? <p className="status">{status}</p> : null}
        </section>

        <section className="panel editor">
          <h2>Code</h2>
          <textarea aria-label="Code input" value={code} onChange={(event) => setCode(event.target.value)} />
        </section>

        <section className="panel preview-wrap">
          <h2>Preview</h2>
          <div className="stage" style={{ background: palette.bg }}>
            <div
              ref={previewRef}
              className="preview"
              style={{
                background: palette.surface,
                color: palette.ink,
                padding,
                fontSize
              }}
            >
              {showLineNumbers ? (
                <ol className="code-lines" style={{ color: palette.gutter }}>
                  {lines.map((line, index) => (
                    <li key={index}>
                      <span>{line || " "}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <pre>{code}</pre>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
