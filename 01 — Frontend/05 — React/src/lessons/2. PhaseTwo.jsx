import { useState, useEffect, useRef } from "react";

/**
 * PHASE 2: INTERMEDIATE REACT (HOOKS & FORMS)
 * 
 * Instructions: 
 * Copy and paste this file into your React project. 
 * This covers useEffect, useRef, Controlled vs Uncontrolled Forms, 
 * React Hook Form, and Custom Hooks.
 * At the bottom, there is a live interactive Milestone Project (User Fetcher).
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
        Now that you can build UI and manage basic state, you need to learn how your 
        components interact with the outside world (APIs, the browser, timers) and handle complex user inputs.
      </p>

      {/* =====================================================================
          SECTION 1: THE USEEFFECT HOOK
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>1. Side Effects & The <code>useEffect</code> Hook</h2>
        <p>
          A React component's main job is to render UI. Anything else it doesâ€”like fetching data from an API, 
          starting a timer, or manually changing the DOMâ€”is called a <strong>"Side Effect"</strong>. 
          We handle these using <code>useEffect</code>.
        </p>

        <h3>The Dependency Array</h3>
        <p><code>useEffect</code> takes two arguments: a function, and an array of dependencies.</p>
        <ul>
          <li><strong>No Array:</strong> Runs after EVERY render (rarely used, causes infinite loops).</li>
          <li><strong>Empty Array <code>[]</code>:</strong> Runs exactly ONCE when the component mounts (loads).</li>
          <li><strong>Array with values <code>[state1, state2]</code>:</strong> Runs on mount, AND whenever state1 or state2 changes.</li>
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
      </section>

      {/* =====================================================================
          SECTION 2: THE USEREF HOOK
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>2. Accessing the DOM & Preserving Values: <code>useRef</code></h2>
        <p>
          <code>useRef</code> has two main superpowers:
        </p>
        <ol>
          <li><strong>Accessing DOM Elements:</strong> Like <code>document.getElementById()</code> but the "React Way".</li>
          <li><strong>Mutable Storage:</strong> Storing a value that persists across renders <strong>WITHOUT</strong> triggering a re-render when it changes.</li>
        </ol>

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
        <h2>3. Handling Forms</h2>
        
        <h3>Controlled Inputs (The standard React way)</h3>
        <p>
          The form data is handled by the React component's <code>useState</code>. 
          React is the "single source of truth".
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

        <h3>Uncontrolled Inputs (The useRef way)</h3>
        <p>
          The form data is handled by the DOM itself. We use <code>useRef</code> to pull the value 
          only when we hit submit. Better for performance on massive forms.
        </p>
        <pre style={codeStyle}>
{`export function UncontrolledForm() {
  const emailRef = useRef();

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
        <h2>4. Advanced Forms: React Hook Form</h2>
        <p>
          Writing forms manually using <code>useState</code> gets incredibly tedious once you add validation 
          (e.g., checking if an email is valid, passwords match, etc.). 
          The industry standard library for this is <strong>React Hook Form</strong>.
        </p>
        <p><em>Note: You must run <code>npm install react-hook-form</code> to use this in your app.</em></p>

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
        <h2>5. Custom Hooks</h2>
        <p>
          A Custom Hook is just a regular JavaScript function whose name starts with "<code>use</code>". 
          They allow you to extract component logic into reusable functions.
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
        <h2>Milestone Project: Live API Data Fetcher</h2>
        <p>
          This component combines <code>useState</code>, <code>useEffect</code>, <code>useRef</code>, and Forms 
          to search for users from a real, public API (JSONPlaceholder). Try it below!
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
          <h3 style={{ marginTop: 0 }}>Interactive Demo: Try the User Fetcher</h3>
          <UserFetcher />
        </div>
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
              <strong>{user.name}</strong> â€” {user.email}
            </li>
          ))}
        </ul>
      )}
      {filteredUsers.length === 0 && !loading && <p>No users found.</p>}
    </div>
  );
}