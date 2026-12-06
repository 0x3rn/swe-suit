import { useState, useReducer, useEffect, useId, useDeferredValue, useActionState, useOptimistic, useTransition } from "react";
import { createPortal } from "react-dom";

/**
 * ============================================================================
 * REACT MASTERCLASS: 12 HANDS-ON CHALLENGES (WITH WORKING SOLUTIONS!)
 * ============================================================================
 * Try building each challenge yourself first using the prompt & hints, then
 * toggle "Show Working Solution & Code" to compare your answer!
 */

// ----------------------------------------------------------------------------
// CHALLENGE 1: Snapshot-Safe Multi-Step Counter (Beginner)
// ----------------------------------------------------------------------------
function Challenge1Solution() {
  const [count, setCount] = useState(0);
  const addFive = () => {
    for (let i = 0; i < 5; i++) {
      setCount((prev) => prev + 1); // Functional updater avoids stale snapshot!
    }
  };
  return (
    <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
      <strong>Count: {count}</strong>
      <button onClick={addFive}>Add +5 Safely</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

// ----------------------------------------------------------------------------
// CHALLENGE 2: Lifting State Up â€” Single-Open Accordion (Beginner)
// ----------------------------------------------------------------------------
const FAQ_ITEMS = [
  { id: "a", q: "Why lift state up?", a: "So sibling panels coordinate through their nearest shared parent." },
  { id: "b", q: "Why avoid array index as key?", a: "Reordering or deleting shifts indices and corrupts component state." },
  { id: "c", q: "When should I use useEffect?", a: "Only to synchronize React with an external system (timers, DOM, network)." }
];
function Challenge2Solution() {
  const [openId, setOpenId] = useState("a");
  return (
    <div>
      {FAQ_ITEMS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} style={{ borderBottom: "1px solid #e2e8f0", padding: "8px 0" }}>
            <button
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              style={{ fontWeight: "bold", background: "none", border: "none", cursor: "pointer", padding: 0 }}
            >
              {isOpen ? "â–¼" : "â–¶"} {item.q}
            </button>
            {isOpen && <p style={{ margin: "6px 0 0 18px", color: "#475569" }}>{item.a}</p>}
          </div>
        );
      })}
    </div>
  );
}

// ----------------------------------------------------------------------------
// CHALLENGE 3: Immutable Nested State Updater (Beginner/Intermediate)
// ----------------------------------------------------------------------------
function Challenge3Solution() {
  const [profile, setProfile] = useState({
    name: "Somto",
    settings: { darkMode: false, notifications: true }
  });
  const toggleDark = () => {
    setProfile((prev) => ({
      ...prev,
      settings: { ...prev.settings, darkMode: !prev.settings.darkMode }
    }));
  };
  return (
    <div style={{ padding: "10px", borderRadius: "6px", background: profile.settings.darkMode ? "#1e293b" : "#fff", color: profile.settings.darkMode ? "#f8fafc" : "#0f172a", border: "1px solid #cbd5e1" }}>
      <p style={{ margin: "0 0 8px 0" }}>{profile.name} â€” Theme: <strong>{profile.settings.darkMode ? "Dark" : "Light"}</strong></p>
      <button onClick={toggleDark}>Toggle Nested Dark Mode</button>
    </div>
  );
}

// ----------------------------------------------------------------------------
// CHALLENGE 4: Derived State Without useEffect â€” Live Cart Summary (Intermediate)
// ----------------------------------------------------------------------------
function Challenge4Solution() {
  const [items, setItems] = useState([
    { id: 1, name: "Notebook", price: 12, qty: 2 },
    { id: 2, name: "Pen Pack", price: 5, qty: 1 }
  ]);
  // Derived directly during render â€” ZERO useEffect needed!
  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  const changeQty = (id, delta) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item
      )
    );
  };

  return (
    <div>
      {items.map((item) => (
        <div key={item.id} style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "6px" }}>
          <span>{item.name} (${item.price}) x {item.qty}</span>
          <button onClick={() => changeQty(item.id, 1)}>+</button>
          <button onClick={() => changeQty(item.id, -1)}>-</button>
        </div>
      ))}
      <p style={{ margin: "8px 0 0 0" }}><strong>Total items: {totalCount} | Subtotal: ${subtotal}</strong></p>
    </div>
  );
}

