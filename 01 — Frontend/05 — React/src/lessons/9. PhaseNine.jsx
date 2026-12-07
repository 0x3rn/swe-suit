import { useState } from "react";

/**
 * PHASE 9: RENDERING MODEL, PURITY, AND EFFECTS
 *
 * Scope: the render and commit phases, state snapshots and batching, immutable
 * updates, state preservation and reset with keys, the rules of hooks,
 * synthetic events, and the cases where an effect is unnecessary.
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
        Most React defects come from incorrect expectations about rendering, state, and
        effects. This lesson covers the rules that explain why React behaves as it does,
        following the react.dev Learn material.
      </p>

      {/* SECTION 1: RENDER -> COMMIT -> PAINT */}
      <section style={sectionStyle}>
        <h2>1. Render and commit</h2>
        <p>An update proceeds in three stages:</p>
        <ol>
          <li><strong>Trigger:</strong> the initial mount, or a state update scheduled by a setter.</li>
          <li><strong>Render:</strong> React calls the component and computes the next element tree. Nothing has been applied to the DOM yet.</li>
          <li><strong>Commit:</strong> React applies the minimal differences to the DOM; the browser then paints.</li>
        </ol>
        <p>
          Rendering must be pure: given the same props and state, a component returns the
          same output and does not modify values created before rendering. Effects and
          mutations belong after commit, not during render.
        </p>
      </section>

      {/* SECTION 2: STATE AS A SNAPSHOT & BATCHING */}
      <section style={sectionStyle}>
        <h2>2. State snapshots and batching</h2>
        <p>
          Calling setCount(count + 1) does not change count in the current render. The
          value of count for that render is fixed; the update schedules a new render with
          a new value. Multiple updates in one event handler are batched into a single
          re-render.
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
        <h2>3. Immutable state updates</h2>
        <p>
          React compares the previous and next state with Object.is before deciding to
          re-render. Mutating an object or array in place keeps the same reference, so
          the update is skipped. Create a new object or array at every level that
          changes and copy the rest.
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
        <h2>4. Preserving and resetting state</h2>
        <p>React associates state with a component's position in the UI tree, not with its variable name.</p>
        <ul>
          <li><strong>Same component type at the same position:</strong> state is preserved.</li>
          <li><strong>Different component type, or a different key:</strong> state is discarded and initialized again.</li>
          <li><strong>A component declared inside another component</strong> becomes a new type on every parent render, so its state is reset and focus is lost.</li>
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
        <h2>5. Rules of React and hooks</h2>
        <ol>
          <li><strong>Call hooks at the top level only:</strong> not inside conditions, loops, or nested functions. React matches hooks by call order; the documented exception is the use() API for reading resources.</li>
          <li><strong>Call hooks from React functions only:</strong> function components or custom hooks whose names start with use.</li>
          <li><strong>Keep components and hooks pure:</strong> do not mutate props, state, or values passed to hooks.</li>
          <li><strong>Render components as elements:</strong> write &lt;MyCard /&gt;, not MyCard(), so React controls its lifecycle.</li>
        </ol>
      </section>

      {/* SECTION 6: SYNTHETIC EVENTS */}
      <section style={sectionStyle}>
        <h2>6. Synthetic events</h2>
        <p>
          React normalizes native events into SyntheticEvent objects. Most events bubble
          to ancestors; scroll does not. Appending Capture to an event name listens during
          the capture phase.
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
        <h2>7. When an effect is not needed</h2>
        <p>
          useEffect synchronizes a component with an external system: timers, WebSocket
          connections, third-party DOM widgets, or browser APIs. It is not a general
          data-flow tool.
        </p>
        <ul>
          <li><strong>Derived values:</strong> compute during render instead of storing them in state and synchronizing with an effect.</li>
          <li><strong>User actions:</strong> run them in the event handler, not in an effect triggered by state.</li>
          <li><strong>Resetting state on a prop change:</strong> give the component a different key instead of calling a setter in an effect.</li>
          <li><strong>Fetching in an effect:</strong> ignore stale responses with an ignore flag or cancel the request with AbortController.</li>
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
        <h2>8. Demo: snapshots and key-based reset</h2>
        <div style={{ border: "2px solid #cbd5e1", padding: "20px", borderRadius: "10px", background: "#f8fafc" }}>
          <MentalModelPlayground />
        </div>
      </section>

      <section style={sectionStyle}>
        <h2>9. References</h2>
        <ul>
          <li>React: render and commit — https://react.dev/learn/render-and-commit</li>
          <li>React: state as a snapshot — https://react.dev/learn/state-as-a-snapshot</li>
          <li>React: preserving and resetting state — https://react.dev/learn/preserving-and-resetting-state</li>
          <li>React: rules of hooks — https://react.dev/reference/rules/rules-of-hooks</li>
          <li>React: you might not need an effect — https://react.dev/learn/you-might-not-need-an-effect</li>
        </ul>
      </section>

      <section>
        <h2>10. Review questions</h2>
        <ol>
          <li>What happens in the render phase, and what changes during commit?</li>
          <li>Why does three calls to setCount(count + 1) add one, not three?</li>
          <li>Why does mutating state in place not trigger a re-render?</li>
          <li>When is state preserved across renders, and when is it reset?</li>
          <li>Why is declaring a component inside another component a defect?</li>
          <li>Why do hooks have to run in the same order on every render?</li>
          <li>Which problems should not be solved with an effect?</li>
          <li>How is a stale fetch response prevented from overwriting a newer one?</li>
        </ol>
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
