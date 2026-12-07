import {
  useState,
  useTransition,
  useDeferredValue,
  useId,
  useLayoutEffect,
  useImperativeHandle,
  useSyncExternalStore,
  useDebugValue,
  useEffect,
  useEffectEvent,
  useRef,
  use,
  createContext,
  Suspense
} from "react";

/**
 * PHASE 10: THE REMAINING OFFICIAL HOOKS
 *
 * Scope: useTransition, useDeferredValue, useId, useLayoutEffect,
 * useInsertionEffect, useImperativeHandle, useSyncExternalStore,
 * useDebugValue, useEffectEvent, and the use() API, with live demos.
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

export default function PhaseTenNotes() {
  return (
    <div style={{ padding: "40px", fontFamily: "system-ui, sans-serif", lineHeight: "1.6", maxWidth: "900px", margin: "0 auto", color: "#333" }}>
      <h1 style={{ fontSize: "2.3rem", borderBottom: "3px solid #6366f1", display: "inline-block", color: "#0f172a" }}>
        Phase 10: Complete Official React Hooks Reference (React 19.2)
      </h1>
      <p>
        Beyond the core hooks, React provides specialized hooks for concurrent UI,
        layout measurement, accessibility, external stores, and reading asynchronous
        resources. This lesson covers each one and the problem it solves.
      </p>

      {/* 1. useTransition */}
      <section style={sectionStyle}>
        <h2>1. useTransition and startTransition</h2>
        <p>
          State updates are urgent by default. A slow render for a large view delays
          typing and clicks. Marking an update as a transition lets React render it in
          the background and interrupt it when a more urgent update arrives. useTransition
          returns a pending flag and the startTransition function.
        </p>
        <p>
          React 19 also accepts async functions in startTransition. The pending flag
          remains true until the asynchronous work completes.
        </p>
        <pre style={codeStyle}>
{`const [isPending, startTransition] = useTransition();

function selectTab(nextTab) {
  startTransition(() => {
    setTab(nextTab); // Interruptible! UI never freezes.
  });
}`}
        </pre>
      </section>

      {/* 2. useDeferredValue */}
      <section style={sectionStyle}>
        <h2>2. useDeferredValue</h2>
        <p>
          useDeferredValue defers a value rather than a setter call. The urgent UI reads
          the current value while the expensive subtree reads the deferred value and
          catches up when the browser is idle. React 19 adds an optional initial value
          for the first render.
        </p>
        <pre style={codeStyle}>
{`const [query, setQuery] = useState("");
// Input uses \`query\` (instant!). Slow list uses \`deferredQuery\` (non-blocking!).
// Optional 2nd arg (React 19): initialValue for the very first render.
const deferredQuery = useDeferredValue(query, "");`}
        </pre>
      </section>

      {/* 3. useId */}
      <section style={sectionStyle}>
        <h2>3. useId</h2>
        <p>
          A hardcoded id breaks when the same form component is rendered twice. useId
          returns a unique, stable, SSR-safe identifier for label htmlFor and
          aria-describedby. It must not be used to generate list keys; keys must come
          from the data.
        </p>
      </section>

      {/* 4. useLayoutEffect & useInsertionEffect */}
      <section style={sectionStyle}>
        <h2>4. useLayoutEffect and useInsertionEffect</h2>
        <ul>
          <li>
            <strong>useLayoutEffect:</strong> runs synchronously after DOM mutations but
            before the browser paints. Use it to measure layout and reposition elements
            without a visible flicker. It does not run during server rendering, which
            produces a warning.
          </li>
          <li>
            <strong>useInsertionEffect:</strong> runs before DOM mutations and is intended
            for CSS-in-JS libraries that insert style elements. Application code should
            not use it.
          </li>
        </ul>
      </section>

      {/* 5. useImperativeHandle */}
      <section style={sectionStyle}>
        <h2>5. useImperativeHandle</h2>
        <p>
          A forwarded ref normally exposes the entire DOM node. useImperativeHandle lets a
          child expose a narrow, explicit API instead. In React 19, ref is an ordinary
          prop for function components, which removes the need for forwardRef.
        </p>
        <pre style={codeStyle}>
{`function FancyInput({ ref }) {
  const internalInputRef = useRef(null);

  useImperativeHandle(ref, () => ({
    focusAndClear() {
      internalInputRef.current.value = "";
      internalInputRef.current.focus();
    }
  }));

  return <input ref={internalInputRef} />;
}`}
        </pre>
      </section>

      {/* 6. useSyncExternalStore & useDebugValue */}
      <section style={sectionStyle}>
        <h2>6. useSyncExternalStore and useDebugValue</h2>
        <p>
          useSyncExternalStore subscribes a component to a store outside React, such as
          navigator.onLine or a third-party state library. Its subscribe, client
          snapshot, and optional server snapshot arguments ensure a consistent value
          across concurrent renders and hydration.
        </p>
        <p>
          useDebugValue adds a label for a custom hook in React DevTools. It has no
          effect on rendering.
        </p>
      </section>

      {/* 7. useEffectEvent (React 19.2) */}
      <section style={sectionStyle}>
        <h2>7. useEffectEvent</h2>
        <p>
          An effect can depend on values that should not cause it to re-run. A chat
          effect depends on roomId but only reads the current theme in a notification.
          Adding theme to the dependencies would reconnect the chat on every theme
          change.
        </p>
        <p>
          useEffectEvent extracts that non-reactive logic so it always reads the latest
          values without being a dependency of the effect. It must be called from
          inside the effect, not from event handlers or render.
        </p>
        <pre style={codeStyle}>
{`import { useEffect, useEffectEvent } from 'react';

function ChatRoom({ roomId, theme }) {
  // Always sees the latest 'theme', and is NOT a reactive dependency!
  const onConnected = useEffectEvent(() => {
    showNotification(\`Connected to \${roomId}\`, theme);
  });

  useEffect(() => {
    const conn = connect(roomId);
    conn.on('connected', () => onConnected());
    return () => conn.disconnect();
  }, [roomId]); // Only reconnects when roomId changes — never on theme change!
}`}
        </pre>
      </section>

      {/* 8. use() API */}
      <section style={sectionStyle}>
        <h2>8. The use() API</h2>
        <p>
          use() reads a Promise or a context value during render. A promise suspends the
          component until it resolves, so the nearest Suspense boundary shows its
          fallback. Unlike hooks, use() may be called conditionally. The promise must be
          created outside render or memoized; creating a new promise during render
          suspends on every render.
        </p>
        <pre style={codeStyle}>
{`import { use, Suspense } from 'react';

function Greeting({ showTheme, themeContext, messagePromise }) {
  // 1. Conditional Context read (illegal with useContext, LEGAL with use()!)
  const theme = showTheme ? use(themeContext) : "plain";

  // 2. Unwrap a Promise directly during render (triggers nearest <Suspense> fallback!)
  const message = use(messagePromise);
  return <p data-theme={theme}>{message}</p>;
}`}
        </pre>
      </section>

      {/* LIVE INTERACTIVE DEMOS */}
      <section style={sectionStyle}>
        <h2>9. Demo: hooks playground</h2>
        <div style={{ border: "2px solid #cbd5e1", padding: "20px", borderRadius: "10px", background: "#f8fafc" }}>
          <HooksPlayground />
        </div>
      </section>

      <section style={sectionStyle}>
        <h2>10. References</h2>
        <ul>
          <li>React hooks reference — https://react.dev/reference/react/hooks</li>
          <li>useTransition — https://react.dev/reference/react/useTransition</li>
          <li>useDeferredValue — https://react.dev/reference/react/useDeferredValue</li>
          <li>useSyncExternalStore — https://react.dev/reference/react/useSyncExternalStore</li>
          <li>useEffectEvent — https://react.dev/reference/react/useEffectEvent</li>
          <li>use() — https://react.dev/reference/react/use</li>
        </ul>
      </section>

      <section>
        <h2>11. Review questions</h2>
        <ol>
          <li>What does startTransition change about a state update, and what does useTransition return?</li>
          <li>Why does useDeferredValue keep typing responsive without wrapping the setter?</li>
          <li>Why must useId not be used for list keys?</li>
          <li>Why is useLayoutEffect appropriate for measuring layout, and why does it warn during server rendering?</li>
          <li>When is useImperativeHandle preferable to exposing a DOM node?</li>
          <li>What problem does useSyncExternalStore solve during concurrent rendering and hydration?</li>
          <li>What does useEffectEvent allow, and where may it be called?</li>
          <li>What must be true of a promise passed to use()?</li>
        </ol>
      </section>
    </div>
  );
}

