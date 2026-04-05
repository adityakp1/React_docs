import { useState, useEffect, useRef } from "react";
import GlobalStyles from "./components/GlobalStyles";
import {
  DocWelcome,
  DocUseState,
  DocUseEffect,
  DocUseRef,
  DocUseMemo,
  DocUseReducer,
  DocCustomHooks,
  DocContextAPI,
  DocRedux,
  DocRTK,
} from "./components/Docs";

// ============================================================
// NAV DATA
// ============================================================
const NAV = [
  {
    section: "Getting Started",
    items: [{ id: "welcome", label: "Welcome", icon: "🏠", badge: "Start" }],
  },
  {
    section: "React Hooks",
    items: [
      { id: "usestate", label: "useState", icon: "🔢" },
      { id: "useeffect", label: "useEffect", icon: "🔄" },
      { id: "useref", label: "useRef", icon: "📌" },
      { id: "usememo", label: "useMemo & useCallback", icon: "⚡" },
      { id: "usereducer", label: "useReducer", icon: "🔀" },
    ],
  },
  {
    section: "Custom Hooks",
    items: [{ id: "customhooks", label: "Building Custom Hooks", icon: "🪝" }],
  },
  {
    section: "Context API",
    items: [{ id: "context", label: "Context API", icon: "🌐" }],
  },
  {
    section: "State Management",
    items: [
      { id: "redux", label: "Redux", icon: "🏪" },
      { id: "rtk", label: "Redux Toolkit", icon: "🛠️" },
    ],
  },
];

const DOCS = {
  welcome:     { title: "Welcome",              section: "Getting Started", component: DocWelcome,     prev: null,          next: "usestate"   },
  usestate:    { title: "useState",             section: "React Hooks",     component: DocUseState,    prev: "welcome",     next: "useeffect"  },
  useeffect:   { title: "useEffect",            section: "React Hooks",     component: DocUseEffect,   prev: "usestate",    next: "useref"     },
  useref:      { title: "useRef",               section: "React Hooks",     component: DocUseRef,      prev: "useeffect",   next: "usememo"    },
  usememo:     { title: "useMemo & useCallback",section: "React Hooks",     component: DocUseMemo,     prev: "useref",      next: "usereducer" },
  usereducer:  { title: "useReducer",           section: "React Hooks",     component: DocUseReducer,  prev: "usememo",     next: "customhooks"},
  customhooks: { title: "Custom Hooks",         section: "Custom Hooks",    component: DocCustomHooks, prev: "usereducer",  next: "context"    },
  context:     { title: "Context API",          section: "Context API",     component: DocContextAPI,  prev: "customhooks", next: "redux"      },
  redux:       { title: "Redux",                section: "State Management",component: DocRedux,       prev: "context",     next: "rtk"        },
  rtk:         { title: "Redux Toolkit",        section: "State Management",component: DocRTK,         prev: "redux",       next: null         },
};

// ============================================================
// APP
// ============================================================
export default function App() {
  const [activeDoc, setActiveDoc] = useState("welcome");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [scrollPct, setScrollPct] = useState(0);
  const contentRef = useRef(null);

  const doc = DOCS[activeDoc];
  const DocComponent = doc.component;

  // Scroll to top on page change
  useEffect(() => {
    if (contentRef.current) contentRef.current.scrollTop = 0;
  }, [activeDoc]);

  // Reading progress bar
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const onScroll = () => {
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
      setScrollPct(Math.min(100, pct));
    };
    el.addEventListener("scroll", onScroll);
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const navigate = (id) => {
    if (id && DOCS[id]) {
      setActiveDoc(id);
      // Auto-close sidebar on mobile
      if (window.innerWidth < 768) setSidebarOpen(false);
    }
  };

  return (
    <>
      <GlobalStyles />

      {/* Reading Progress Bar */}
      <div style={{ height: "3px", position: "fixed", top: 0, left: 0, right: 0, zIndex: 9999, background: "var(--border)" }}>
        <div style={{ height: "100%", width: `${scrollPct}%`, background: "linear-gradient(to right, var(--accent), #fb923c)", transition: "width 0.1s" }} />
      </div>

      {/* Sidebar */}
      <nav className={`sidebar ${sidebarOpen ? "" : "closed"}`}>
        <div className="sidebar-logo">
          <div className="logo-icon">⚛</div>
          <span className="logo-text">React<span>Docs</span></span>
        </div>
        {NAV.map((sec) => (
          <div className="sidebar-section" key={sec.section}>
            <div className="sidebar-section-title">{sec.section}</div>
            {sec.items.map((item) => (
              <div
                key={item.id}
                className={`sidebar-item ${activeDoc === item.id ? "active" : ""}`}
                onClick={() => navigate(item.id)}
              >
                <span className="icon">{item.icon}</span>
                <span>{item.label}</span>
                {item.badge && (
                  <span className="tag" style={{ marginLeft: "auto", fontSize: "9px", padding: "2px 6px" }}>
                    {item.badge}
                  </span>
                )}
              </div>
            ))}
          </div>
        ))}
      </nav>

      {/* Mobile Overlay — only shown when sidebar is open on mobile via CSS */}
      {sidebarOpen && (
        <div
          className="overlay"
          style={{ display: "none" }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main
        className={`main ${sidebarOpen ? "" : "full"}`}
        ref={contentRef}
        style={{ overflowY: "auto", height: "100vh" }}
      >
        {/* Header */}
        <header className="header">
          <div className="header-left">
            <button className="menu-btn" onClick={() => setSidebarOpen((o) => !o)}>
              ☰
            </button>
            <div className="breadcrumb">
              {doc.section} <span>/ {doc.title}</span>
            </div>
          </div>
          <div className="header-right">
            <span className="tag">Free Docs</span>
          </div>
        </header>

        {/* Doc Content */}
        <div className="content">
          <DocComponent />

          {/* Bottom Navigation */}
          <div className="nav-bottom">
            {doc.prev ? (
              <button className="nav-btn" onClick={() => navigate(doc.prev)}>
                <span className="dir">← Previous</span>
                <span className="name">{DOCS[doc.prev].title}</span>
              </button>
            ) : (
              <div />
            )}
            {doc.next ? (
              <button className="nav-btn right" onClick={() => navigate(doc.next)}>
                <span className="dir">Next →</span>
                <span className="name">{DOCS[doc.next].title}</span>
              </button>
            ) : (
              <div />
            )}
          </div>
        </div>
      </main>
    </>
  );
}