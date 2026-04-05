import { useState } from "react";
import DOMPurify from "dompurify";

// ============================================================
// CODE BLOCK
// ============================================================
export const CB = ({ lang = "jsx", file = "", children }) => (
  <div className="code-block">
    <div className="code-header">
      <div className="code-dots">
        <div className="code-dot" style={{ background: "#ff5f57" }} />
        <div className="code-dot" style={{ background: "#febc2e" }} />
        <div className="code-dot" style={{ background: "#28c840" }} />
      </div>
      {file && <span className="code-filename">{file}</span>}
      <span className="code-lang">{lang}</span>
    </div>
    <pre
      dangerouslySetInnerHTML={{
        __html: DOMPurify.sanitize(children),
      }}
    />
  </div>
);

// ============================================================
// NOTE / CALLOUT
// ============================================================
export const Note = ({ type = "info", title, children }) => {
  const icons = { info: "💡", tip: "✅", warn: "⚠️", danger: "🚫" };
  const titles = { info: "Note", tip: "Pro Tip", warn: "Warning", danger: "Gotcha!" };
  return (
    <div className={`callout ${type}`}>
      <div className="callout-title">{icons[type]} {title || titles[type]}</div>
      {children}
    </div>
  );
};

// ============================================================
// FAQ
// ============================================================
export const FAQ = ({ items }) => {
  const [open, setOpen] = useState(null);

  const handleToggle = (i) => {
    setOpen((prev) => (prev === i ? null : i));
  };

  return (
    <div>
      {items.map((item, i) => (
        <div className="faq-item" key={item.q}>
          <div
            className={`faq-q ${open === i ? "open" : ""}`}
            onClick={() => handleToggle(i)}
          >
            <span>{item.q}</span>
            <span>{open === i ? "▲" : "▼"}</span>
          </div>
          {open === i && (
            <div
              className="faq-a"
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(item.a),
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
};

// ============================================================
// MINDMAP
// ============================================================
export const Mindmap = ({ center, branches }) => (
  <div className="mindmap">
    <div className="mindmap-title">🗺 Mind Map</div>
    <div className="mm-center">{center}</div>
    <div className="mm-branches">
      {branches.map((b, i) => (
        <div className="mm-branch" key={i}>
          <div className="mm-branch-title">{b.title}</div>
          <ul>{b.items.map((it, j) => <li key={j}>{it}</li>)}</ul>
        </div>
      ))}
    </div>
  </div>
);

// ============================================================
// FLOW DIAGRAM
// ============================================================
export const Flow = ({ title, steps }) => (
  <div className="flow">
    <div className="flow-title">🔄 {title}</div>
    <div className="flow-steps">
      {steps.map((s, i) => (
        <div className="flow-step" key={i}>
          <div className="flow-step-line">
            <div className="flow-step-circle">{i + 1}</div>
            {i < steps.length - 1 && <div className="flow-step-connector" />}
          </div>
          <div className="flow-step-content">
            <div className="flow-step-label">{s.label}</div>
            <div className="flow-step-desc">{s.desc}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);