// ----------------------------------------------------------------------------
// CHALLENGE 5: Custom Hook â€” useLocalStorage (Intermediate)
// ----------------------------------------------------------------------------
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [key, value]);

  return [value, setValue];
}
function Challenge5Solution() {
  const [note, setNote] = useLocalStorage("react-hub-challenge-note", "Saved across reloads!");
  return (
    <input
      value={note}
      onChange={(e) => setNote(e.target.value)}
      style={{ padding: "8px", width: "100%", maxWidth: "360px", borderRadius: "4px", border: "1px solid #cbd5e1" }}
    />
  );
}

// ----------------------------------------------------------------------------
// CHALLENGE 6: Debounced Search with Effect Cleanup (Intermediate)
// ----------------------------------------------------------------------------
function Challenge6Solution() {
  const [input, setInput] = useState("");
  const [debounced, setDebounced] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(input), 400);
    return () => clearTimeout(timer); // Cleanup cancels previous timer on every keystroke!
  }, [input]);

  return (
    <div>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type fast and watch debounced output..."
        style={{ padding: "8px", width: "280px", borderRadius: "4px", border: "1px solid #cbd5e1" }}
      />
      <p style={{ margin: "8px 0 0 0" }}>Debounced value (400ms): <strong>{debounced || "(empty)"}</strong></p>
    </div>
  );
}

// ----------------------------------------------------------------------------
// CHALLENGE 7: Key-Based Form Reset Without useEffect (Intermediate)
// ----------------------------------------------------------------------------
function ProfileEditor({ initialName }) {
  const [name, setName] = useState(initialName);
  return (
    <input
      value={name}
      onChange={(e) => setName(e.target.value)}
      style={{ padding: "8px", borderRadius: "4px", border: "1px solid #cbd5e1" }}
    />
  );
}
function Challenge7Solution() {
  const users = [
    { id: 1, name: "Ada Lovelace" },
    { id: 2, name: "Grace Hopper" }
  ];
  const [selected, setSelected] = useState(users[0]);
  return (
    <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
      {users.map((u) => (
        <button key={u.id} onClick={() => setSelected(u)}>Edit {u.name}</button>
      ))}
      <ProfileEditor key={selected.id} initialName={selected.name} />
    </div>
  );
}

// ----------------------------------------------------------------------------
// CHALLENGE 8: useReducer Undo / Redo Text History (Advanced)
// ----------------------------------------------------------------------------
function historyReducer(state, action) {
  switch (action.type) {
    case "SET":
      return { past: [...state.past, state.present], present: action.value, future: [] };
    case "UNDO": {
      if (state.past.length === 0) return state;
      const previous = state.past[state.past.length - 1];
      return { past: state.past.slice(0, -1), present: previous, future: [state.present, ...state.future] };
    }
    case "REDO": {
      if (state.future.length === 0) return state;
      const next = state.future[0];
      return { past: [...state.past, state.present], present: next, future: state.future.slice(1) };
    }
    default:
      return state;
  }
}
function Challenge8Solution() {
  const [state, dispatch] = useReducer(historyReducer, { past: [], present: "Hello", future: [] });
  return (
    <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
      <input
        value={state.present}
        onChange={(e) => dispatch({ type: "SET", value: e.target.value })}
        style={{ padding: "8px", borderRadius: "4px", border: "1px solid #cbd5e1" }}
      />
      <button onClick={() => dispatch({ type: "UNDO" })} disabled={state.past.length === 0}>Undo</button>
      <button onClick={() => dispatch({ type: "REDO" })} disabled={state.future.length === 0}>Redo</button>
    </div>
  );
}

// ----------------------------------------------------------------------------
// CHALLENGE 9: Accessible Portal Modal with Escape Key + useId (Advanced)
// ----------------------------------------------------------------------------
function Challenge9Solution() {
  const [open, setOpen] = useState(false);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div>
      <button onClick={() => setOpen(true)}>Open Accessible Modal</button>
      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1100 }}
          >
            <div style={{ background: "white", padding: "20px", borderRadius: "8px", maxWidth: "360px" }}>
              <h4 id={titleId} style={{ marginTop: 0 }}>Accessible Portal Dialog</h4>
              <p>Press <strong>Escape</strong> or click Close.</p>
              <button onClick={() => setOpen(false)}>Close</button>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