/* ============================================================================
   LIVE INTERACTIVE HOOK DEMOS
   ============================================================================ */

// 1. Custom hook using useSyncExternalStore + useDebugValue
function subscribeOnline(callback) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}
function useOnlineStatus() {
  const isOnline = useSyncExternalStore(
    subscribeOnline,
    () => navigator.onLine,
    () => true // SSR fallback snapshot
  );
  useDebugValue(isOnline ? "Online" : "Offline");
  return isOnline;
}

// 2. React 19 `ref` as prop + useImperativeHandle
function FocusableInput({ ref, id }) {
  const inputRef = useRef(null);
  useImperativeHandle(ref, () => ({
    focusAndFill(text) {
      if (inputRef.current) {
        inputRef.current.value = text;
        inputRef.current.focus();
      }
    }
  }));
  return (
    <input
      id={id}
      ref={inputRef}
      placeholder="Controlled via useImperativeHandle..."
      style={{ padding: "8px", borderRadius: "4px", border: "1px solid #cbd5e1", width: "260px" }}
    />
  );
}

// 3. React 19 `use()` reading a Promise & conditional Context
const AccentContext = createContext("#4f46e5");

function AsyncTip({ tipPromise, useAccent }) {
  // Conditional Context read with `use()`!
  const accentColor = useAccent ? use(AccentContext) : "#334155";
  const tipText = use(tipPromise);
  return (
    <p style={{ color: accentColor, fontWeight: "bold", margin: "8px 0 0 0" }}>
      Loaded via <code>use(promise)</code>: {tipText}
    </p>
  );
}

