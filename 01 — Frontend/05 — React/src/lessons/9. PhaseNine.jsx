import { useState } from "react";

/**
 * PHASE 9: REACT MENTAL MODEL, PURITY & "YOU MIGHT NOT NEED AN EFFECT"
 *
 * Official react.dev Learn Core Pillars:
 *   1. Render -> Commit -> Browser Paint
 *   2. State as a Snapshot & Automatic Batching
 *   3. Immutable State Updates (Nested Objects & Arrays)
 *   4. Preserving vs Resetting State (UI Tree Position & `key`)
 *   5. Rules of React & Rules of Hooks
 *   6. Synthetic Events (Bubbling, Stopping, Capture Phase)
 *   7. "You Might Not Need an Effect" (Derived State, Event Logic, Race Cleanup)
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

export default function PhaseNineNotes() {
  return (
    <div style={{ padding: "40px", fontFamily: "system-ui, sans-serif", lineHeight: "1.6", maxWidth: "900px", margin: "0 auto", color: "#333" }}>
      <h1 style={{ fontSize: "2.3rem", borderBottom: "3px solid #0ea5e9", display: "inline-block", color: "#0f172a" }}>
        Phase 9: React Mental Model, Purity &amp; Effects Mastery
      </h1>
      <p>
        Knowing the syntax of React is easy. Thinking <em>in React</em> is what stops bugs forever.
        This phase covers the exact mental models from <strong>react.dev/learn</strong> that explain
        WHY React behaves the way it does.
      </p>

      {/* SECTION 1: RENDER -> COMMIT -> PAINT */}
      <section style={sectionStyle}>
        <h2>1. The 3-Step Rendering Lifecycle (Restaurant Analogy)</h2>
        <p>Think of React like a kitchen serving food to a customer:</p>
        <ol>
          <li><strong>Trigger (Taking the order):</strong> Initial app load, OR you call a state setter like <code>setCount(1)</code>.</li>
          <li><strong>Render (Cooking in the kitchen):</strong> React calls your component function to calculate what the JSX should look like. <em>Nothing on the screen has changed yet!</em></li>
          <li><strong>Commit (Placing food on the table):</strong> React applies ONLY the minimal differences to the real browser DOM, and then the browser paints the pixels.</li>
        </ol>
        <p><strong>Golden Rule:</strong> Rendering must be <strong>PURE</strong> â€” given the same props and state, your component must always return the exact same JSX without changing outside variables!</p>
      </section>

      {/* SECTION 2: STATE AS A SNAPSHOT & BATCHING */}
      <section style={sectionStyle}>
        <h2>2. State as a Snapshot &amp; Automatic Batching</h2>
        <p>
          A state variable does <strong>NOT</strong> change immediately when you call <code>setCount(count + 1)</code>!
          Think of each render like taking a Polaroid photo: inside that render, <code>count</code> is frozen at its snapshot value.
          React also <strong>batches</strong> multiple state updates inside one event handler into a single re-render for speed.
        </p>
        <pre style={codeStyle}>
{`function CounterTrap() {
  const [count, setCount] = useState(0);

  function brokenAddThree() {
    // All 3 lines read the SAME snapshot (count === 0)!
    setCount(count + 1); // schedules 0 + 1 = 1
    setCount(count + 1); // schedules 0 + 1 = 1
    setCount(count + 1); // schedules 0 + 1 = 1 -> Result is 1, NOT 3!
  }

  function fixedAddThree() {
    // Updater functions (prev => prev + 1) queue on top of each other!
    setCount(prev => prev + 1); // 0 -> 1
    setCount(prev => prev + 1); // 1 -> 2
    setCount(prev => prev + 1); // 2 -> 3 -> Result is 3!
  }
}`}
        </pre>
      </section>

      {/* SECTION 3: IMMUTABLE UPDATES */}
      <section style={sectionStyle}>
        <h2>3. Updating Objects &amp; Arrays Immutably</h2>
        <p>
          React checks if state changed using <code>Object.is(oldState, newState)</code>. If you mutate an object
          or array in place (<code>user.name = "Bob"</code> or <code>items.push(x)</code>), the memory reference stays
          the same, so React thinks <strong>nothing changed</strong> and skips re-rendering!
        </p>
        <pre style={codeStyle}>
{`// Updating a NESTED object safely (copy every level you touch):
setUser(prev => ({
  ...prev,
  address: { ...prev.address, city: "Lagos" }
}));

// Updating Arrays safely (NEVER use push, pop, splice, sort, reverse directly!):
// Add:     setItems(prev => [...prev, newItem]);
// Remove:  setItems(prev => prev.filter(item => item.id !== id));
// Replace: setItems(prev => prev.map(item => item.id === id ? { ...item, done: true } : item));
// Sort:    setItems(prev => prev.toSorted((a, b) => a.price - b.price));`}
        </pre>
      </section>

      {/* SECTION 4: PRESERVING & RESETTING STATE */}
      <section style={sectionStyle}>
        <h2>4. Preserving vs. Resetting State (The UI Tree Rule)</h2>
        <p>
          React ties state to a component&apos;s <strong>position in the UI tree</strong>, NOT to the variable name.
        </p>
        <ul>
          <li><strong>Same component type at the same position</strong> â†’ React <strong>PRESERVES</strong> state!</li>
          <li><strong>Different component type OR different <code>key</code></strong> â†’ React <strong>DESTROYS &amp; RESETS</strong> state!</li>
          <li><strong>Never define a component inside another component</strong> â†’ Every render creates a brand new function reference, wiping its state and losing focus on every keystroke!</li>
        </ul>
        <pre style={codeStyle}>
{`// Switching between two chat recipients? Pass key={recipient.id}!
// When the user clicks a different friend, React resets the draft message automatically
// WITHOUT needing a single useEffect!
<ChatBox key={selectedFriend.id} friend={selectedFriend} />`}
        </pre>
      </section>

      {/* SECTION 5: RULES OF REACT & HOOKS */}
      <section style={sectionStyle}>
        <h2>5. The Official Rules of React &amp; Rules of Hooks</h2>
        <ol>
          <li><strong>Only call Hooks at the top level:</strong> Never call <code>useState</code> / <code>useEffect</code> inside <code>if</code>, loops, or nested functions (React tracks hooks by call order!). <em>(Only exception: React 19&apos;s <code>use()</code> API.)</em></li>
          <li><strong>Only call Hooks from React functions:</strong> Inside function components or custom hooks (<code>useSomething</code>).</li>
          <li><strong>Components &amp; Hooks must be pure:</strong> Don&apos;t mutate props, state, or values passed to hooks.</li>
          <li><strong>Never call a component like a plain function:</strong> Render <code>&lt;MyCard /&gt;</code>, NOT <code>MyCard()</code>.</li>
        </ol>
      </section>

      {/* SECTION 6: SYNTHETIC EVENTS */}
      <section style={sectionStyle}>
        <h2>6. React Synthetic Events (Bubbling &amp; Capture)</h2>
        <p>
          React wraps native browser events in a cross-browser <code>SyntheticEvent</code>. Almost every event
          bubbles upward (except <code>onScroll</code>).
        </p>
        <pre style={codeStyle}>
{`<div onClick={() => console.log("Parent clicked!")}>
  <button onClick={(e) => {
    e.stopPropagation(); // Stops the click from bubbling up to the parent <div>!
    console.log("Only button clicked!");
  }}>
    Click me
  </button>
</div>

{/* Need to intercept on the way DOWN (capture phase)? Add "Capture" to any event: */}
<div onClickCapture={() => console.log("Fires BEFORE child onClick!")}>...</div>`}
        </pre>
      </section>

      {/* SECTION 7: YOU MIGHT NOT NEED AN EFFECT */}
      <section style={sectionStyle}>
        <h2>7. &ldquo;You Might Not Need an Effect&rdquo; (The #1 Senior React Skill)</h2>
        <p>
          <code>useEffect</code> is an <strong>escape hatch</strong> for syncing React with an <em>external</em> system
          (timers, WebSockets, third-party DOM widgets, browser APIs). Do <strong>NOT</strong> use <code>useEffect</code> for:
        </p>
        <ul>
          <li><strong>Derived values:</strong> Don&apos;t store <code>fullName</code> in state and sync it in <code>useEffect</code>. Just write <code>const fullName = first + &quot; &quot; + last;</code> right during render!</li>
          <li><strong>User actions:</strong> Submitting a form or buying a product belongs inside an <strong>event handler</strong>, not an Effect.</li>
          <li><strong>Resetting state when a prop changes:</strong> Pass a different <code>key</code> instead of calling <code>setState</code> inside an Effect.</li>
          <li><strong>Race conditions when you DO fetch in an Effect:</strong> Always return a cleanup function using an <code>ignore</code> boolean or <code>AbortController</code> so slow old responses never overwrite fresh ones!</li>
        </ul>
        <pre style={codeStyle}>
{`// BAD: Redundant state + unnecessary Effect (causes an extra render!)
const [fullName, setFullName] = useState("");
useEffect(() => { setFullName(firstName + " " + lastName); }, [firstName, lastName]);

// GOOD: Derive it directly during render! (Zero extra renders, zero bugs!)
const fullName = firstName + " " + lastName;`}
        </pre>
      </section>

      {/* LIVE INTERACTIVE DEMO */}
      <section style={sectionStyle}>
        <h2>Interactive Demo: Snapshot Batching &amp; Key-Based State Reset</h2>
        <div style={{ border: "2px solid #cbd5e1", padding: "20px", borderRadius: "10px", background: "#f8fafc" }}>
          <MentalModelPlayground />
        </div>
      </section>
    </div>
  );
}

