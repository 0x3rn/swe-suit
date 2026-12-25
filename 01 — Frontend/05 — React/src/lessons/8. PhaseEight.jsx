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
        These React 19 features remove boilerplate around forms, loading states, and
        instant UI updates. You will also learn how component libraries share state
        behind the scenes, why StrictMode mounts twice in development, and what must
        live on the server for real security.
      </p>

      {/* =====================================================================
          SECTION 1: REACT 19 NEW FEATURES
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>1. React 19 features</h2>
        <p>
          Submitting forms and showing feedback while a request is in flight used to
          take three or four separate state variables. React 19 adds form actions and
          dedicated hooks that handle pending states and instant previews directly.
        </p>
        <p>
          These primitives power server actions in full-stack frameworks, but they also
          work in a plain client-side React app.
        </p>

        <h3>1.1 React Compiler</h3>
        <p>
          Memoization means caching a calculation or function so React can skip redoing
          work when nothing relevant changed. The React Compiler is an opt-in build tool
          that adds memoization automatically, reducing the need for manual{" "}
          <code>useMemo</code> and <code>useCallback</code> calls.
        </p>
        <p>
          It does not make every re-render free, though, and existing manual memoization
          can still make sense. Check that your build actually enables the compiler
          before deleting manual optimizations.
        </p>

        <h3>1.2 useActionState</h3>
        <p>
          Handling a form submit manually usually means juggling <code>isLoading</code>,{" "}
          <code>error</code>, and <code>success</code> states. <code>useActionState</code>{" "}
          wraps an action function and gives you three things back: the latest result, a
          <code>formAction</code> handler for your form, and an <code>isPending</code> flag.
        </p>
        <p>
          Each time the user submits, React calls your action with the previous state and
          a <code>FormData</code> object (a built-in collection of the form&apos;s named
          input values). Whatever your action returns becomes the new state.
        </p>
        <pre style={codeStyle}>
{`import { useActionState } from 'react';

// Simulated API call
async function updateProfile(previousState, formData) {
  const name = formData.get("name");
  if (name.length < 3) return { error: "Name must be at least 3 characters." };

  await new Promise(res => setTimeout(res, 1000));
  return { success: true, message: \`Profile updated to \${name}\` };
}

export function ModernForm() {
  const [state, formAction, isPending] = useActionState(updateProfile, null);

  return (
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
        <p>
          When the user submits &ldquo;Al&rdquo;, <code>updateProfile</code> returns{" "}
          <code>{`{ error: ... }`}</code>, which becomes <code>state</code> and renders
          the red error message. Submitting &ldquo;Alice&rdquo; sets{" "}
          <code>isPending</code> to <code>true</code> for one second, disables the button,
          and then renders the success message.
        </p>

        <h3>1.3 useOptimistic</h3>
        <p>
          Think of clicking a Like button on a slow connection: waiting a full second
          before the count changes feels sluggish. <code>useOptimistic</code> lets you
          show a temporary updated value immediately while the real request is still
          running.
        </p>
        <p>
          Once the transition finishes, React discards the temporary preview and shows
          the real state again—whether the request succeeded or failed. The server result
          is always the source of truth.
        </p>
      </section>

      {/* =====================================================================
          SECTION 2: ADVANCED PATTERNS (COMPOUND COMPONENTS)
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>2. Compound components</h2>
        <p>
          Consider HTML&apos;s <code>&lt;select&gt;</code> and <code>&lt;option&gt;</code>:
          they work together without you manually wiring state between them. Compound
          components bring that same pattern to React by pairing a parent component with
          related child components like <code>Toggle.On</code> and <code>Toggle.Button</code>.
        </p>
        <p>
          The parent stores the shared state inside a Context provider, and each child
          reads what it needs from that Context. Callers can rearrange the children freely
          without passing state props down to every piece.
        </p>

        <pre style={codeStyle}>
{`import { useState, createContext, useContext } from 'react';

// 1. Shared context for the toggle family
const ToggleContext = createContext();

// 2. Parent owns state and shares it via context
export function Toggle({ children }) {
  const [on, setOn] = useState(false);
  const toggle = () => setOn(!on);

  return (
    <ToggleContext.Provider value={{ on, toggle }}>
      <div className="toggle-wrapper">{children}</div>
    </ToggleContext.Provider>
  );
}

// 3. Child components attached to the parent
Toggle.On = function ToggleOn({ children }) {
  const { on } = useContext(ToggleContext);
  return on ? children : null;
};

Toggle.Off = function ToggleOff({ children }) {
  const { on } = useContext(ToggleContext);
  return on ? null : children;
};

Toggle.Button = function ToggleButton() {
  const { on, toggle } = useContext(ToggleContext);
  return <button onClick={toggle}>{on ? "Turn Off" : "Turn On"}</button>;
};

// Usage: parent manages state, children decide what to render
export function App() {
  return (
    <Toggle>
      <Toggle.On>The lights are on.</Toggle.On>
      <Toggle.Off>The lights are off.</Toggle.Off>
      <Toggle.Button />
    </Toggle>
  );
}`}
        </pre>
        <p>
          When <code>Toggle.Button</code> is clicked, it calls <code>toggle</code> from
          context and flips <code>on</code> in the parent. <code>Toggle.On</code> and{" "}
          <code>Toggle.Off</code> re-render automatically with no manual prop wiring.
        </p>
      </section>

      {/* =====================================================================
          SECTION 3: STRICT MODE & MOUNTING GOTCHAS
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>3. StrictMode</h2>
        <p>
          If you have noticed a <code>useEffect</code> logging twice in development,
          StrictMode is usually the reason. In development only, it mounts each component,
          unmounts it, and mounts it again to catch missing cleanup functions—like a
          timer or event listener that stays alive after a component leaves the screen.
        </p>
        <p>
          Production builds do not double-mount. Keep StrictMode enabled and add proper
          cleanup functions to your effects rather than removing the wrapper.
        </p>

        <h2>4. Authentication boundaries</h2>
        <p>
          Everything in your React bundle is downloaded to the user&apos;s browser, where
          anyone can inspect or modify it in DevTools. Because of that, real
          authentication (verifying who a user is) and authorization (checking what they
          can access) must always happen on the server.
        </p>
        <ul>
          <li>
            <strong>Secrets:</strong> never put database credentials or private API keys
            in frontend code. Call your own server endpoint and let the server talk to
            the private service.
          </li>
          <li>
            <strong>Session storage:</strong> avoid storing login tokens in{" "}
            <code>localStorage</code>, because any XSS (cross-site scripting) bug lets
            injected scripts read it. Prefer <code>HttpOnly</code>, <code>Secure</code>,{" "}
            <code>SameSite</code> cookies set by the server, paired with CSRF protection
            (checks that block other sites from forging requests with that cookie).
          </li>
          <li>
            <strong>Protected routes:</strong> redirecting logged-out users in React is
            only a UX convenience, not a security wall. The server must check permissions
            on every single API request.
          </li>
        </ul>
      </section>

      {/* =====================================================================
          MILESTONE PROJECT: OPTIMISTIC UI
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>5. Project: optimistic UI</h2>
        <p>
          This demo uses the real React 19 hooks with simulated network delays. Try
          clicking Like a few times—the count jumps right away, and roughly one in four
          requests fails so you can watch it automatically revert.
        </p>
        <p>
          Below it, the display name form pairs <code>useActionState</code> with{" "}
          <code>useFormStatus</code> so the submit button disables itself without
          receiving any props.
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
  // React 19 `useFormStatus()` reads the parent <form>'s pending state
  // without receiving any props (must live in a child rendered inside <form>).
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
  return { status: "success", message: `Saved profile name: "${name}".` };
}

function OptimisticLikeButton() {
  const [likes, setLikes] = useState(10);
  const [errorMsg, setErrorMsg] = useState("");
  const [isPending, startTransition] = useTransition();

  // React 19 `useOptimistic`:
  // Shows `likes + delta` immediately while the async transition runs,
  // and reverts back to `likes` when the action finishes or fails.
  const [optimisticLikes, addOptimisticLike] = useOptimistic(
    likes,
    (currentLikes, amount) => currentLikes + amount
  );

  // REAL React 19 `useActionState` paired with `<form action={formAction}>` + `useFormStatus`
  const [formState, formAction] = useActionState(saveProfileAction, null);

  const handleLike = () => {
    setErrorMsg("");
    startTransition(async () => {
      addOptimisticLike(1); // Immediate optimistic preview
      try {
        await new Promise((resolve, reject) => {
          setTimeout(() => {
            if (Math.random() < 0.25) reject(new Error("Simulated server failure — reverted to server state."));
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