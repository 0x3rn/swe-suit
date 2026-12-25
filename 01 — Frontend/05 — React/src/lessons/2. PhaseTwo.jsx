import { useState, useEffect, useRef } from "react";

/**
 * PHASE 2: EFFECTS, REFS, FORMS, AND CUSTOM HOOKS
 *
 * Scope: useEffect and its dependency array, cleanup, useRef for DOM access and
 * mutable values, controlled and uncontrolled forms, a form library, custom
 * hooks, and a live user-search project. The project component is rendered live
 * by the lesson runner.
 */

export default function PhaseTwoNotes() {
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
      <h1 style={{ fontSize: "2.5rem", borderBottom: "3px solid #61dafb", display: "inline-block", color: "#20232a" }}>
        Phase 2: Intermediate React (Hooks & Forms)
      </h1>
      <p>
        Most React work is pure rendering from state and props, but real apps also
        need to talk to the outside world—fetching APIs, running timers, or focusing
        inputs. This lesson covers <code>useEffect</code>, <code>useRef</code>, forms,
        and custom hooks for reusing stateful logic.
      </p>

      {/* =====================================================================
          SECTION 1: THE USEEFFECT HOOK
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>1. Effects with <code>useEffect</code></h2>
        <p>
          Rendering should stay pure (same inputs, same JSX output). When you need to
          connect your component to something outside React—like fetching data,
          starting a timer, or listening to a browser event—wrap that code in{" "}
          <code>useEffect</code> so it runs after React paints the screen.
        </p>

        <h3>1.1 The dependency array</h3>
        <p><code>useEffect</code> takes a setup function and an optional dependency array.</p>
        <ul>
          <li><strong>No array:</strong> the effect runs after every render.</li>
          <li><strong>Empty array <code>[]</code>:</strong> the effect runs after the initial render only.</li>
          <li><strong>Values <code>[userId]</code>:</strong> the effect runs after the initial render and whenever a listed value changes (compared with Object.is).</li>
        </ul>

        <pre style={codeStyle}>
{`import { useState, useEffect } from 'react';

export default function DataFetcher() {
  const [data, setData] = useState(null);
  const [userId, setUserId] = useState(1);

  useEffect(() => {
    // 1. This code runs on mount, AND whenever 'userId' changes.
    const fetchData = async () => {
      const response = await fetch(\`https://api.example.com/users/\${userId}\`);
      const result = await response.json();
      setData(result);
    };

    fetchData();

    // 2. The Cleanup Function (Optional but important)
    // This runs right before the component unmounts OR before the effect runs again.
    // Useful for clearing timers or cancelling API requests.
    return () => {
      console.log("Cleaning up previous effect!");
    };
  }, [userId]); // <--- Dependency Array

  return <div>{/* Render your data here */}</div>;
}`}
        </pre>
        <p>
          If you return a function from <code>useEffect</code>, React treats it as a
          <strong>cleanup function</strong>. It runs right before the effect re-runs
          and when the component leaves the screen—giving you a chance to cancel
          requests, clear timers, or unsubscribe.
        </p>
        <p>
          In development, React's <code>StrictMode</code> intentionally mounts
          components twice so you notice right away if an effect forgot its cleanup.
        </p>
      </section>

      {/* =====================================================================
          SECTION 2: THE USEREF HOOK
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>2. Refs with <code>useRef</code></h2>
        <p>
          <code>useRef</code> gives you a persistent box (<code>&#123; current: value &#125;</code>)
          that survives across re-renders. Unlike state, changing{" "}
          <code>ref.current</code> does <strong>not</strong> trigger a re-render. It
          has two everyday jobs:
        </p>
        <ol>
          <li><strong>Grabbing a DOM node:</strong> focus an input, measure an element, or scroll to a section.</li>
          <li><strong>Storing behind-the-scenes values:</strong> hold a timer ID or render count that the UI does not need to repaint for.</li>
        </ol>
        <p>Avoid reading or writing <code>ref.current</code> during render for anything visible on screen—use state for that instead.</p>

        <pre style={codeStyle}>
{`import { useRef, useEffect } from 'react';

