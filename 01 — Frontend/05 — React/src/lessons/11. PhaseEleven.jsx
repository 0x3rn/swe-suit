import { Component, Fragment, Profiler, Activity, useState } from "react";
import { createPortal } from "react-dom";

/**
 * PHASE 11: REACT COMPONENTS, DOM APIS, SSR, AND ACCESSIBILITY
 *
 * Scope: Activity, Profiler and keyed Fragment, class error boundaries, React
 * 19 DOM features, server rendering and hydration, and an accessibility
 * checklist, with live demos for Activity, portals, error boundaries, and
 * profiling.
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
        This lesson covers the remaining built-in components and DOM APIs, the
        server-rendering and hydration model, and the accessibility practices that
        apply to React components.
      </p>

      {/* 1. <Activity> */}
      <section style={sectionStyle}>
        <h2>1. Activity</h2>
        <p>
          Conditionally rendering a tab with a boolean expression unmounts it and
          discards its state. Hiding it with CSS display keeps state but leaves effects
          and updates running.
        </p>
        <p>
          Activity, added in React 19.2, takes mode="visible" or "hidden". Hidden
          content is not shown, its effects are cleaned up, and its updates are
          deprioritized, while component state is preserved until it becomes visible
          again.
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
        <h2>2. Profiler and keyed Fragment</h2>
        <ul>
          <li>
            <strong>Keyed Fragment:</strong> the shorthand &lt;&gt;...&lt;/&gt; cannot take a key.
            When a map returns multiple sibling elements, import Fragment and pass a key
            to the Fragment itself.
          </li>
          <li>
            <strong>Profiler:</strong> wraps a subtree and calls onRender with the
            component id, the phase, and the actual and base durations. It is intended
            for measuring render cost during development or in a profiling build.
          </li>
        </ul>
      </section>

      {/* 3. Real Error Boundary */}
      <section style={sectionStyle}>
        <h2>3. Error boundaries</h2>
        <p>
          An error boundary is a class component that implements
          static getDerivedStateFromError to render a fallback and componentDidCatch to
          log the error. It catches errors thrown during rendering, in lifecycle methods,
          and in constructors of descendants. It does not catch errors in event
          handlers, asynchronous callbacks, or server rendering, and it does not catch
          errors thrown by the boundary itself.
        </p>
      </section>

      {/* 4. React 19 Ref Cleanup, Metadata & Preloading */}
      <section style={sectionStyle}>
        <h2>4. React 19 DOM features</h2>
        <ul>
          <li><strong>Ref callback cleanup:</strong> a callback ref may return a cleanup function, which React calls when the ref is detached.</li>
          <li><strong>Context as a provider:</strong> render &lt;ThemeContext value="dark"&gt; instead of &lt;ThemeContext.Provider&gt;.</li>
          <li><strong>Document metadata:</strong> rendering &lt;title&gt;, &lt;meta&gt;, and &lt;link&gt; inside a component hoists them to the document head.</li>
          <li><strong>Resource hints:</strong> prefetchDNS, preconnect, preload, and preinit start network work before a resource is needed.</li>
          <li><strong>flushSync(fn):</strong> forces a synchronous DOM update. Use it only when code must read layout immediately after an update; it bypasses batching and is a last resort.</li>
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
        <h2>5. Server rendering and hydration</h2>
        <ul>
          <li><strong>renderToString and renderToReadableStream:</strong> render the component tree to HTML on the server. Streaming sends HTML progressively as Suspense boundaries resolve.</li>
          <li><strong>hydrateRoot:</strong> attaches React to server-rendered HTML without recreating the DOM. A mismatch occurs when the client's first render differs from the server HTML; avoid time, random values, and browser-only branches during the first render.</li>
          <li><strong>cache(fn):</strong> memoizes a data function for the lifetime of one server request, deduplicating work across components in React Server Components.</li>
        </ul>
      </section>

      {/* 6. Accessibility (A11y) in React */}
      <section style={sectionStyle}>
        <h2>6. Accessibility in React</h2>
        <ul>
          <li>Use native button and anchor elements; a clickable div does not provide keyboard or assistive-technology semantics.</li>
          <li>Associate every input with a label using htmlFor and useId.</li>
          <li>Move focus into a dialog when it opens, trap focus while it is open, close on Escape, and restore focus on close.</li>
          <li>Announce dynamic status and errors with role="alert" or aria-live; a visual change alone is not conveyed to screen readers.</li>
          <li>Do not use ARIA to replace missing native semantics; use it only to supply information that native elements cannot.</li>
        </ul>
      </section>

      {/* LIVE INTERACTIVE DEMOS */}
      <section style={sectionStyle}>
        <h2>7. Demo: Activity, portal, error boundary, and Profiler</h2>
        <div style={{ border: "2px solid #cbd5e1", padding: "20px", borderRadius: "10px", background: "#f8fafc" }}>
          <React19ComponentsPlayground />
        </div>
      </section>

      <section style={sectionStyle}>
        <h2>8. References</h2>
        <ul>
          <li>React: Activity — https://react.dev/reference/react/Activity</li>
          <li>React: Profiler — https://react.dev/reference/react/Profiler</li>
          <li>React: Fragment — https://react.dev/reference/react/Fragment</li>
          <li>React: createPortal — https://react.dev/reference/react-dom/createPortal</li>
          <li>React: hydrateRoot — https://react.dev/reference/react-dom/client/hydrateRoot</li>
          <li>React: renderToReadableStream — https://react.dev/reference/react-dom/server/renderToReadableStream</li>
          <li>WAI-ARIA Authoring Practices — https://www.w3.org/WAI/ARIA/apg/</li>
        </ul>
      </section>

      <section>
        <h2>9. Review questions</h2>
        <ol>
          <li>What does Activity preserve, and what does it pause?</li>
          <li>Why can a keyed Fragment be necessary inside a map?</li>
          <li>What does Profiler's onRender receive, and where is profiling appropriate?</li>
          <li>Which error categories does an error boundary not catch?</li>
          <li>What does a callback ref cleanup run, and when?</li>
          <li>Why does hydration mismatch occur, and how is it avoided?</li>
          <li>What does cache() deduplicate, and for how long?</li>
          <li>Why is a clickable div insufficient, and what should replace it?</li>
        </ol>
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
