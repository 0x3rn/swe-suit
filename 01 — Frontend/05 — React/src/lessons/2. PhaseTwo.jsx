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
        Components render UI from state and props. Effects synchronize a component
        with external systems: network requests, timers, subscriptions, and the
        browser. This lesson covers effects, refs, forms, and extracting shared
        logic into custom hooks.
      </p>

      {/* =====================================================================
          SECTION 1: THE USEEFFECT HOOK
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>1. Effects with <code>useEffect</code></h2>
        <p>
          Rendering must be pure. Work that synchronizes a component with an external
          system is an effect: fetching data, starting a timer, or subscribing to a
          browser API. useEffect runs that work after the render is committed.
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
          The function returned by an effect is its cleanup. React calls it before the
          effect runs again and when the component unmounts. Cleanup cancels requests,
          clears timers, and removes subscriptions. In development, StrictMode mounts
          components twice to surface effects that do not clean up properly.
        </p>
      </section>

      {/* =====================================================================
          SECTION 2: THE USEREF HOOK
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>2. Refs with <code>useRef</code></h2>
        <p><code>useRef</code> returns a mutable object with a current property. It has two common uses:</p>
        <ol>
          <li><strong>DOM access:</strong> attach the ref to an element to read or call it after render.</li>
          <li><strong>Mutable storage:</strong> keep a value across renders without scheduling a re-render.</li>
        </ol>
        <p>A ref change does not re-render the component. Do not read or write refs during render for values the UI depends on.</p>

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
          In a controlled input, React state holds the value and an onChange handler
          updates it. The input always renders the state value, so the component
          remains the single source of truth.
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
          An uncontrolled input keeps its value in the DOM. A ref reads the value at
          submission time, or defaultValue sets the initial value. This reduces
          re-renders but gives up live validation and derived UI.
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
          Manual form state becomes repetitive once validation, error display, and
          submission are added. A form library centralizes registration, validation,
          and error state. React Hook Form is one common choice.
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
          A custom hook is a function whose name starts with use and that calls other
          hooks. It extracts stateful logic for reuse. Hooks must be called
          unconditionally at the top level of the hook or component.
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
          The component below combines state, an effect, a ref, and a controlled input
          to search users from JSONPlaceholder. The runner renders it directly.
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