function DraftBox({ personName }) {
  const [draft, setDraft] = useState("");
  return (
    <div style={{ padding: "12px", background: "white", borderRadius: "6px", border: "1px solid #e2e8f0" }}>
      <p style={{ margin: "0 0 8px 0" }}><strong>Chatting with {personName}</strong></p>
      <input
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder={`Write message to ${personName}...`}
        style={{ padding: "8px", width: "100%", boxSizing: "border-box", borderRadius: "4px", border: "1px solid #cbd5e1" }}
      />
    </div>
  );
}

function MentalModelPlayground() {
  const [count, setCount] = useState(0);
  const [activeFriend, setActiveFriend] = useState("Alice");
  const [useKeyReset, setUseKeyReset] = useState(true);

  return (
    <div style={{ display: "grid", gap: "20px" }}>
      <div>
        <h4 style={{ marginTop: 0 }}>Demo A: State Snapshot vs Functional Updater</h4>
        <p style={{ margin: "4px 0 10px 0" }}>Count: <strong>{count}</strong></p>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button
            onClick={() => {
              setCount(count + 1);
              setCount(count + 1);
              setCount(count + 1);
            }}
            style={{ padding: "8px 12px", background: "#ef4444", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}
          >
            Broken +3 (Snapshot: adds +1!)
          </button>
          <button
            onClick={() => {
              setCount((c) => c + 1);
              setCount((c) => c + 1);
              setCount((c) => c + 1);
            }}
            style={{ padding: "8px 12px", background: "#16a34a", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}
          >
            Fixed +3 (Updater: adds +3!)
          </button>
          <button
            onClick={() => setCount(0)}
            style={{ padding: "8px 12px", background: "#64748b", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}
          >
            Reset
          </button>
        </div>
      </div>

      <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: "16px" }}>
        <h4 style={{ marginTop: 0 }}>Demo B: Preserving vs. Resetting State with <code>key</code></h4>
        <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "10px", flexWrap: "wrap" }}>
          <button onClick={() => setActiveFriend("Alice")} style={{ padding: "6px 12px", cursor: "pointer" }}>Alice</button>
          <button onClick={() => setActiveFriend("Bob")} style={{ padding: "6px 12px", cursor: "pointer" }}>Bob</button>
          <label style={{ fontSize: "14px" }}>
            <input
              type="checkbox"
              checked={useKeyReset}
              onChange={(e) => setUseKeyReset(e.target.checked)}
              style={{ marginRight: "6px" }}
            />
            Pass <code>key={`{activeFriend}`}</code> (uncheck to see draft leak between friends!)
          </label>
        </div>
        <DraftBox key={useKeyReset ? activeFriend : "shared"} personName={activeFriend} />
      </div>
    </div>
  );
}