// ----------------------------------------------------------------------------
// CHALLENGE 10: Smooth Search with useDeferredValue (Advanced)
// ----------------------------------------------------------------------------
const BIG_LIST = Array.from({ length: 1500 }, (_, i) => `Package #${i + 1}`);
function Challenge10Solution() {
  const [q, setQ] = useState("");
  const deferredQ = useDeferredValue(q);
  const matches = BIG_LIST.filter((x) => x.toLowerCase().includes(deferredQ.toLowerCase()));
  return (
    <div>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search 1,500 packages..."
        style={{ padding: "8px", width: "240px", borderRadius: "4px", border: "1px solid #cbd5e1" }}
      />
      <p style={{ margin: "6px 0 0 0", fontSize: "14px" }}>
        Matches: <strong>{matches.length}</strong> (Showing first 3: {matches.slice(0, 3).join(", ")})
      </p>
    </div>
  );
}

// ----------------------------------------------------------------------------
// CHALLENGE 11: React 19 useActionState Newsletter Form (React 19)
// ----------------------------------------------------------------------------
async function subscribeAction(_prev, formData) {
  const email = String(formData.get("email") ?? "").trim();
  await new Promise((r) => setTimeout(r, 400));
  if (!email.includes("@")) return { ok: false, msg: "Please enter a valid email address." };
  return { ok: true, msg: `Subscribed ${email}!` };
}
function Challenge11Solution() {
  const [result, formAction, isPending] = useActionState(subscribeAction, null);
  return (
    <form action={formAction} style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
      <input name="email" placeholder="you@example.com" style={{ padding: "8px", borderRadius: "4px", border: "1px solid #cbd5e1" }} />
      <button type="submit" disabled={isPending}>{isPending ? "Joining..." : "Subscribe"}</button>
      {result && <span style={{ color: result.ok ? "#15803d" : "#dc2626", fontSize: "14px" }}>{result.msg}</span>}
    </form>
  );
}

// ----------------------------------------------------------------------------
// CHALLENGE 12: React 19 useOptimistic Task Toggle (React 19)
// ----------------------------------------------------------------------------
function Challenge12Solution() {
  const [done, setDone] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [optimisticDone, setOptimisticDone] = useOptimistic(done, (_cur, next) => next);

  const toggle = () => {
    const next = !done;
    startTransition(async () => {
      setOptimisticDone(next);
      await new Promise((r) => setTimeout(r, 500));
      setDone(next);
    });
  };

  return (
    <button onClick={toggle} disabled={isPending} style={{ padding: "8px 14px", cursor: "pointer" }}>
      {optimisticDone ? "âœ“ Completed" : "â—‹ Mark Complete"} {isPending && "(syncing...)"}
    </button>
  );
}

