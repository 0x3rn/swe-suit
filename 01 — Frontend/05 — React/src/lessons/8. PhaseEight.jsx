import { useState, useOptimistic, useActionState, useTransition } from "react";
import { useFormStatus } from "react-dom";

/**
 * PHASE 8: REACT 19 FEATURES, PATTERNS, AND AUTHENTICATION
 *
 * Scope: form actions and optimistic state in React 19, the React Compiler,
 * compound components, StrictMode behavior, authentication boundaries, and a
 * live optimistic-UI project that uses the real React 19 hooks.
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
        This lesson covers the React 19 features that change everyday component
        code, a composition pattern used by component libraries, the development
        behavior of StrictMode, and the client-side boundaries of authentication.
      </p>

      {/* =====================================================================
          SECTION 1: REACT 19 NEW FEATURES
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>1. React 19 features</h2>
        <p>
          React 19 adds form actions and hooks that model pending and optimistic
          state directly. The same primitives underpin framework server actions,
          but they also work in a client-only React application.
        </p>

        <h3>1.1 React Compiler</h3>
        <p>
          The React Compiler is an opt-in build-time transform that inserts
          memoization automatically. It reduces the need for manual useMemo and
          useCallback, but it does not make every component free to re-render, and
          existing manual memoization may still be appropriate. Confirm that the
          project's build enables it before removing manual optimizations.
        </p>

        <h3>1.2 useActionState</h3>
        <p>
          useActionState wraps an action and returns the latest result, a form action
          to pass to form action, and a pending flag. The action receives the previous
          state and the submitted FormData, so validation errors and success messages
          are returned as state instead of tracked manually.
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

        <h3>1.3 useOptimistic</h3>
        <p>
          useOptimistic derives a temporary value from the current state while an
          action is pending. The derived value is displayed immediately and reverts to
          the base state when the transition finishes, whether it succeeds or fails.
          The server result is still authoritative; the optimistic value is only a
          preview.
        </p>
      </section>

      {/* =====================================================================
          SECTION 2: ADVANCED PATTERNS (COMPOUND COMPONENTS)
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>2. Compound components</h2>
        <p>
          A compound component exposes a parent and child components that share
          implicit state, as in Select.Option. The parent owns the state in a context
          provider and the children read it. The API expresses relationships that
          props alone would make verbose.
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
        <h2>3. StrictMode</h2>
        <p>
          In development, StrictMode mounts each component, unmounts it, and mounts
          it again to expose effects that do not clean up correctly. It does not
          double-mount in production. Keep StrictMode enabled and write cleanup
          functions rather than removing the wrapper.
        </p>

        <h2>4. Authentication boundaries</h2>
        <p>
          All client-side code is delivered to the browser and is readable by the
          user. Authentication and authorization therefore belong on the server.
        </p>
        <ul>
          <li><strong>Secrets:</strong> never ship database credentials or private API keys in client code; call a server endpoint instead.</li>
          <li><strong>Session storage:</strong> do not store tokens in localStorage, which any XSS payload can read. Prefer HttpOnly, Secure, SameSite cookies set by the server; cookie-based auth then requires CSRF protection.</li>
          <li><strong>Protected routes:</strong> a client-side guard redirects unauthenticated users, but it is a usability feature, not a security boundary. The server must authorize every request for the resource.</li>
        </ul>
      </section>

      {/* =====================================================================
          MILESTONE PROJECT: OPTIMISTIC UI
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>5. Project: optimistic UI</h2>
        <p>
          The project uses the real React 19 hooks. A simulated server request backs
          the optimistic like, and a form demonstrates useActionState with
          useFormStatus. When the simulated request fails, the optimistic value is
          discarded and the error is shown.
        </p>
        
        <div style={{ border: "2px solid #ccc", padding: "20px", borderRadius: "10px", backgroundColor: "#f9f9f9" }}>
          <OptimisticLikeButton />
        </div>
      </section>

      <section style={sectionStyle}>
        <h2>6. References</h2>
        <ul>
          <li>React: useActionState — https://react.dev/reference/react/useActionState</li>
          <li>React: useOptimistic — https://react.dev/reference/react/useOptimistic</li>
          <li>React: useFormStatus — https://react.dev/reference/react-dom/hooks/useFormStatus</li>
          <li>React: StrictMode — https://react.dev/reference/react/StrictMode</li>
          <li>React Compiler — https://react.dev/learn/react-compiler</li>
          <li>OWASP: cross-site scripting — https://owasp.org/www-community/attacks/xss/</li>
        </ul>
      </section>

      <section>
        <h2>7. Review questions</h2>
        <ol>
          <li>What does useActionState return, and what does the action receive?</li>
          <li>When does an optimistic value revert, and what is authoritative?</li>
          <li>What does the React Compiler remove the need for, and what does it not change?</li>
          <li>What state does a compound component share, and how?</li>
          <li>Why does StrictMode mount a component twice, and what should be fixed instead of removing it?</li>
          <li>Why is a client-side route guard not a security boundary?</li>
          <li>Why are HttpOnly cookies preferred over localStorage for sessions, and what protection do they require?</li>
        </ol>
      </section>
    </div>
  );
}

/* ============================================================================
   LIVE PROJECT COMPONENT
   Uses the native React 19 hooks: useOptimistic, useActionState, useFormStatus,
   and useTransition. Only the network calls are simulated.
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
            if (Math.random() < 0.25) reject(new Error("Simulated server failure — reverted automatically!"));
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
          <span>{optimisticLikes > likes ? "Liked" : "Like"}</span>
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