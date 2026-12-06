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
 * PHASE 10: COMPLETE OFFICIAL REACT HOOKS REFERENCE (REACT 19.2)
 *
 * Covers EVERY remaining official Hook on react.dev/reference/react/hooks:
 *   1. useTransition & startTransition (Concurrent non-blocking updates + async transitions)
 *   2. useDeferredValue (Keep typing instant while deferring slow renders)
 *   3. useId (SSR-safe unique accessibility IDs)
 *   4. useLayoutEffect & useInsertionEffect (Pre-paint DOM measurement & CSS-in-JS)
 *   5. useImperativeHandle (Customizing ref handles with React 19 `ref` as a prop)
 *   6. useSyncExternalStore (Safe subscriptions to external stores / browser APIs)
 *   7. useDebugValue (Custom React DevTools labels)
 *   8. useEffectEvent (React 19.2! Non-reactive reads inside Effects)
 *   9. use() API (React 19! Reading Promises with Suspense & Conditional Context!)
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
        Beyond <code>useState</code>, <code>useEffect</code>, <code>useRef</code>, <code>useContext</code>,
        and <code>useReducer</code>, official React 19.2 ships specialized hooks for concurrent UI,
        layout measurement, accessibility, external stores, and reading async resources. Every single
        one is explained in plain English below.
      </p>

      {/* 1. useTransition */}
      <section style={sectionStyle}>
        <h2>1. <code>useTransition</code> &amp; <code>startTransition</code> (Non-Blocking UI)</h2>
        <p>
          Normally, every state update is <strong>urgent</strong> â€” if rendering a huge tab takes 200ms,
          typing or clicking feels frozen. Wrapping a state update in <code>startTransition</code> tells
          React: <em>&ldquo;This update is low-priority; keep the UI responsive and interrupt it if the user clicks something else!&rdquo;</em>
        </p>
        <p>In <strong>React 19</strong>, <code>startTransition</code> also supports <code>async</code> functions (Actions) and automatically sets <code>isPending = true</code> until the async work finishes!</p>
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
        <h2>2. <code>useDeferredValue</code> (Smooth Typing Over Heavy Lists)</h2>
        <p>
          Similar to <code>useTransition</code>, except you use it when you receive a <strong>value</strong>
          (like a search query prop) and can&apos;t wrap the setter directly. React updates the input
          immediately, then updates the heavy list using the deferred copy in the background!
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
        <h2>3. <code>useId</code> (Unique Accessibility IDs)</h2>
        <p>
          Hardcoding <code>id=&quot;email&quot;</code> breaks accessibility if the same form component appears
          twice on one page! <code>useId()</code> generates a guaranteed-unique, SSR-safe ID for
          <code>&lt;label htmlFor&gt;</code> and <code>aria-describedby</code>.
        </p>
        <p><strong>Rule:</strong> NEVER use <code>useId()</code> to generate list <code>key</code>s (keys must come from your data!).</p>
      </section>

      {/* 4. useLayoutEffect & useInsertionEffect */}
      <section style={sectionStyle}>
        <h2>4. <code>useLayoutEffect</code> &amp; <code>useInsertionEffect</code></h2>
        <ul>
          <li>
            <strong><code>useLayoutEffect</code>:</strong> Same signature as <code>useEffect</code>, but fires
            <strong> synchronously BEFORE the browser paints pixels</strong>. Use it ONLY when you must measure
            a DOM element&apos;s exact width/height (like positioning a tooltip) so the user never sees a visual jump/flicker!
          </li>
          <li>
            <strong><code>useInsertionEffect</code>:</strong> Fires even earlier (before DOM mutations). Built strictly
            for CSS-in-JS library authors to inject <code>&lt;style&gt;</code> tags cleanly. Everyday apps don&apos;t call it directly.
          </li>
        </ul>
      </section>

      {/* 5. useImperativeHandle */}
      <section style={sectionStyle}>
        <h2>5. <code>useImperativeHandle</code> (Controlled Ref Exposure)</h2>
        <p>
          Normally, passing a <code>ref</code> to an <code>&lt;input&gt;</code> exposes the entire raw DOM node.
          <code>useImperativeHandle</code> lets a child component expose ONLY specific safe methods (like
          <code>focusAndSelect()</code>) to its parent â€” and in React 19, <code>ref</code> is just a regular prop!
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
        <h2>6. <code>useSyncExternalStore</code> &amp; <code>useDebugValue</code></h2>
        <p>
          If your data lives <strong>outside React</strong> (browser APIs like <code>navigator.onLine</code>,
          <code>window.innerWidth</code>, or third-party stores like Zustand/Redux), use
          <code>useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)</code>. It guarantees
          concurrent renders never read inconsistent (&ldquo;torn&rdquo;) data!
        </p>
        <p>
          <strong><code>useDebugValue(label)</code></strong> lets custom hooks display a friendly status badge
          inside the React DevTools browser extension.
        </p>
      </section>

      {/* 7. useEffectEvent (React 19.2) */}
      <section style={sectionStyle}>
        <h2>7. <code>useEffectEvent</code> (React 19.2 â€” Ending Dependency Array Headaches!)</h2>
        <p>
          Suppose a chat room Effect connects to <code>roomId</code> and logs a notification styled with
          <code>theme</code>. If you put <code>theme</code> in the dependency array, toggling Dark Mode
          <strong> disconnects and reconnects the chat!</strong>
        </p>
        <p>
          <code>useEffectEvent</code> extracts the non-reactive callback so it always reads the
          <strong> latest <code>theme</code></strong> WITHOUT forcing your Effect to re-run!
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
  }, [roomId]); // Only reconnects when roomId changes â€” never on theme change!
}`}
        </pre>
      </section>

      {/* 8. use() API */}
      <section style={sectionStyle}>
        <h2>8. The <code>use(resource)</code> API (React 19)</h2>
        <p>
          <code>use()</code> reads a <strong>Promise</strong> (suspending cleanly inside <code>&lt;Suspense&gt;</code>)
          or a <strong>React Context</strong> directly during render. Unlike every other hook,
          <code>use()</code> <strong>CAN be called conditionally inside <code>if</code> statements and loops!</strong>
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
        <h2>Interactive Demos: Live Hooks Playground</h2>
        <div style={{ border: "2px solid #cbd5e1", padding: "20px", borderRadius: "10px", background: "#f8fafc" }}>
          <HooksPlayground />
        </div>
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
