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
        Beyond <code>useState</code> and <code>useEffect</code>, React includes focused
        hooks for keeping slow UIs responsive, measuring layout, wiring accessible IDs,
        and syncing with outside data. Each section explains the problem first, then
        shows the hook that solves it.
      </p>

      {/* 1. useTransition */}
      <section style={sectionStyle}>
        <h2>1. useTransition and startTransition</h2>
        <p>
          By default, every state update is urgent. If switching tabs triggers a heavy
          render, clicks and typing can feel frozen until that render finishes.
        </p>
        <p>
          Wrapping an update in <code>startTransition</code> marks it as lower priority.
          React renders it in the background and interrupts it if the user types or
          clicks again. <code>useTransition</code> gives you an <code>isPending</code>{" "}
          flag so you can show subtle loading feedback, and in React 19 it also supports
          <code>async</code> functions.
        </p>
        <pre style={codeStyle}>
{`const [isPending, startTransition] = useTransition();

function selectTab(nextTab) {
  startTransition(() => {
    setTab(nextTab); // Interruptible so typing and clicks stay responsive
  });
}`}
        </pre>
        <p>
          If the user clicks Tab B and immediately switches to Tab C, React drops the
          half-finished Tab B render and shows Tab C instead.
        </p>
      </section>

      {/* 2. useDeferredValue */}
      <section style={sectionStyle}>
        <h2>2. useDeferredValue</h2>
        <p>
          Imagine a search input paired with a slow list of 1,000 filtered items. When
          you cannot wrap the state setter in <code>startTransition</code> (for example,
          the value arrives as a prop), <code>useDeferredValue</code> defers the value
          itself.
        </p>
        <p>
          The input reads the fresh value immediately, while the heavy list uses the
          slightly delayed copy and catches up when the browser has free time. React 19
          also accepts an optional initial value for the first render.
        </p>
        <pre style={codeStyle}>
{`const [query, setQuery] = useState("");
// Input reads \`query\` right away; slow list reads \`deferredQuery\`
const deferredQuery = useDeferredValue(query, "");`}
        </pre>
      </section>

      {/* 3. useId */}
      <section style={sectionStyle}>
        <h2>3. useId</h2>
        <p>
          Hardcoding <code>id=&quot;email&quot;</code> inside a reusable input component
          breaks as soon as two copies appear on the same page. Clicking the second label
          would focus the first input.
        </p>
        <p>
          <code>useId</code> generates a unique ID that matches between server rendering
          and the browser (SSR-safe), making it reliable for <code>htmlFor</code> and{" "}
          <code>aria-describedby</code>. Do not use it for list <code>key</code> props;
          keys should come from your data.
        </p>
      </section>

      {/* 4. useLayoutEffect & useInsertionEffect */}
      <section style={sectionStyle}>
        <h2>4. useLayoutEffect and useInsertionEffect</h2>
        <p>
          Most effects can wait until after the browser paints. When you need to read
          an element&apos;s size or adjust its position before the user sees a flicker
          (like positioning a tooltip), React offers two earlier hooks:
        </p>
        <ul>
          <li>
            <strong>useLayoutEffect:</strong> runs right after React updates the DOM,
            but before the browser paints the screen. Because it does not run during
            server rendering, using it in SSR code logs a warning.
          </li>
          <li>
            <strong>useInsertionEffect:</strong> runs before DOM changes are applied. It
            exists for CSS-in-JS libraries that inject <code>&lt;style&gt;</code> tags;
            app code rarely needs it.
          </li>
        </ul>
      </section>

      {/* 5. useImperativeHandle */}
      <section style={sectionStyle}>
        <h2>5. useImperativeHandle</h2>
        <p>
          Passing a <code>ref</code> to a child component normally exposes its entire
          DOM node. <code>useImperativeHandle</code> lets you expose only the exact
          methods you want a parent to call—such as <code>focusAndClear()</code>—keeping
          internal DOM details private.
        </p>
        <p>
          In React 19, function components accept <code>ref</code> as a normal prop, so
          you no longer need to wrap them in <code>forwardRef</code>.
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
          Some values live outside React—like <code>navigator.onLine</code> or a
          third-party state library. Reading them directly during rendering can cause
          mismatched UI during concurrent updates or hydration (attaching React to
          server-rendered HTML).
        </p>
        <p>
          <code>useSyncExternalStore</code> takes a subscribe function, a client snapshot
          reader, and an optional server snapshot reader to keep every render consistent.
          <code>useDebugValue</code> simply displays a readable label for a custom hook
          inside React DevTools; it does not affect how your app runs.
        </p>
      </section>

      {/* 7. useEffectEvent (React 19.2) */}
      <section style={sectionStyle}>
        <h2>7. useEffectEvent</h2>
        <p>
          Sometimes an effect needs to read the latest value of a prop without re-running
          when that prop changes. For example, a chat effect should reconnect when{" "}
          <code>roomId</code> changes, not just because the user switched{" "}
          <code>theme</code> and a toast notification wants the current color.
        </p>
        <p>
          <code>useEffectEvent</code> pulls that non-reactive callback out so it always
          sees fresh state and props without going into the dependency array. Call it
          only from inside your effect, never during render or from regular click
          handlers.
        </p>
        <pre style={codeStyle}>
{`import { useEffect, useEffectEvent } from 'react';

function ChatRoom({ roomId, theme }) {
  // Always reads the latest theme without causing a reconnect
  const onConnected = useEffectEvent(() => {
    showNotification(\`Connected to \${roomId}\`, theme);
  });

  useEffect(() => {
    const conn = connect(roomId);
    conn.on('connected', () => onConnected());
    return () => conn.disconnect();
  }, [roomId]); // Reconnects only when roomId changes
}`}
        </pre>
      </section>

      {/* 8. use() API */}
      <section style={sectionStyle}>
        <h2>8. The use() API</h2>
        <p>
          <code>use()</code> reads a Promise or a Context directly during render. If you
          pass a Promise, the component suspends until it resolves, displaying the
          nearest <code>&lt;Suspense&gt;</code> fallback in the meantime.
        </p>
        <p>
          Unlike hooks, <code>use()</code> can be called inside <code>if</code>{" "}
          statements. Make sure the Promise is created outside render or stored in state;
          creating a fresh Promise on every render makes the component suspend in a loop.
        </p>
        <pre style={codeStyle}>
{`import { use, Suspense } from 'react';

function Greeting({ showTheme, themeContext, messagePromise }) {
  // Conditional context read (valid with use(), invalid with useContext)
  const theme = showTheme ? use(themeContext) : "plain";

  // Read a promise during render (shows nearest <Suspense> fallback while pending)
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
  // Conditional context read with `use()`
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

  // useEffectEvent demo: count ticks without resetting interval when prefix changes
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
    Promise.resolve("React 19's use() unwraps Promises inside Suspense.")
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
              onClick={() => customInputRef.current?.focusAndFill("Filled via imperative handle")}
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
            Switch Prefix (No Interval Reset)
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