export default function RefExample() {
  // 1. Accessing a DOM element
  const inputRef = useRef(null);
  
  // 2. Mutable storage (doesn't trigger re-render)
  const renderCount = useRef(0);

  useEffect(() => {
    // Automatically focus the input when the component loads
    inputRef.current.focus();
    
    // Increment the render count behind the scenes
    renderCount.current = renderCount.current + 1;
  });

  return (
    <div>
      {/* We attach the ref to the HTML element */}
      <input ref={inputRef} type="text" placeholder="I auto-focus!" />
      <button onClick={() => alert(inputRef.current.value)}>Read Input</button>
    </div>
  );
}`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 3: CONTROLLED VS UNCONTROLLED FORMS
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>3. Forms</h2>

        <h3>3.1 Controlled inputs</h3>
        <p>
          With a <strong>controlled input</strong>, React state owns the input's text.
          Every keystroke fires <code>onChange</code>, updates state, and passes the
          new value right back into <code>value</code>. Because React always knows the
          exact text, live validation and resetting the field are straightforward.
        </p>
        <pre style={codeStyle}>
{`export function ControlledForm() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Data:", email);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="email" 
        value={email} 
        onChange={(e) => setEmail(e.target.value)} 
      />
      <button type="submit">Submit</button>
    </form>
  );
}`}
        </pre>

        <h3>3.2 Uncontrolled inputs</h3>
        <p>
          With an <strong>uncontrolled input</strong>, the browser DOM keeps the text
          itself. You attach a ref and read <code>emailRef.current.value</code> only
          when the form is submitted (or pass <code>defaultValue</code> for an initial
          value). That skips per-keystroke re-renders, though live validation takes
          more manual work.
        </p>
        <pre style={codeStyle}>
{`export function UncontrolledForm() {
  const emailRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Data:", emailRef.current.value);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="email" ref={emailRef} />
      <button type="submit">Submit</button>
    </form>
  );
}`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 4: REACT HOOK FORM (INDUSTRY STANDARD)
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>4. Form libraries</h2>
        <p>
          For a two-field login form, plain state is plenty. Once a form grows to
          dozens of fields with validation rules and inline error messages, a library
          like <strong>React Hook Form</strong> saves repetitive wiring by managing
          registration, validation, and errors for you.
        </p>
        <p><em>The example requires <code>npm install react-hook-form</code>.</em></p>

        <pre style={codeStyle}>
{`import { useForm } from "react-hook-form";

export default function ProfessionalForm() {
  // register: connects inputs to the library
  // handleSubmit: wraps your submit function
  // formState: gives you access to validation errors
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log("Form is valid! Sending to API:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Name Input with validation rules */}
      <input 
        {...register("username", { 
          required: "Username is required", 
          minLength: { value: 3, message: "Must be at least 3 characters" }
        })} 
        placeholder="Username" 
      />
      {/* Displaying errors */}
      {errors.username && <p style={{color: "red"}}>{errors.username.message}</p>}

      {/* Email Input */}
      <input 
        {...register("email", { required: "Email is required" })} 
        type="email" 
        placeholder="Email" 
      />
      {errors.email && <p style={{color: "red"}}>{errors.email.message}</p>}

      <button type="submit">Register</button>
    </form>
  );
}`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 5: CUSTOM HOOKS
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>5. Custom hooks</h2>
        <p>
          If two components need the same stateful logic—such as fetching JSON with
          loading and error states—extract it into a <strong>custom hook</strong>. A
          custom hook is simply a function whose name starts with <code>use</code> and
          that calls built-in hooks like <code>useState</code> or{" "}
          <code>useEffect</code>. Call hooks at the top level only (never inside
          conditions or loops).
        </p>
        
        <pre style={codeStyle}>
{`// 1. Defining the Custom Hook (useFetch.js)
import { useState, useEffect } from 'react';

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Network response was not ok");
        const json = await response.json();
        setData(json);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [url]);

  // Return the state so components can use it
  return { data, loading, error };
}

// 2. Using the Custom Hook in a Component
import { useFetch } from './useFetch';

