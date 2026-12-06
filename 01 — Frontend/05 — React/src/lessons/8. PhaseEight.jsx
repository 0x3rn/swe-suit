import { useState, useOptimistic, useActionState, useTransition } from "react";
import { useFormStatus } from "react-dom";

/**
 * PHASE 8: THE MISSING 5% (REACT 19, PATTERNS & GOTCHAS)
 * 
 * Instructions: 
 * Copy and paste this file into your React project. 
 * This covers React 19 exclusive features, Strict Mode, Compound Components, 
 * and Authentication fundamentals.
 */

export default function PhaseEightNotes() {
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
    marginBottom: "50px",
    paddingBottom: "20px",
    borderBottom: "1px solid #ddd"
  };

  return (
    <div style={{ padding: "40px", fontFamily: "system-ui, sans-serif", lineHeight: "1.6", maxWidth: "900px", margin: "0 auto", color: "#333" }}>
      <h1 style={{ fontSize: "2.5rem", borderBottom: "3px solid #8b5cf6", display: "inline-block", color: "#20232a" }}>
        Phase 8: The Missing 5% (Mastery)
      </h1>
      <p>
        To guarantee you know <strong>every single thing</strong> needed to master React, we need to look at 
        how React recently evolved (React 19), how to architect large UI libraries (Patterns), 
        and how to handle Authentication.
      </p>

      {/* =====================================================================
          SECTION 1: REACT 19 NEW FEATURES
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>1. Vanilla React 19 Features</h2>
        <p>
          In Phase 6, we looked at Next.js Server Actions. But in React 19, Form Actions and 
          new hooks became part of <strong>Vanilla React</strong> too!
        </p>

        <h3>The React Compiler (No more useMemo)</h3>
        <p>
          In Phase 3, you learned <code>useMemo</code> and <code>useCallback</code>. In modern React, 
          you rarely write these manually anymore. The <strong>React Compiler</strong> analyzes your code 
          at build time and automatically caches values and functions for you.
        </p>

        <h3>The <code>useActionState</code> Hook</h3>
        <p>
          Managing form loading states, errors, and submissions manually with <code>useState</code> is now legacy. 
          React 19 introduced native Actions.
        </p>
        <pre style={codeStyle}>
{`import { useActionState } from 'react';

// A fake API function
async function updateProfile(previousState, formData) {
  const name = formData.get("name");
  if (name.length < 3) return { error: "Name too short!" };
  
  await new Promise(res => setTimeout(res, 1000)); // Simulate API
  return { success: true, message: \`Profile updated to \${name}\` };
}

export function ModernForm() {
  // useActionState manages the data, the action to call, and the pending state
  const [state, formAction, isPending] = useActionState(updateProfile, null);

  return (
    // We pass formAction directly to the form's action prop!
    <form action={formAction}>
      <input name="name" disabled={isPending} />
      <button type="submit" disabled={isPending}>
        {isPending ? "Saving..." : "Save"}
      </button>
      
      {state?.error && <p style={{color:'red'}}>{state.error}</p>}
      {state?.success && <p style={{color:'green'}}>{state.message}</p>}
    </form>
  );
}`}
        </pre>

        <h3>The <code>useOptimistic</code> Hook</h3>
        <p>
          Have you ever liked a post on Twitter, and the heart turns red <em>instantly</em> before the server even responds? 
          That is "Optimistic UI". React now has a built-in hook for this.
        </p>
      </section>

      {/* =====================================================================
          SECTION 2: ADVANCED PATTERNS (COMPOUND COMPONENTS)
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>2. Advanced Architecture: Compound Components</h2>
        <p>
          When you use libraries like <strong>shadcn/ui</strong> or <strong>Radix</strong>, you will see components written like this:
          <code>&lt;Select.Option&gt;</code>. This is the Compound Component pattern. It allows multiple components to implicitly share state.
        </p>

        <pre style={codeStyle}>
{`import { useState, createContext, useContext } from 'react';

// 1. Create a Context for the compound components
const ToggleContext = createContext();

// 2. The Parent Component
export function Toggle({ children }) {
  const [on, setOn] = useState(false);
  const toggle = () => setOn(!on);

  return (
    <ToggleContext.Provider value={{ on, toggle }}>
      <div className="toggle-wrapper">{children}</div>
    </ToggleContext.Provider>
  );
}

// 3. Child Component 1 (Attached to the Parent object)
Toggle.On = function ToggleOn({ children }) {
  const { on } = useContext(ToggleContext);
  return on ? children : null;
};

// 4. Child Component 2
Toggle.Off = function ToggleOff({ children }) {
  const { on } = useContext(ToggleContext);
  return on ? null : children;
};

// 5. Child Component 3
Toggle.Button = function ToggleButton() {
  const { on, toggle } = useContext(ToggleContext);
  return <button onClick={toggle}>{on ? "Turn Off" : "Turn On"}</button>;
};

// --- USAGE ---
// Look how clean this is! The parent manages the state, the children just render.
export function App() {
  return (
    <Toggle>
      <Toggle.On>The lights are ON!</Toggle.On>
      <Toggle.Off>The lights are OFF!</Toggle.Off>
      <Toggle.Button />
    </Toggle>
  );
}`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 3: STRICT MODE & MOUNTING GOTCHAS
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>3. The "Gotchas": Strict Mode & Authentication</h2>
        
        <h3>Why does my <code>useEffect</code> run twice?</h3>
        <p>
          In your <code>main.jsx</code> file, your app is wrapped in <code>&lt;React.StrictMode&gt;</code>. 
          In development mode only, React intentionally mounts your component, unmounts it, and remounts it immediately. 
          It does this to test if your <code>useEffect</code> cleanup functions are written correctly. 
          <strong>Do not remove StrictMode.</strong> Just ensure you write cleanup functions!
        </p>

        <h3>Authentication Essentials</h3>
        <p>React is on the frontend, meaning <strong>any code you write can be read by the user.</strong></p>
        <ul>
          <li><strong>Never store secrets:</strong> Never put API keys for databases in your React code. (Use a backend or Next.js Server Actions).</li>
          <li><strong>Tokens:</strong> If using JWTs (JSON Web Tokens) for login, do not store them in <code>localStorage</code> (vulnerable to XSS attacks). The modern standard is storing them in <strong>HttpOnly Cookies</strong> via your backend.</li>
          <li><strong>Protected Routes:</strong> Use a layout component in React Router to check if a user is logged in. If not, redirect them to <code>/login</code> using the <code>&lt;Navigate /&gt;</code> component.</li>
        </ul>
      </section>

      {/* =====================================================================
          MILESTONE PROJECT: OPTIMISTIC UI
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>Final Milestone: Optimistic UI Demo</h2>
        <p>
          Here is a simulation of the React 19 <code>useOptimistic</code> hook. 
          When you click "Like", the UI updates immediately. The server takes 2 seconds to process it. 
          If the server fails (which we randomly simulate), the UI snaps back to its original state automatically!
        </p>
        
        <div style={{ border: "2px solid #ccc", padding: "20px", borderRadius: "10px", backgroundColor: "#f9f9f9" }}>
          <OptimisticLikeButton />
        </div>
      </section>
    </div>
  );
}

/* ============================================================================
   LIVE INTERACTIVE COMPONENT CODE (REAL REACT 19.2 HOOKS!)
   Uses actual native `useOptimistic`, `useActionState`, `useFormStatus`, and
   `useTransition` â€” NOT a simulation!
   ============================================================================ */

function StatusSubmitButton({ idleLabel, pendingLabel }) {
  // REAL React 19 `useFormStatus()` reads the parent <form>'s pending state
  // WITHOUT receiving any props! (Must live in a child rendered inside <form>.)
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        padding: "8px 16px",
        background: pending ? "#94a3b8" : "#6366f1",
        color: "white",
        border: "none",
        borderRadius: "6px",
        cursor: pending ? "not-allowed" : "pointer",
        fontWeight: "bold"
      }}
    >
      {pending ? pendingLabel : idleLabel}
    </button>
  );
}

