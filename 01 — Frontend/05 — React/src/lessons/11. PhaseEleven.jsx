import { Component, Fragment, Profiler, Activity, useState } from "react";
import { createPortal } from "react-dom";

/**
 * PHASE 11: REACT 19.2 COMPONENTS, REACT-DOM, SSR & ACCESSIBILITY
 *
 * Completes 100% of react.dev/reference/react & react-dom:
 *   1. <Activity mode="visible" | "hidden"> (React 19.2 state-preserving hide!)
 *   2. <Profiler> & Keyed <Fragment key={id}>
 *   3. Real Class Error Boundary (getDerivedStateFromError + componentDidCatch)
 *   4. Real createPortal() Modal rendered into document.body
 *   5. React 19 Ergonomics: ref as prop, ref cleanup callbacks, <Context value>,
 *      Document Metadata (<title>/<meta>/<link>) & Resource Preloading
 *   6. flushSync, cache(), SSR (renderToString / renderToReadableStream / hydrateRoot)
 *   7. Accessibility (A11y) Essentials in React
 */

const codeStyle = {
  backgroundColor: "#1e1e1e",
  color: "#d4d4d4",
  padding: "15px",
  borderRadius: "8px",
  overflowX: "auto",
  fontFamily: "monospace",
  marginTop: "10px",
  marginBottom: "20px",
  whiteSpace: "pre-wrap"
};

const sectionStyle = {
  marginBottom: "45px",
  paddingBottom: "20px",
  borderBottom: "1px solid #ddd"
};

/* ============================================================================
   REAL CLASS ERROR BOUNDARY (React still requires a class for Error Boundaries!)
   ============================================================================ */
