import { useEffect } from "react";

const GlobalStyles = () => {
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
    @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Fraunces:ital,wght@0,300;0,400;0,600;0,700;1,300&family=DM+Sans:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: #0d0f14;
      --bg2: #13161e;
      --bg3: #1a1e2a;
      --border: #252a38;
      --accent: #f97316;
      --accent2: #fb923c;
      --accent-glow: rgba(249,115,22,0.15);
      --blue: #60a5fa;
      --green: #4ade80;
      --purple: #c084fc;
      --red: #f87171;
      --yellow: #fbbf24;
      --text: #e2e8f0;
      --text2: #94a3b8;
      --text3: #64748b;
      --sidebar-w: 280px;
      --header-h: 58px;
    }

    html { scroll-behavior: smooth; }
    body { background: var(--bg); color: var(--text); font-family: 'DM Sans', sans-serif; overflow-x: hidden; }

    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: var(--bg2); }
    ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
    ::-webkit-scrollbar-thumb:hover { background: var(--accent); }

    .sidebar {
      position: fixed; left: 0; top: 0; height: 100vh;
      width: var(--sidebar-w); background: var(--bg2);
      border-right: 1px solid var(--border);
      overflow-y: auto; z-index: 100;
      transition: transform 0.3s ease;
    }
    .sidebar.closed { transform: translateX(-100%); }
    .sidebar-logo {
      display: flex; align-items: center; gap: 10px;
      padding: 18px 20px; border-bottom: 1px solid var(--border);
      position: sticky; top: 0; background: var(--bg2); z-index: 1;
    }
    .logo-icon {
      width: 34px; height: 34px; background: var(--accent);
      border-radius: 8px; display: flex; align-items: center;
      justify-content: center; font-size: 18px;
    }
    .logo-text { font-family: 'Fraunces', serif; font-size: 20px; font-weight: 700; color: var(--text); }
    .logo-text span { color: var(--accent); }

    .sidebar-section { padding: 8px 0; border-bottom: 1px solid var(--border); }
    .sidebar-section-title {
      font-size: 10px; font-weight: 600; letter-spacing: 1.5px;
      color: var(--text3); padding: 10px 20px 6px; text-transform: uppercase;
    }
    .sidebar-item {
      display: flex; align-items: center; gap: 10px;
      padding: 9px 20px; cursor: pointer; font-size: 13.5px;
      color: var(--text2); transition: all 0.15s;
      border-left: 3px solid transparent;
    }
    .sidebar-item:hover { color: var(--text); background: var(--bg3); border-left-color: var(--border); }
    .sidebar-item.active { color: var(--accent); background: var(--accent-glow); border-left-color: var(--accent); font-weight: 600; }
    .sidebar-item .icon { font-size: 15px; width: 20px; text-align: center; }

    .main { margin-left: var(--sidebar-w); min-height: 100vh; transition: margin 0.3s; }
    .main.full { margin-left: 0; }

    .header {
      position: sticky; top: 0; z-index: 50;
      height: var(--header-h); background: rgba(13,15,20,0.92);
      backdrop-filter: blur(12px); border-bottom: 1px solid var(--border);
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 32px;
    }
    .header-left { display: flex; align-items: center; gap: 14px; }
    .menu-btn {
      background: none; border: 1px solid var(--border); color: var(--text2);
      padding: 6px 10px; border-radius: 6px; cursor: pointer; font-size: 16px;
      transition: all 0.15s;
    }
    .menu-btn:hover { border-color: var(--accent); color: var(--accent); }
    .breadcrumb { font-size: 13px; color: var(--text3); }
    .breadcrumb span { color: var(--accent); font-weight: 500; }
    .header-right { display: flex; align-items: center; gap: 12px; }
    .tag {
      background: var(--accent-glow); color: var(--accent); border: 1px solid rgba(249,115,22,0.3);
      padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; letter-spacing: 0.5px;
    }

    .content { max-width: 860px; margin: 0 auto; padding: 40px 32px 80px; }

    .doc-hero { margin-bottom: 40px; }
    .doc-badge {
      display: inline-block; background: var(--accent-glow); color: var(--accent);
      border: 1px solid rgba(249,115,22,0.3); padding: 4px 12px;
      border-radius: 20px; font-size: 11px; font-weight: 600;
      letter-spacing: 1px; text-transform: uppercase; margin-bottom: 16px;
    }
    .doc-title {
      font-family: 'Fraunces', serif; font-size: 42px; font-weight: 700;
      line-height: 1.15; margin-bottom: 14px; color: var(--text);
    }
    .doc-title .hl { color: var(--accent); }
    .doc-desc { font-size: 16px; color: var(--text2); line-height: 1.7; max-width: 680px; }

    .divider { height: 1px; background: var(--border); margin: 32px 0; }

    .sec-h2 {
      font-family: 'Fraunces', serif; font-size: 26px; font-weight: 600;
      color: var(--text); margin-bottom: 14px; margin-top: 44px;
      display: flex; align-items: center; gap: 10px;
    }
    .sec-h2:first-of-type { margin-top: 0; }
    .sec-h2 .num {
      background: var(--accent); color: white; width: 28px; height: 28px;
      border-radius: 50%; display: flex; align-items: center; justify-content: center;
      font-size: 13px; font-weight: 700; font-family: 'DM Sans', sans-serif; flex-shrink: 0;
    }
    .sec-h3 {
      font-size: 18px; font-weight: 600; color: var(--text);
      margin-top: 28px; margin-bottom: 10px;
      padding-left: 12px; border-left: 3px solid var(--accent);
    }
    .sec-h4 { font-size: 15px; font-weight: 600; color: var(--accent2); margin: 20px 0 8px; }

    p { font-size: 15px; line-height: 1.8; color: var(--text2); margin-bottom: 14px; }
    strong { color: var(--text); font-weight: 600; }
    em { color: var(--accent2); font-style: italic; }
    ul, ol { padding-left: 22px; margin-bottom: 14px; }
    li { font-size: 15px; line-height: 1.8; color: var(--text2); margin-bottom: 4px; }
    li strong { color: var(--text); }

    code {
      font-family: 'JetBrains Mono', monospace; font-size: 13px;
      background: var(--bg3); color: var(--accent2);
      padding: 2px 7px; border-radius: 4px; border: 1px solid var(--border);
    }

    .code-block {
      background: #0a0c10; border: 1px solid var(--border);
      border-radius: 10px; overflow: hidden; margin: 20px 0;
      box-shadow: 0 4px 20px rgba(0,0,0,0.3);
    }
    .code-header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 10px 16px; background: var(--bg3); border-bottom: 1px solid var(--border);
    }
    .code-lang { font-size: 11px; font-weight: 600; color: var(--accent); letter-spacing: 1px; text-transform: uppercase; }
    .code-filename { font-size: 12px; color: var(--text3); font-family: 'JetBrains Mono', monospace; }
    .code-dots { display: flex; gap: 6px; }
    .code-dot { width: 10px; height: 10px; border-radius: 50%; }
    pre {
      font-family: 'JetBrains Mono', monospace; font-size: 13px; line-height: 1.7;
      padding: 20px; overflow-x: auto; color: #c9d1d9; white-space: pre;
    }
    .kw { color: #ff79c6; }
    .fn { color: #61dafb; }
    .str { color: #f1fa8c; }
    .cm { color: #6272a4; font-style: italic; }
    .num { color: #bd93f9; }
    .var { color: #50fa7b; }
    .tag-c { color: #ff79c6; }
    .attr { color: #50fa7b; }
    .prop { color: #8be9fd; }

    .callout {
      padding: 16px 20px; border-radius: 10px; margin: 20px 0;
      border-left: 4px solid; font-size: 14px; line-height: 1.7;
    }
    .callout-title { font-weight: 700; margin-bottom: 6px; font-size: 13px; letter-spacing: 0.5px; text-transform: uppercase; }
    .callout.info { background: rgba(96,165,250,0.08); border-color: var(--blue); color: #93c5fd; }
    .callout.info .callout-title { color: var(--blue); }
    .callout.tip { background: rgba(74,222,128,0.08); border-color: var(--green); color: #86efac; }
    .callout.tip .callout-title { color: var(--green); }
    .callout.warn { background: rgba(251,191,36,0.08); border-color: var(--yellow); color: #fcd34d; }
    .callout.warn .callout-title { color: var(--yellow); }
    .callout.danger { background: rgba(248,113,113,0.08); border-color: var(--red); color: #fca5a5; }
    .callout.danger .callout-title { color: var(--red); }

    .mindmap {
      background: var(--bg3); border: 1px solid var(--border);
      border-radius: 12px; padding: 24px; margin: 24px 0;
      overflow-x: auto;
    }
    .mindmap-title { font-size: 13px; font-weight: 600; color: var(--text3); margin-bottom: 16px; letter-spacing: 1px; text-transform: uppercase; }
    .mm-center {
      display: inline-block; background: var(--accent); color: white;
      padding: 8px 18px; border-radius: 8px; font-weight: 700; font-size: 14px;
      margin-bottom: 16px;
    }
    .mm-branches { display: flex; flex-wrap: wrap; gap: 12px; }
    .mm-branch { background: var(--bg2); border: 1px solid var(--border); border-radius: 8px; padding: 12px 16px; min-width: 160px; }
    .mm-branch-title { font-size: 13px; font-weight: 600; color: var(--accent2); margin-bottom: 8px; }
    .mm-branch ul { padding-left: 14px; margin: 0; }
    .mm-branch li { font-size: 12px; color: var(--text2); line-height: 1.6; margin-bottom: 2px; }

    .flow {
      background: var(--bg3); border: 1px solid var(--border);
      border-radius: 12px; padding: 24px; margin: 24px 0;
    }
    .flow-title { font-size: 13px; font-weight: 600; color: var(--text3); margin-bottom: 20px; letter-spacing: 1px; text-transform: uppercase; }
    .flow-steps { display: flex; flex-direction: column; gap: 0; }
    .flow-step { display: flex; align-items: flex-start; gap: 16px; }
    .flow-step-line { display: flex; flex-direction: column; align-items: center; }
    .flow-step-circle {
      width: 36px; height: 36px; border-radius: 50%; border: 2px solid var(--accent);
      display: flex; align-items: center; justify-content: center;
      font-size: 13px; font-weight: 700; color: var(--accent); flex-shrink: 0; background: var(--bg2);
    }
    .flow-step-connector { width: 2px; height: 24px; background: linear-gradient(to bottom, var(--accent), var(--border)); margin: 2px 0; }
    .flow-step-content { padding-top: 6px; padding-bottom: 20px; }
    .flow-step-label { font-size: 14px; font-weight: 600; color: var(--text); margin-bottom: 4px; }
    .flow-step-desc { font-size: 13px; color: var(--text2); line-height: 1.6; }

    .faq-item { border: 1px solid var(--border); border-radius: 10px; overflow: hidden; margin-bottom: 10px; }
    .faq-q {
      padding: 14px 18px; cursor: pointer; display: flex; justify-content: space-between;
      align-items: center; font-size: 14px; font-weight: 600; color: var(--text);
      background: var(--bg3); transition: background 0.15s;
    }
    .faq-q:hover { background: var(--bg2); }
    .faq-q.open { color: var(--accent); }
    .faq-a { padding: 14px 18px; font-size: 14px; line-height: 1.7; color: var(--text2); background: var(--bg2); border-top: 1px solid var(--border); }
    .faq-a code { font-size: 12px; }

    .table-wrap { overflow-x: auto; margin: 20px 0; border-radius: 10px; border: 1px solid var(--border); }
    table { width: 100%; border-collapse: collapse; }
    th { background: var(--bg3); padding: 12px 16px; text-align: left; font-size: 12px; font-weight: 600; color: var(--text3); letter-spacing: 0.5px; text-transform: uppercase; border-bottom: 1px solid var(--border); }
    td { padding: 12px 16px; font-size: 14px; color: var(--text2); border-bottom: 1px solid var(--border); vertical-align: top; }
    tr:last-child td { border-bottom: none; }
    tr:hover td { background: rgba(255,255,255,0.02); }
    td code { font-size: 12px; }

    .nav-bottom { display: flex; justify-content: space-between; margin-top: 60px; padding-top: 24px; border-top: 1px solid var(--border); gap: 16px; }
    .nav-btn {
      background: var(--bg3); border: 1px solid var(--border);
      padding: 12px 20px; border-radius: 10px; cursor: pointer;
      color: var(--text2); font-size: 13px; transition: all 0.15s;
      display: flex; flex-direction: column; gap: 4px; max-width: 220px;
    }
    .nav-btn:hover { border-color: var(--accent); color: var(--text); }
    .nav-btn .dir { font-size: 11px; color: var(--text3); text-transform: uppercase; letter-spacing: 1px; }
    .nav-btn .name { font-weight: 600; color: var(--accent); }
    .nav-btn.right { text-align: right; }

    @media (max-width: 768px) {
      .sidebar { transform: translateX(-100%); }
      .sidebar.open { transform: translateX(0); }
      .main { margin-left: 0; }
      .content { padding: 24px 18px 60px; }
      .doc-title { font-size: 28px; }
      .overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 90; display: block !important; }
    }

    .hl-row { background: rgba(249,115,22,0.05) !important; }

    .reading-bar {
      position: fixed; top: 0; left: 0; height: 3px;
      background: linear-gradient(to right, var(--accent), var(--accent2));
      z-index: 999; transition: width 0.1s;
    }

    .toc {
      background: var(--bg3); border: 1px solid var(--border);
      border-radius: 10px; padding: 16px 20px; margin-bottom: 32px;
    }
    .toc-title { font-size: 12px; font-weight: 600; color: var(--text3); letter-spacing: 1px; text-transform: uppercase; margin-bottom: 10px; }
    .toc a { display: block; font-size: 13px; color: var(--text2); padding: 3px 0; text-decoration: none; transition: color 0.15s; }
    .toc a:hover { color: var(--accent); }
    .toc a.sub { padding-left: 14px; font-size: 12px; color: var(--text3); }
    .toc a.sub:hover { color: var(--accent2); }
  `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return null;
};

export default GlobalStyles;