async function saveProfileAction(_prevState, formData) {
  const name = String(formData.get("displayName") ?? "").trim();
  await new Promise((res) => setTimeout(res, 600));
  if (name.length < 3) {
    return { status: "error", message: "Display name must be at least 3 characters." };
  }
  return { status: "success", message: `Saved profile name: "${name}"!` };
}

function OptimisticLikeButton() {
  const [likes, setLikes] = useState(10);
  const [errorMsg, setErrorMsg] = useState("");
  const [isPending, startTransition] = useTransition();

  // REAL React 19 `useOptimistic`:
  // Shows `likes + delta` immediately while the async transition runs,
  // and AUTOMATICALLY reverts back to `likes` if the action fails or finishes!
  const [optimisticLikes, addOptimisticLike] = useOptimistic(
    likes,
    (currentLikes, amount) => currentLikes + amount
  );

  // REAL React 19 `useActionState` paired with `<form action={formAction}>` + `useFormStatus`
  const [formState, formAction] = useActionState(saveProfileAction, null);

  const handleLike = () => {
    setErrorMsg("");
    startTransition(async () => {
      addOptimisticLike(1); // Instant optimistic bump!
      try {
        await new Promise((resolve, reject) => {
          setTimeout(() => {
            if (Math.random() < 0.25) reject(new Error("Simulated server failure â€” reverted automatically!"));
            else resolve();
          }, 900);
        });
        setLikes((prev) => prev + 1);
      } catch (err) {
        setErrorMsg(err.message);
      }
    });
  };

  return (
    <div style={{ fontFamily: "sans-serif", display: "grid", gap: "24px" }}>
      <div style={{ textAlign: "center", padding: "12px" }}>
        <h4 style={{ marginTop: 0 }}>1. Real React 19 <code>useOptimistic</code> + <code>useTransition</code></h4>
        <button
          onClick={handleLike}
          disabled={isPending}
          style={{
            padding: "12px 26px",
            fontSize: "18px",
            cursor: isPending ? "not-allowed" : "pointer",
            background: optimisticLikes > likes ? "#ffe4e6" : "#f1f5f9",
            border: "2px solid #e2e8f0",
            borderRadius: "50px",
            display: "inline-flex",
            alignItems: "center",
            gap: "10px"
          }}
        >
          <span>{optimisticLikes > likes ? "â¤ï¸" : "ðŸ¤"}</span>
          <span style={{ fontWeight: "bold", color: "#334155" }}>{optimisticLikes} Likes</span>
        </button>
        <div style={{ minHeight: "28px", marginTop: "10px" }}>
          {isPending && <p style={{ color: "#64748b", fontSize: "14px", margin: 0 }}>Syncing with server...</p>}
          {errorMsg && <p style={{ color: "#dc2626", fontWeight: "bold", fontSize: "14px", margin: 0 }}>{errorMsg}</p>}
        </div>
      </div>

      <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: "16px" }}>
        <h4 style={{ marginTop: 0 }}>2. Real React 19 <code>useActionState</code> + <code>useFormStatus</code></h4>
        <form action={formAction} style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
          <input
            name="displayName"
            placeholder="Enter display name (min 3 chars)"
            style={{ padding: "8px 12px", borderRadius: "6px", border: "1px solid #cbd5e1", flex: "1 1 220px" }}
          />
          <StatusSubmitButton idleLabel="Save Name" pendingLabel="Saving..." />
        </form>
        {formState?.status === "error" && <p style={{ color: "#dc2626", marginTop: "8px" }}>{formState.message}</p>}
        {formState?.status === "success" && <p style={{ color: "#15803d", marginTop: "8px" }}>{formState.message}</p>}
      </div>
    </div>
  );
}