export class DemoErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  // Runs during render phase when a child throws: updates state to show fallback UI
  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error.message };
  }

  // Runs during commit phase: log errors to Sentry/monitoring services here
  componentDidCatch(error, info) {
    if (this.props.onError) {
      this.props.onError(error, info);
    }
  }

  reset = () => {
    this.setState({ hasError: false, errorMessage: "" });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert" style={{ padding: "14px", background: "#fef2f2", border: "1px solid #fca5a5", borderRadius: "8px" }}>
          <p style={{ margin: "0 0 8px 0", color: "#991b1b", fontWeight: "bold" }}>
            Caught crash safely: {this.state.errorMessage}
          </p>
          <button
            onClick={this.reset}
            style={{ padding: "6px 12px", background: "#dc2626", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}
          >
            Recover Component
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function PhaseElevenNotes() {
  return (
    <div style={{ padding: "40px", fontFamily: "system-ui, sans-serif", lineHeight: "1.6", maxWidth: "900px", margin: "0 auto", color: "#333" }}>
      <h1 style={{ fontSize: "2.3rem", borderBottom: "3px solid #ec4899", display: "inline-block", color: "#0f172a" }}>
        Phase 11: React 19.2 Components, DOM APIs, SSR &amp; A11y
      </h1>
      <p>
        This final lesson closes every remaining built-in React component, <code>react-dom</code> API,
        Server-Side Rendering (SSR) concept, and Accessibility best practice from <strong>react.dev</strong>.
      </p>

      {/* 1. <Activity> */}
      <section style={sectionStyle}>
        <h2>1. <code>&lt;Activity&gt;</code> (React 19.2 â€” Hide UI Without Losing State!)</h2>
        <p>
          Previously, conditionally hiding a tab with <code>{`show && <Tab />`}</code> destroyed all its
          local state (like form inputs or scroll position). Using CSS <code>display: none</code> kept
          state, but kept Effects and expensive updates running!
        </p>
        <p>
          React 19.2&apos;s <code>&lt;Activity mode=&quot;visible&quot; | &quot;hidden&quot;&gt;</code> gives you
          the best of both worlds: when <code>hidden</code>, it visually hides the DOM, <strong>cleans up its Effects</strong>,
          defers low-priority updates, AND <strong>preserves all component state</strong> until it becomes visible again!
        </p>
        <pre style={codeStyle}>
{`import { Activity } from 'react';

<Activity mode={activeTab === "notes" ? "visible" : "hidden"}>
  <NotesEditor /> {/* Draft text survives switching tabs! */}
</Activity>`}
        </pre>
      </section>

      {/* 2. <Profiler> & Keyed <Fragment> */}
      <section style={sectionStyle}>
        <h2>2. <code>&lt;Profiler&gt;</code> &amp; Keyed <code>&lt;Fragment&gt;</code></h2>
        <ul>
          <li>
            <strong>Keyed <code>&lt;Fragment key={"{id}"}&gt;</code>:</strong> Shorthand <code>&lt;&gt;...&lt;/&gt;</code>
            cannot accept a <code>key</code>! When returning multiple sibling elements inside <code>.map()</code>
            (like <code>&lt;dt&gt;</code> and <code>&lt;dd&gt;</code>), import <code>Fragment</code> explicitly.
          </li>
          <li>
            <strong><code>&lt;Profiler id=&quot;Sidebar&quot; onRender={"{callback}"}&gt;</code>:</strong> Measures
            exact render timing (<code>actualDuration</code>, <code>phase</code>) programmatically in JavaScript.
          </li>
        </ul>
      </section>

      {/* 3. Real Error Boundary */}
      <section style={sectionStyle}>
        <h2>3. Real Error Boundaries (Under the Hood)</h2>
        <p>
          React still requires a <strong>Class Component</strong> implementing
          <code>static getDerivedStateFromError(error)</code> and <code>componentDidCatch(error, info)</code>
          to catch render-time errors. Note: Error Boundaries do <strong>NOT</strong> catch errors inside
          event handlers (use normal <code>try/catch</code> there!).
        </p>
      </section>

      {/* 4. React 19 Ref Cleanup, Metadata & Preloading */}
      <section style={sectionStyle}>
        <h2>4. React 19 <code>react-dom</code> Superpowers</h2>
        <ul>
          <li><strong>Ref Callback Cleanup (React 19):</strong> Return a cleanup function straight from a callback ref â€” React calls it automatically on unmount!</li>
          <li><strong><code>&lt;Context value={"{...}"}&gt;</code> (React 19):</strong> Render <code>&lt;ThemeContext value=&quot;dark&quot;&gt;</code> directly instead of <code>&lt;ThemeContext.Provider&gt;</code>.</li>
          <li><strong>Native Document Metadata (React 19):</strong> Render <code>&lt;title&gt;</code>, <code>&lt;meta&gt;</code>, and <code>&lt;link&gt;</code> inside ANY component â€” React automatically hoists them to <code>&lt;head&gt;</code>!</li>
          <li><strong>Resource Preloading (<code>react-dom</code>):</strong> <code>prefetchDNS(url)</code>, <code>preconnect(url)</code>, <code>preload(href, opts)</code>, and <code>preinit(href, opts)</code> let you kick off fonts/scripts/stylesheets early.</li>
          <li><strong><code>flushSync(fn)</code> (<code>react-dom</code>):</strong> Escape hatch to force React to flush a DOM update synchronously (rare â€” e.g., printing or scrolling immediately after inserting a chat message).</li>
        </ul>
        <pre style={codeStyle}>
{`// React 19 Ref Callback Cleanup (no useEffect needed for ResizeObserver!):
<div ref={(node) => {
  const observer = new ResizeObserver(() => console.log("Resized!"));
  observer.observe(node);
  return () => observer.disconnect(); // Runs automatically on unmount!
}} />`}
        </pre>
      </section>

      {/* 5. Server APIs, SSR & Hydration */}
      <section style={sectionStyle}>
        <h2>5. Server-Side Rendering (SSR), Hydration &amp; <code>cache()</code></h2>
        <ul>
          <li><strong><code>renderToString</code> / <code>renderToReadableStream</code> (<code>react-dom/server</code>):</strong> Converts your React tree into HTML on the server so users see content immediately (and search engines index it!). Streaming SSR sends HTML chunks progressively as <code>&lt;Suspense&gt;</code> boundaries resolve.</li>
          <li><strong><code>hydrateRoot(domNode, &lt;App /&gt;)</code> (<code>react-dom/client</code>):</strong> Attaches React event listeners onto server-rendered HTML without re-creating DOM nodes. <em>Hydration mismatches happen if server HTML differs from the client&apos;s first render (e.g., calling <code>Date.now()</code> or <code>Math.random()</code> during render)!</em></li>
          <li><strong><code>cache(fn)</code> (React Server Components):</strong> Memoizes a server data-fetching function for the duration of a single server request so multiple components don&apos;t query the DB twice.</li>
        </ul>
      </section>

      {/* 6. Accessibility (A11y) in React */}
      <section style={sectionStyle}>
        <h2>6. Accessibility (A11y) Checklist for React Apps</h2>
        <ul>
          <li>Use real <code>&lt;button&gt;</code> and <code>&lt;a href&gt;</code> â€” never clickable <code>&lt;div onClick&gt;</code>.</li>
          <li>Pair every input with a <code>&lt;label htmlFor={"{id}"}&gt;</code> using <code>useId()</code>.</li>
          <li>Manage keyboard focus with <code>useRef</code> when opening/closing modals or dialogs, and close modals on <code>Escape</code>.</li>
          <li>Announce dynamic status/errors to screen readers with <code>role=&quot;alert&quot;</code> or <code>aria-live=&quot;polite&quot;</code>.</li>
        </ul>
      </section>

      {/* LIVE INTERACTIVE DEMOS */}
      <section style={sectionStyle}>
        <h2>Interactive Demos: <code>&lt;Activity&gt;</code>, Portal Modal, Error Boundary &amp; Profiler</h2>
        <div style={{ border: "2px solid #cbd5e1", padding: "20px", borderRadius: "10px", background: "#f8fafc" }}>
          <React19ComponentsPlayground />
        </div>
      </section>
    </div>
  );
}

function StatefulTabPanel() {
  const [note, setNote] = useState("Type here, hide me, then show me again!");
  return (
    <div style={{ padding: "12px", background: "white", borderRadius: "6px", border: "1px solid #e2e8f0" }}>
      <label style={{ display: "block", marginBottom: "6px", fontWeight: "bold" }}>
        Stateful Panel Inside <code>&lt;Activity&gt;</code>:
      </label>
      <input
        value={note}
        onChange={(e) => setNote(e.target.value)}
        style={{ padding: "8px", width: "100%", boxSizing: "border-box", borderRadius: "4px", border: "1px solid #cbd5e1" }}
      />
    </div>
  );
}

function BuggyWidget({ shouldCrash }) {
  if (shouldCrash) {
    throw new Error("Simulated component crash!");
  }
  return <p style={{ margin: 0, color: "#15803d" }}>Widget is healthy and rendering normally.</p>;
}

function PortalModal({ isOpen, onClose }) {
  if (!isOpen) return null;
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Portal Modal Demo"
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(15, 23, 42, 0.55)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000
      }}
    >
      <div style={{ background: "white", padding: "24px", borderRadius: "10px", maxWidth: "420px", width: "90%", boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}>
        <h3 style={{ marginTop: 0 }}>Real <code>createPortal</code> Modal!</h3>
        <p>
          Even though this JSX was written inside Phase 11, React mounted this dialog directly inside
          <code> document.body</code> so parent <code>overflow: hidden</code> never clips it!
        </p>
        <button
          onClick={onClose}
          style={{ padding: "8px 16px", background: "#0f172a", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}
        >
          Close Modal
        </button>
      </div>
    </div>,
    document.body
  );
}

function React19ComponentsPlayground() {
  const [showActivity, setShowActivity] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [crashWidget, setCrashWidget] = useState(false);
  const [lastDurationMs, setLastDurationMs] = useState(null);

  const glossary = [
    { id: "g1", term: "Portal", def: "Renders JSX into a different DOM node like document.body." },
    { id: "g2", term: "Activity", def: "Hides UI while preserving state and pausing effects." }
  ];

  return (
    <div style={{ display: "grid", gap: "20px" }}>
      {/* 1. <Activity> */}
      <div>
        <h4 style={{ margin: "0 0 8px 0" }}>1. React 19.2 <code>&lt;Activity&gt;</code> State Preservation</h4>
        <button
          onClick={() => setShowActivity((v) => !v)}
          style={{ marginBottom: "10px", padding: "6px 12px", cursor: "pointer" }}
        >
          {showActivity ? "Hide Panel (mode='hidden')" : "Show Panel (mode='visible')"}
        </button>
        <Activity mode={showActivity ? "visible" : "hidden"}>
          <StatefulTabPanel />
        </Activity>
      </div>

      {/* 2. Real Portal */}
      <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: "16px" }}>
        <h4 style={{ margin: "0 0 8px 0" }}>2. Real <code>createPortal</code> Modal</h4>
        <button
          onClick={() => setModalOpen(true)}
          style={{ padding: "8px 14px", background: "#ec4899", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}
        >
          Open Portal Modal
        </button>
        <PortalModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      </div>

      {/* 3. Real Error Boundary */}
      <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: "16px" }}>
        <h4 style={{ margin: "0 0 8px 0" }}>3. Real Class <code>ErrorBoundary</code></h4>
        <button
          onClick={() => setCrashWidget((v) => !v)}
          style={{ marginBottom: "10px", padding: "6px 12px", cursor: "pointer" }}
        >
          {crashWidget ? "Fix Widget Prop" : "Trigger Render Crash"}
        </button>
        <DemoErrorBoundary>
          <BuggyWidget shouldCrash={crashWidget} />
        </DemoErrorBoundary>
      </div>

      {/* 4. Keyed Fragment + Profiler */}
      <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: "16px" }}>
        <h4 style={{ margin: "0 0 8px 0" }}>4. Keyed <code>&lt;Fragment&gt;</code> &amp; <code>&lt;Profiler&gt;</code></h4>
        <Profiler
          id="GlossaryList"
          onRender={(_id, _phase, actualDuration) => {
            if (lastDurationMs === null) {
              setLastDurationMs(actualDuration.toFixed(2));
            }
          }}
        >
          <dl style={{ margin: 0 }}>
            {glossary.map((entry) => (
              <Fragment key={entry.id}>
                <dt style={{ fontWeight: "bold" }}>{entry.term}</dt>
                <dd style={{ margin: "0 0 8px 16px", color: "#475569" }}>{entry.def}</dd>
              </Fragment>
            ))}
          </dl>
        </Profiler>
        {lastDurationMs !== null && (
          <p style={{ fontSize: "12px", color: "#64748b", margin: "4px 0 0 0" }}>
            Profiler measured initial render: {lastDurationMs} ms
          </p>
        )}
      </div>
    </div>
  );
}