const CHALLENGES = [
  { id: 1, level: "Beginner", title: "Snapshot-Safe +5 Counter", prompt: "Build a button that increments a counter 5 times inside one click handler without hitting the state snapshot bug.", hint: "Use the functional updater form: setCount(prev => prev + 1).", Demo: Challenge1Solution },
  { id: 2, level: "Beginner", title: "Single-Open Accordion (Lifting State)", prompt: "Render 3 FAQ panels where opening one automatically closes the others.", hint: "Store `openId` in the parent component instead of separate booleans inside each panel.", Demo: Challenge2Solution },
  { id: 3, level: "Beginner", title: "Immutable Nested Object Toggle", prompt: "Toggle `profile.settings.darkMode` without mutating the original object.", hint: "Spread both the outer object AND the inner `settings` object.", Demo: Challenge3Solution },
  { id: 4, level: "Intermediate", title: "Derived Cart Totals (Zero useEffect)", prompt: "Compute `totalCount` and `subtotal` dynamically as quantities change, without extra state or `useEffect`.", hint: "Calculate both using `.reduce()` directly during render.", Demo: Challenge4Solution },
  { id: 5, level: "Intermediate", title: "Custom `useLocalStorage` Hook", prompt: "Create a reusable hook that initializes from `localStorage` lazily and syncs updates back automatically.", hint: "Pass a lazy initializer function `useState(() => ...)` and sync inside `useEffect`.", Demo: Challenge5Solution },
  { id: 6, level: "Intermediate", title: "Debounced Input with Cleanup", prompt: "Update a `debounced` value only after the user pauses typing for 400ms.", hint: "Start `setTimeout` in `useEffect` and return `() => clearTimeout(timer)`.", Demo: Challenge6Solution },
  { id: 7, level: "Intermediate", title: "Key-Based Form Reset", prompt: "Reset an editor's input state whenever the user switches profiles â€” WITHOUT using `useEffect`.", hint: "Pass `key={selected.id}` to `<ProfileEditor />`.", Demo: Challenge7Solution },
  { id: 8, level: "Advanced", title: "Undo / Redo History with `useReducer`", prompt: "Implement Undo and Redo stacks (`past`, `present`, `future`) using a pure reducer.", hint: "Handle `SET`, `UNDO`, and `REDO` actions immutably.", Demo: Challenge8Solution },
  { id: 9, level: "Advanced", title: "Accessible Portal Modal (`createPortal` + `useId`)", prompt: "Render a modal into `document.body` with `role='dialog'`, `aria-labelledby`, and `Escape`-to-close cleanup.", hint: "Combine `createPortal`, `useId()`, and a `keydown` listener in `useEffect`.", Demo: Challenge9Solution },
  { id: 10, level: "Advanced", title: "Non-Blocking Search (`useDeferredValue`)", prompt: "Filter 1,500 items smoothly while keeping the text input instant.", hint: "Pass `query` to `useDeferredValue(query)` and filter with the deferred value.", Demo: Challenge10Solution },
  { id: 11, level: "React 19", title: "Form Validation with `useActionState`", prompt: "Build a newsletter signup form using `<form action={formAction}>` and `useActionState`.", hint: "Return `{ ok, msg }` from your async action function and disable the button with `isPending`.", Demo: Challenge11Solution },
  { id: 12, level: "React 19", title: "Instant Toggle with `useOptimistic`", prompt: "Flip a task checkbox immediately while simulating a 500ms server save.", hint: "Call `setOptimisticDone(next)` inside `startTransition(async () => ...)`.", Demo: Challenge12Solution }
];

