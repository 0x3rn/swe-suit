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
        Most surprising React bugs happen when our mental model does not match how
        React actually schedules updates. This lesson walks through rendering, state
        snapshots, immutable updates, keys, and when you can skip <code>useEffect</code>.
      </p>

      {/* SECTION 1: RENDER -> COMMIT -> PAINT */}
      <section style={sectionStyle}>
        <h2>1. Render and commit</h2>
        <p>
          Every screen update happens in three steps, like sketching a change on paper
          before painting it onto the wall:
        </p>
        <ol>
          <li><strong>Trigger:</strong> the component mounts for the first time, or a state setter schedules an update.</li>
          <li><strong>Render:</strong> React calls your component function to figure out what the next UI should look like. The DOM has not changed yet.</li>
          <li><strong>Commit:</strong> React applies only the needed changes to the real DOM, and then the browser paints the pixels.</li>
        </ol>
        <p>
          Rendering must stay pure: given the same props and state, a component should
          return the same JSX without changing variables created outside it. Save side
          effects (like timers or DOM edits) for event handlers or effects after commit.
        </p>
      </section>

      {/* SECTION 2: STATE AS A SNAPSHOT & BATCHING */}
      <section style={sectionStyle}>
        <h2>2. State snapshots and batching</h2>
        <p>
          Calling <code>setCount(count + 1)</code> does not mutate <code>count</code>{" "}
          inside the function that is currently running. Instead, <code>count</code> stays
          frozen like a photograph for that render, and the setter schedules the next
          render with the new value.
        </p>
        <p>
          React also uses batching: it waits until your event handler finishes, then
          runs a single re-render for all the state updates inside it.
        </p>
        <pre style={codeStyle}>
{`function CounterTrap() {
  const [count, setCount] = useState(0);

  function brokenAddThree() {
    // All 3 lines read the same snapshot (count === 0)
    setCount(count + 1); // schedules 0 + 1 = 1
    setCount(count + 1); // schedules 0 + 1 = 1
    setCount(count + 1); // schedules 0 + 1 = 1 -> result is 1, not 3
  }

  function fixedAddThree() {
    // Updater functions (prev => prev + 1) run in sequence
    setCount(prev => prev + 1); // 0 -> 1
    setCount(prev => prev + 1); // 1 -> 2
    setCount(prev => prev + 1); // 2 -> 3 -> result is 3
  }
}`}
        </pre>
        <p>
          Whenever the next state depends on the previous state multiple times in one
          handler, pass an updater function (<code>prev =&gt; prev + 1</code>) so each
          step receives the latest queued value.
        </p>
      </section>

      {/* SECTION 3: IMMUTABLE UPDATES */}
      <section style={sectionStyle}>
        <h2>3. Immutable state updates</h2>
        <p>
          Before re-rendering, React compares the old state to the new state with{" "}
          <code>Object.is</code>, which checks whether both point to the exact same object
          in memory. If you mutate an array or object in place, the reference stays the
          same and React skips the update.
        </p>
        <p>
          Instead, create a new object or array for every level you change and copy the
          unchanged fields over with the spread operator (<code>...</code>).
        </p>
        <pre style={codeStyle}>
{`// Updating a nested object (copy every level you touch)
setUser(prev => ({
  ...prev,
  address: { ...prev.address, city: "Lagos" }
}));

// Updating arrays without mutating (avoid push, pop, splice, sort, reverse)
// Add:     setItems(prev => [...prev, newItem]);
// Remove:  setItems(prev => prev.filter(item => item.id !== id));
// Replace: setItems(prev => prev.map(item => item.id === id ? { ...item, done: true } : item));
// Sort:    setItems(prev => prev.toSorted((a, b) => a.price - b.price));`}
        </pre>
        <p>
          In the nested example, both <code>user</code> and <code>user.address</code> get
          new references, so React immediately knows something changed.
        </p>
      </section>

      {/* SECTION 4: PRESERVING & RESETTING STATE */}
      <section style={sectionStyle}>
        <h2>4. Preserving and resetting state</h2>
        <p>
          React ties state to a component&apos;s position in the UI tree, not to its
          variable name. Switching what renders in the same spot changes whether state
          survives:
        </p>
        <ul>
          <li><strong>Same component type, same spot:</strong> state stays intact.</li>
          <li><strong>Different component type, or a different <code>key</code>:</strong> React throws away the old state and starts fresh.</li>
          <li><strong>Component defined inside another component:</strong> React sees a brand-new component type on every parent render, so state resets and inputs lose focus.</li>
        </ul>
        <pre style={codeStyle}>
{`// Switching chat recipients? Pass key={selectedFriend.id}
// Clicking a different friend resets the draft without a useEffect
<ChatBox key={selectedFriend.id} friend={selectedFriend} />`}
        </pre>
        <p>
          When <code>selectedFriend.id</code> changes from <code>&quot;alice&quot;</code>{" "}
          to <code>&quot;bob&quot;</code>, React treats it as a new <code>ChatBox</code>{" "}
          and clears the draft message automatically.
        </p>
      </section>

      {/* SECTION 5: RULES OF REACT & HOOKS */}
      <section style={sectionStyle}>
        <h2>5. Rules of React and hooks</h2>
        <p>These rules keep React&apos;s internal tracking predictable across renders:</p>
        <ol>
          <li><strong>Call hooks at the top level only:</strong> never inside <code>if</code> blocks, loops, or nested functions. React matches hooks by the order they are called each render. (The <code>use()</code> API is the documented exception.)</li>
          <li><strong>Call hooks from React functions only:</strong> only inside components or custom hooks whose names start with <code>use</code>.</li>
          <li><strong>Keep components and hooks pure:</strong> do not mutate props, state, or values passed into hooks.</li>
          <li><strong>Render components as JSX elements:</strong> write <code>&lt;MyCard /&gt;</code> instead of <code>MyCard()</code> so React can manage its state and lifecycle.</li>
        </ol>
      </section>

      {/* SECTION 6: SYNTHETIC EVENTS */}
      <section style={sectionStyle}>
        <h2>6. Synthetic events</h2>
        <p>
          React wraps native browser events in a <code>SyntheticEvent</code> object so
          event behavior stays consistent across browsers. Most events bubble (travel
          upward from the clicked element to its parents); <code>scroll</code> is a
          notable exception.
        </p>
        <p>
          Add <code>Capture</code> to an event prop name to listen during the capture
          phase—on the way down from parent to child before the normal handler fires.
        </p>
        <pre style={codeStyle}>
{`<div onClick={() => console.log("Parent clicked")}>
  <button onClick={(e) => {
    e.stopPropagation(); // Stops the click from bubbling up to the parent <div>
    console.log("Only button clicked");
  }}>
    Click me
  </button>
</div>

{/* Intercept on the way down (capture phase) by adding "Capture" */}
<div onClickCapture={() => console.log("Fires before child onClick")}>...</div>`}
        </pre>
      </section>

      {/* SECTION 7: YOU MIGHT NOT NEED AN EFFECT */}
      <section style={sectionStyle}>
        <h2>7. When an effect is not needed</h2>
        <p>
          <code>useEffect</code> exists to keep React in sync with an outside system—like
          a timer, WebSocket, third-party widget, or browser API. It is not meant for
          calculating values or reacting to button clicks.
        </p>
        <ul>
          <li><strong>Derived values:</strong> compute them directly during render instead of saving a copy in state and syncing it with an effect.</li>
          <li><strong>User actions:</strong> put the logic in the event handler, not in an effect watching a state flag.</li>
          <li><strong>Resetting state when a prop changes:</strong> pass a new <code>key</code> instead of calling a setter inside an effect.</li>
          <li><strong>Fetching inside an effect:</strong> use an <code>ignore</code> flag or an <code>AbortController</code> (a browser object that cancels in-flight requests) so an older, slower response cannot overwrite a newer one.</li>
        </ul>
        <pre style={codeStyle}>
{`// Avoid: extra state + effect causes a wasted second render
const [fullName, setFullName] = useState("");
useEffect(() => { setFullName(firstName + " " + lastName); }, [firstName, lastName]);

// Prefer: compute it right during render (one pass, always in sync)
const fullName = firstName + " " + lastName;`}
        </pre>
        <p>
          Computing <code>fullName</code> directly avoids an extra render with the stale
          value and removes a whole class of sync bugs.
        </p>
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
            Broken +3 (Snapshot: adds +1)
          </button>
          <button
            onClick={() => {
              setCount((c) => c + 1);
              setCount((c) => c + 1);
              setCount((c) => c + 1);
            }}
            style={{ padding: "8px 12px", background: "#16a34a", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}
          >
            Fixed +3 (Updater: adds +3)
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
            Pass <code>key={`{activeFriend}`}</code> (uncheck to see the draft carry over between friends)
          </label>
        </div>
        <DraftBox key={useKeyReset ? activeFriend : "shared"} personName={activeFriend} />
      </div>
    </div>
  );
}