export default function App() {
  const { data, loading, error } = useFetch('https://api.example.com/data');

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return <div>{JSON.stringify(data)}</div>;
}`}
        </pre>
      </section>

      {/* =====================================================================
          MILESTONE PROJECT: LIVE DATA FETCHER
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>6. Project: user search</h2>
        <p>
          This live demo combines state, <code>useEffect</code> (with an{" "}
          <code>AbortController</code> cleanup in the live widget), a ref to auto-focus
          the input, and a controlled search field.
        </p>
        
        <pre style={codeStyle}>
{`// Code for the app below:
import { useState, useEffect, useRef } from "react";

export function UserFetcher() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  
  // useRef to focus the input on initial load
  const searchInputRef = useRef(null);

  // useEffect to fetch data on mount
  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        setUsers(data);
      } catch (error) {
        console.error("Failed to fetch users", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
    
    // Auto-focus the input box when the component mounts
    searchInputRef.current?.focus();
  },[]); // Empty array = runs once on mount

  // Filter users based on search term
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="user-fetcher">
      <input 
        ref={searchInputRef}
        type="text" 
        placeholder="Search users by name..." 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      
      {loading ? (
        <p>Loading users...</p>
      ) : (
        <ul>
          {filteredUsers.map(user => (
            <li key={user.id}>
              <strong>{user.name}</strong> - {user.email}
            </li>
          ))}
        </ul>
      )}
      {filteredUsers.length === 0 && !loading && <p>No users found.</p>}
    </div>
  );
}`}
        </pre>

        {/* ACTUAL WORKING COMPONENT RENDERED BELOW */}
        <div style={{ border: "2px solid #ccc", padding: "20px", borderRadius: "10px", backgroundColor: "#f9f9f9" }}>
          <h3 style={{ marginTop: 0 }}>User search demo</h3>
          <UserFetcher />
        </div>
      </section>

      <section style={sectionStyle}>
        <h2>7. References</h2>
        <ul>
          <li>React: synchronizing with effects — https://react.dev/learn/synchronizing-with-effects</li>
          <li>React: useEffect reference — https://react.dev/reference/react/useEffect</li>
          <li>React: useRef reference — https://react.dev/reference/react/useRef</li>
          <li>React: forms — https://react.dev/reference/react-dom/components/form</li>
          <li>React Hook Form — https://react-hook-form.com/</li>
        </ul>
      </section>

      <section>
        <h2>8. Review questions</h2>
        <ol>
          <li>When does an effect with no dependency array run, and when does an effect with an empty array run?</li>
          <li>When does React call an effect's cleanup function?</li>
          <li>Why does StrictMode run effects twice in development?</li>
          <li>What are the two common uses of useRef, and why does a ref update not re-render?</li>
          <li>What is the difference between a controlled and an uncontrolled input?</li>
          <li>When is a form library justified over manual state?</li>
          <li>What rules must a custom hook follow?</li>
        </ol>
      </section>

    </div>
  );
}

/* 
 * This is the live UserFetcher component that renders in the demo above.
 */
function UserFetcher() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const searchInputRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchUsers = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users", {
          signal: controller.signal
        });
        if (!res.ok) throw new Error(`HTTP Error ${res.status}`);
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Could not reach JSONPlaceholder (offline or blocked). Showing fallback users.");
          setUsers([
            { id: 1, name: "Leanne Graham", email: "leanne@example.com" },
            { id: 2, name: "Ervin Howell", email: "ervin@example.com" },
            { id: 3, name: "Clementine Bauch", email: "clementine@example.com" }
          ]);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
    searchInputRef.current?.focus();

    // Cleanup: cancel the in-flight request if the user leaves before it finishes!
    return () => controller.abort();
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <input
        ref={searchInputRef}
        type="text"
        placeholder="Search users by name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: "8px", width: "260px", marginBottom: "12px", borderRadius: "4px", border: "1px solid #ccc" }}
      />
      {error && <p style={{ color: "#b45309", fontSize: "13px" }}>{error}</p>}
      {loading ? (
        <p>Loading users...</p>
      ) : (
        <ul style={{ paddingLeft: "20px" }}>
          {filteredUsers.map((user) => (
            <li key={user.id} style={{ marginBottom: "6px" }}>
              <strong>{user.name}</strong> — {user.email}
            </li>
          ))}
        </ul>
      )}
      {filteredUsers.length === 0 && !loading && <p>No users found.</p>}
    </div>
  );
}