const REACT_QUIZ_GAME = [
  { id: 1, q: "What happens if you call `setCount(count + 1)` three times inside ONE button click?", opts: ["Count increases by 3", "Count increases by 1 because all 3 read the same render snapshot", "React crashes", "Count resets to 0"], ans: 1, why: "State is a snapshot per render! Pass an updater `setCount(c => c + 1)` to queue increments." },
  { id: 2, q: "Why should you NEVER define `function Child() {}` INSIDE `function Parent() {}`?", opts: ["It's a syntax error", "Child gets a brand new function identity on every render, destroying its state and focus!", "Hooks stop working in Parent", "Props become undefined"], ans: 1, why: "React sees a different component type every render and unmounts/remounts Child from scratch!" },
  { id: 3, q: "You have `firstName` and `lastName` in state. How should you get `fullName`?", opts: ["Store `fullName` in a 3rd `useState` and sync with `useEffect`", "Compute `const fullName = firstName + ' ' + lastName` right during render!", "Use `useRef`", "Use Context"], ans: 1, why: "Derived values belong directly in render — zero extra renders and zero sync bugs!" },
  { id: 4, q: "How do you reset a `<ChatEditor />` component's draft state when `recipientId` changes — without `useEffect`?", opts: ["Pass `key={recipientId}` to `<ChatEditor />`", "Call `window.location.reload()`", "Mutate a ref during render", "Wrap it in `React.memo`"], ans: 0, why: "Changing a component's `key` tells React it's a brand new instance and resets its state cleanly." },
  { id: 5, q: "What makes React 19's `use(resource)` unique compared to every other Hook?", opts: ["It runs on a Web Worker", "It CAN be called conditionally inside `if` statements and loops!", "It replaces `useState`", "It only works in class components"], ans: 1, why: "Unlike `useState`/`useEffect`/`useContext`, `use(promiseOrContext)` can be called inside conditionals!" },
  { id: 6, q: "What does `{items.length && <List />}` render on screen when `items` is empty (`[]`)?", opts: ["Nothing", "Literally the number `0`!", "`false`", "Throws an error"], ans: 1, why: "`0 && <List />` evaluates to `0`, and React renders numbers! Always write `{items.length > 0 && <List />}`." },
  { id: 7, q: "Why does `useEffect` run TWICE on mount in development mode?", opts: ["A Vite bug", "`<StrictMode>` intentionally mounts → unmounts → remounts in dev to verify your cleanup function!", "Because of React Router", "Because of `useState`"], ans: 1, why: "StrictMode stress-tests effects in development only so missing cleanups are caught early." },
  { id: 8, q: "Which React 19.2 Hook lets an Effect read the latest `theme` WITHOUT re-running the Effect when `theme` changes?", opts: ["useMemo", "useEffectEvent", "useDeferredValue", "useId"], ans: 1, why: "`useEffectEvent` separates non-reactive reads from reactive Effects cleanly!" },
  { id: 9, q: "Where MUST you call `useFormStatus()` (from `react-dom`)?", opts: ["Inside the same component that renders `<form>`", "Inside a child component rendered INSIDE `<form>`", "Inside `useEffect`", "In `main.jsx`"], ans: 1, why: "`useFormStatus()` reads the pending state of the nearest PARENT `<form>`." },
  { id: 10, q: "What does React 19.2's `<Activity mode='hidden'>` do?", opts: ["Deletes component state like `{false && <Tab />}`", "Hides UI while PRESERVING state and cleaning up Effects!", "Triggers an Error Boundary", "Forces synchronous DOM painting"], ans: 1, why: "`<Activity>` preserves state/DOM while unmounting Effects and deferring low-priority work." },
  { id: 11, q: "Which Hook prevents 'tearing' when subscribing to an external non-React store like `navigator.onLine`?", opts: ["useEffect", "useSyncExternalStore", "useReducer", "useRef"], ans: 1, why: "`useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)` guarantees consistent concurrent reads." },
  { id: 12, q: "When does `useLayoutEffect` fire compared to `useEffect`?", opts: ["After the browser paints pixels", "Synchronously AFTER DOM mutations but BEFORE the browser paints pixels", "Before the component renders", "Only on the server"], ans: 1, why: "Use `useLayoutEffect` only when measuring/adjusting DOM layout to avoid visual flicker." },
  { id: 13, q: "What happens if an async server call fails while `useOptimistic` is showing an optimistic value?", opts: ["You must manually call `revert()`", "React automatically snaps back to the real underlying state when the Action finishes!", "The page crashes", "The optimistic value stays forever"], ans: 1, why: "Optimistic state automatically reconciles back to real state once the async transition settles." },
  { id: 14, q: "Which errors do React Error Boundaries NOT catch?", opts: ["Render-phase errors", "Errors thrown inside click event handlers (use `try/catch` there!)", "Errors in child constructors", "Errors in `use(rejectedPromise)`"], ans: 1, why: "Error Boundaries catch render/lifecycle crashes; handle event-handler errors with standard `try/catch`." },
  { id: 15, q: "What is the #1 bug when calling `use(fetch('/api'))` directly inside a Client Component?", opts: ["`fetch` doesn't return a Promise", "Creating a brand new Promise every render causes an infinite Suspense loop!", "`use()` only works with strings", "CORS is disabled"], ans: 1, why: "Promises passed to `use()` must be cached across renders (from a Server Component, state, or cache)." }
];