const CATALOG = Array.from({ length: 400 }, (_, i) => `React Component Pattern #${i + 1}`);

function HooksPlayground() {
  // useDeferredValue + useTransition
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [isPending, startTransition] = useTransition();
  const [highlightMode, setHighlightMode] = useState(false);

  // useId + useImperativeHandle
  const inputId = useId();
  const customInputRef = useRef(null);

  // useSyncExternalStore
  const isOnline = useOnlineStatus();

  // useLayoutEffect measuring box width before paint
  const measureRef = useRef(null);
  const [boxWidth, setBoxWidth] = useState(0);
  useLayoutEffect(() => {
    if (measureRef.current) {
      setBoxWidth(Math.round(measureRef.current.getBoundingClientRect().width));
    }
  }, [highlightMode]);

  // useEffectEvent demo: count ticks without resetting interval when prefix changes!
  const [prefix, setPrefix] = useState("Tick");
  const [lastTickLog, setLastTickLog] = useState("Waiting for tick...");
  const [tickCount, setTickCount] = useState(0);
  const logTick = useEffectEvent((n) => {
    setLastTickLog(`${prefix} #${n}`);
  });
  useEffect(() => {
    const id = setInterval(() => {
      setTickCount((c) => {
        const next = c + 1;
        logTick(next);
        return next;
      });
    }, 2000);
    return () => clearInterval(id);
  }, []);

  // React 19 `use()` with a cached Promise
  const [tipPromise, setTipPromise] = useState(() =>
    Promise.resolve("React 19's use() unwraps Promises cleanly inside Suspense!")
  );

  const filtered = CATALOG.filter((item) =>
    item.toLowerCase().includes(deferredQuery.toLowerCase())
  ).slice(0, 6);

  return (
    <AccentContext value="#4f46e5">
      <div style={{ display: "grid", gap: "20px" }}>
        <div>
          <h4 style={{ margin: "0 0 6px 0" }}>1. <code>useSyncExternalStore</code> + <code>useLayoutEffect</code></h4>
          <div ref={measureRef} style={{ padding: "10px", background: "white", borderRadius: "6px", border: "1px solid #e2e8f0" }}>
            Network status: <strong>{isOnline ? "Online" : "Offline"}</strong> | Measured box width: <strong>{boxWidth}px</strong>
          </div>
        </div>

        <div>
          <h4 style={{ margin: "0 0 6px 0" }}>2. <code>useDeferredValue</code> + <code>useTransition</code></h4>
          <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter 400 items..."
              style={{ padding: "8px", borderRadius: "4px", border: "1px solid #cbd5e1", width: "220px" }}
            />
            <button
              onClick={() => startTransition(() => setHighlightMode((v) => !v))}
              style={{ padding: "8px 12px", background: "#4f46e5", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}
            >
              {isPending ? "Updating..." : "Toggle Highlight (Transition)"}
            </button>
          </div>
          <ul style={{ marginTop: "8px", opacity: query !== deferredQuery ? 0.6 : 1 }}>
            {filtered.map((item) => (
              <li key={item} style={{ fontWeight: highlightMode ? "bold" : "normal" }}>{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 style={{ margin: "0 0 6px 0" }}>3. <code>useId</code> + <code>useImperativeHandle</code> (React 19 <code>ref</code> prop)</h4>
          <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
            <label htmlFor={inputId}>Accessible Field:</label>
            <FocusableInput id={inputId} ref={customInputRef} />
            <button
              onClick={() => customInputRef.current?.focusAndFill("Filled via imperative handle!")}
              style={{ padding: "8px 12px", cursor: "pointer" }}
            >
              Trigger Handle
            </button>
          </div>
        </div>

        <div>
          <h4 style={{ margin: "0 0 6px 0" }}>4. <code>useEffectEvent</code> (React 19.2)</h4>
          <p style={{ margin: "0 0 6px 0", fontSize: "14px" }}>
            Timer count: <strong>{tickCount}</strong> | Latest log: <strong>{lastTickLog}</strong>
          </p>
          <button
            onClick={() => setPrefix((p) => (p === "Tick" ? "Pulse" : "Tick"))}
            style={{ padding: "6px 12px", cursor: "pointer" }}
          >
            Switch Prefix (No Interval Reset!)
          </button>
        </div>

        <div>
          <h4 style={{ margin: "0 0 6px 0" }}>5. React 19 <code>use(promise)</code> + <code>&lt;Suspense&gt;</code></h4>
          <button
            onClick={() =>
              setTipPromise(
                new Promise((res) =>
                  setTimeout(() => res(`Fresh async tip loaded at ${new Date().toLocaleTimeString()}`), 500)
                )
              )
            }
            style={{ padding: "6px 12px", cursor: "pointer" }}
          >
            Load New Async Tip
          </button>
          <Suspense fallback={<p style={{ color: "#64748b" }}>Loading tip via Suspense...</p>}>
            <AsyncTip tipPromise={tipPromise} useAccent={true} />
          </Suspense>
        </div>
      </div>
    </AccentContext>
  );
}
