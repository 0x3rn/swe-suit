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
   Class Error Boundary (React still requires a class for error boundaries)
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
        React includes built-in components and DOM APIs for hiding tabs without losing
        input state, catching render crashes, and rendering HTML on the server. This
        lesson covers each tool along with the accessibility habits every app needs.
      </p>

      {/* 1. <Activity> */}
      <section style={sectionStyle}>
        <h2>1. Activity</h2>
        <p>
          Hiding a tab with conditional rendering unmounts it and wipes any text the user
          typed. Hiding it with CSS (<code>display: none</code>) keeps that text, but
          effects and background updates keep running.
        </p>
        <p>
          <code>&lt;Activity&gt;</code> (added in React 19.2) gives you both benefits.
          With <code>mode=&quot;hidden&quot;</code>, React hides the UI, cleans up its
          effects, and lowers update priority, while keeping component state ready for
          when the user returns.
        </p>
        <pre style={codeStyle}>
{`import { Activity } from 'react';

<Activity mode={activeTab === "notes" ? "visible" : "hidden"}>
  <NotesEditor /> {/* Draft text stays intact when switching tabs */}
</Activity>`}
        </pre>
      </section>

      {/* 2. <Profiler> & Keyed <Fragment> */}
      <section style={sectionStyle}>
        <h2>2. Profiler and keyed Fragment</h2>
        <ul>
          <li>
            <strong>Keyed Fragment:</strong> the shorthand <code>&lt;&gt;...&lt;/&gt;</code>{" "}
            cannot accept a <code>key</code> prop. When a <code>.map()</code> returns
            multiple sibling tags (like a <code>&lt;dt&gt;</code> and{" "}
            <code>&lt;dd&gt;</code> pair) without a wrapper <code>&lt;div&gt;</code>,
            import <code>Fragment</code> and pass <code>key</code> to it.
          </li>
          <li>
            <strong>Profiler:</strong> wraps part of your component tree and calls{" "}
            <code>onRender</code> with the component ID, whether it mounted or updated,
            and how long the render took. Use it in development or profiling builds to
            spot slow subtrees.
          </li>
        </ul>
      </section>

      {/* 3. Real Error Boundary */}
      <section style={sectionStyle}>
        <h2>3. Error boundaries</h2>
        <p>
          Without an error boundary, a runtime error inside one small widget can crash
          your entire React page to a blank screen. An error boundary acts like a
          circuit breaker: it catches errors in child components and displays a fallback
          UI instead.
        </p>
        <p>
          React still requires a class component with{" "}
          <code>static getDerivedStateFromError</code> (to switch to fallback UI) and{" "}
          <code>componentDidCatch</code> (to log the error). It catches errors during
          rendering, lifecycles, and constructors of children—not inside event handlers,
          async callbacks, server rendering, or the boundary itself.
        </p>
      </section>

      {/* 4. React 19 Ref Cleanup, Metadata & Preloading */}
      <section style={sectionStyle}>
        <h2>4. React 19 DOM features</h2>
        <ul>
          <li>
            <strong>Ref callback cleanup:</strong> a callback ref can return a cleanup
            function, which React runs automatically when the element unmounts.
          </li>
          <li>
            <strong>Context as a provider:</strong> you can render{" "}
            <code>&lt;ThemeContext value=&quot;dark&quot;&gt;</code> directly instead of{" "}
            <code>&lt;ThemeContext.Provider&gt;</code>.
          </li>
          <li>
            <strong>Document metadata:</strong> placing <code>&lt;title&gt;</code>,{" "}
            <code>&lt;meta&gt;</code>, or <code>&lt;link&gt;</code> inside a component
            automatically moves them into the document <code>&lt;head&gt;</code>.
          </li>
          <li>
            <strong>Resource hints:</strong> <code>prefetchDNS</code>,{" "}
            <code>preconnect</code>, <code>preload</code>, and <code>preinit</code> let
            the browser start loading fonts, scripts, or connections earlier.
          </li>
          <li>
            <strong>flushSync(fn):</strong> forces React to update the DOM immediately
            instead of batching. Use it as a last resort when you must measure layout
            right after a state change.
          </li>
        </ul>
        <pre style={codeStyle}>
{`// React 19 ref cleanup (no useEffect needed for ResizeObserver)
<div ref={(node) => {
  const observer = new ResizeObserver(() => console.log("Resized"));
  observer.observe(node);
  return () => observer.disconnect(); // Runs when the element unmounts
}} />`}
        </pre>
      </section>

      {/* 5. Server APIs, SSR & Hydration */}
      <section style={sectionStyle}>
        <h2>5. Server rendering and hydration</h2>
        <p>
          With server-side rendering (SSR), the server sends ready-to-read HTML so users
          see content right away. Hydration is the step where React loads in the browser
          and attaches event listeners to that existing HTML without rebuilding it.
        </p>
        <ul>
          <li>
            <strong>renderToString and renderToReadableStream:</strong> turn your
            component tree into HTML on the server. Streaming sends HTML in chunks as{" "}
            <code>&lt;Suspense&gt;</code> boundaries finish loading.
          </li>
          <li>
            <strong>hydrateRoot:</strong> connects React to server-rendered HTML. A
            hydration mismatch happens if the browser&apos;s first render differs from
            the server&apos;s—for example, rendering <code>Date.now()</code>,{" "}
            <code>Math.random()</code>, or a <code>window</code> check directly during
            the first render.
          </li>
          <li>
            <strong>cache(fn):</strong> stores a function&apos;s result for the duration
            of a single server request, so multiple Server Components asking for the same
            data do not repeat the query.
          </li>
        </ul>
      </section>

      {/* 6. Accessibility (A11y) in React */}
      <section style={sectionStyle}>
        <h2>6. Accessibility in React</h2>
        <p>
          Good accessibility means your app works with keyboards and screen readers as
          well as a mouse:
        </p>
        <ul>
          <li>Use real <code>&lt;button&gt;</code> and <code>&lt;a&gt;</code> elements; a clickable <code>&lt;div&gt;</code> misses keyboard activation and screen-reader roles.</li>
          <li>Pair every form input with a <code>&lt;label&gt;</code> using <code>htmlFor</code> and <code>useId</code>.</li>
          <li>When a modal opens, move focus inside it, keep Tab cycling inside it, close it on <code>Escape</code>, and return focus to the trigger button on close.</li>
          <li>Mark live status messages and errors with <code>role=&quot;alert&quot;</code> or <code>aria-live</code> so screen readers announce updates automatically.</li>
          <li>Prefer native HTML elements over adding ARIA attributes to generic divs; use ARIA only when native HTML cannot express the role or state.</li>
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
  const [note, setNote] = useState("Type here, hide this panel, then show it again.");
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
    throw new Error("Simulated component crash.");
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
        <h3 style={{ marginTop: 0 }}><code>createPortal</code> Modal</h3>
        <p>
          Even though this JSX was written inside Phase 11, React mounts this dialog directly inside
          <code> document.body</code> so parent <code>overflow: hidden</code> cannot clip it.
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