export default function ReactChallenges() {
  const [tab, setTab] = useState("coding");
  const [revealed, setRevealed] = useState({});
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  const toggleReveal = (id) => {
    setRevealed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const currentQ = REACT_QUIZ_GAME[qIdx];
  const pickOption = (idx) => {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === currentQ.ans) {
      setScore((s) => s + 1);
      setStreak((st) => st + 1);
    } else {
      setStreak(0);
    }
  };
  const nextQ = () => {
    if (qIdx + 1 >= REACT_QUIZ_GAME.length) setFinished(true);
    else { setQIdx((i) => i + 1); setPicked(null); }
  };
  const restartQuiz = () => { setQIdx(0); setPicked(null); setScore(0); setStreak(0); setFinished(false); };

  return (
    <div style={{ padding: "40px", fontFamily: "system-ui, sans-serif", lineHeight: "1.6", maxWidth: "900px", margin: "0 auto", color: "#333" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <h1 style={{ fontSize: "2.3rem", borderBottom: "3px solid #f59e0b", display: "inline-block", color: "#0f172a", margin: 0 }}>
          12 Hands-On React Challenges &amp; Quiz Game
        </h1>
        <div style={{ display: "flex", gap: "8px" }}>
          <button
            onClick={() => setTab("coding")}
            style={{ padding: "8px 14px", borderRadius: "6px", border: "none", cursor: "pointer", fontWeight: "bold", background: tab === "coding" ? "#0f172a" : "#e2e8f0", color: tab === "coding" ? "white" : "#0f172a" }}
          >
            12 Coding Challenges
          </button>
          <button
            onClick={() => setTab("quiz")}
            style={{ padding: "8px 14px", borderRadius: "6px", border: "none", cursor: "pointer", fontWeight: "bold", background: tab === "quiz" ? "#6366f1" : "#e2e8f0", color: tab === "quiz" ? "white" : "#0f172a" }}
          >
            15-Question Quiz &amp; Bug-Hunt
          </button>
        </div>
      </div>

      {tab === "coding" ? (
        <>
          <p>
            Practice builds mastery! Read each challenge prompt, try coding it yourself, and click
            <strong> Reveal Live Solution</strong> to test the official pattern interactively.
          </p>

          <div style={{ display: "grid", gap: "18px", marginTop: "24px" }}>
            {CHALLENGES.map((ch) => {
              const isOpen = Boolean(revealed[ch.id]);
              const SolutionDemo = ch.Demo;
              return (
                <div key={ch.id} style={{ border: "1px solid #cbd5e1", borderRadius: "10px", padding: "18px", background: "white" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                    <h3 style={{ margin: 0 }}>#{ch.id}: {ch.title}</h3>
                    <span style={{ fontSize: "12px", fontWeight: "bold", padding: "3px 10px", borderRadius: "12px", background: "#fef3c7", color: "#92400e" }}>
                      {ch.level}
                    </span>
                  </div>
                  <p style={{ margin: "10px 0 6px 0" }}>{ch.prompt}</p>
                  <p style={{ margin: "0 0 12px 0", fontSize: "13px", color: "#64748b" }}><strong>Hint:</strong> {ch.hint}</p>
                  <button
                    onClick={() => toggleReveal(ch.id)}
                    style={{ padding: "6px 14px", background: "#0f172a", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}
                  >
                    {isOpen ? "Hide Live Solution" : "Reveal Live Solution"}
                  </button>
                  {isOpen && (
                    <div style={{ marginTop: "14px", padding: "14px", background: "#f8fafc", borderRadius: "8px", border: "1px dashed #94a3b8" }}>
                      <SolutionDemo />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <div style={{ marginTop: "24px", border: "1px solid #cbd5e1", borderRadius: "12px", padding: "24px", background: "white" }}>
          {finished ? (
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <h2>React 19 Quiz Complete! Score: {score} / {REACT_QUIZ_GAME.length}</h2>
              <button onClick={restartQuiz} style={{ padding: "10px 20px", background: "#6366f1", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "bold" }}>
                Play Again
              </button>
            </div>
          ) : (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#64748b", marginBottom: "10px" }}>
                <strong>Question {qIdx + 1} of {REACT_QUIZ_GAME.length}</strong>
                <strong>Score: {score} | Streak: {streak}</strong>
              </div>
              <h3 style={{ marginTop: 0 }}>{currentQ.q}</h3>
              <div style={{ display: "grid", gap: "10px", margin: "16px 0" }}>
                {currentQ.opts.map((opt, idx) => {
                  const isCorrect = idx === currentQ.ans;
                  const isPicked = picked === idx;
                  let bg = "#f8fafc";
                  let border = "#cbd5e1";
                  if (picked !== null) {
                    if (isCorrect) { bg = "#dcfce7"; border = "#16a34a"; }
                    else if (isPicked) { bg = "#fee2e2"; border = "#dc2626"; }
                  }
                  return (
                    <button
                      key={opt}
                      onClick={() => pickOption(idx)}
                      disabled={picked !== null}
                      style={{ textAlign: "left", padding: "12px", borderRadius: "8px", border: `1px solid ${border}`, background: bg, cursor: picked === null ? "pointer" : "default", fontSize: "14px" }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {picked !== null && (
                <div style={{ background: "#f1f5f9", padding: "14px", borderRadius: "8px" }}>
                  <p style={{ margin: "0 0 10px 0" }}>
                    <strong>{picked === currentQ.ans ? "Correct!" : "Not quite!"}</strong> {currentQ.why}
                  </p>
                  <button onClick={nextQ} style={{ padding: "8px 16px", background: "#0f172a", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}>
                    {qIdx + 1 >= REACT_QUIZ_GAME.length ? "Finish Quiz" : "Next Question →"}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
