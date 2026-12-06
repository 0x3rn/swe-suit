import { useState } from "react";

/**
 * PHASE 1: REACT FUNDAMENTALS
 * 
 * Instructions: 
 * Copy and paste this file into your React project. 
 * This covers everything from Vite to State, Props, and Lists.
 * At the very bottom, there is a fully functional Milestone Project (To-Do App) 
 * built directly into this file so you can see it in action.
 */

export default function PhaseOneNotes() {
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
        Phase 1: React Fundamentals
      </h1>
      <p>
        React is a JavaScript library for building user interfaces. It allows you to build 
        reusable UI components that react to changes in data. Here is everything you need to know 
        to start writing React code.
      </p>

      {/* =====================================================================
          SECTION 1: VITE VS CREATE REACT APP & HOW REACT WORKS
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>1. Setting Up (Vite) & How React Works</h2>
        
        <h3>Forget "Create React App"</h3>
        <p>
          For years, developers used <code>npx create-react-app</code>. <strong>Do not use this anymore.</strong> 
          It is officially deprecated, slow, and outdated. Today, the industry standard for creating 
          Single Page Applications (SPAs) is <strong>Vite</strong>. Vite is a build tool that is incredibly fast.
        </p>
        <pre style={codeStyle}>
{`# Create a new React project with Vite
npm create vite@latest my-react-app -- --template react

# Move into folder and install dependencies
cd my-react-app
npm install

# Start the development server
npm run dev`}
        </pre>

        <h3>Virtual DOM vs Real DOM</h3>
        <p>
          The <strong>Real DOM</strong> (Document Object Model) is the browser's way of representing HTML. 
          Updating the Real DOM is slow and expensive. <br/>
          React solves this using the <strong>Virtual DOM</strong>. It is a lightweight copy of the Real DOM 
          kept in memory. When data changes, React updates the Virtual DOM first, compares it to the previous 
          version (a process called <em>Reconciliation</em> or "diffing"), and then only updates the exact 
          elements in the Real DOM that changed. This is why React is fast.
        </p>
      </section>

      {/* =====================================================================
          SECTION 2: JSX
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>2. JSX (JavaScript XML)</h2>
        <p>
          JSX is a syntax extension that allows you to write HTML-like markup directly inside JavaScript. 
          Under the hood, React compiles JSX into regular JavaScript functions.
        </p>

        <h3>The 4 Golden Rules of JSX:</h3>
        <ol>
          <li>
            <strong>Return a single root element:</strong> You cannot return two sibling elements. Wrap them in a <code>div</code> or a <strong>Fragment</strong> <code>&lt;&gt; ... &lt;/&gt;</code>.
          </li>
          <li>
            <strong>Close all tags:</strong> Tags like <code>&lt;img&gt;</code> or <code>&lt;input&gt;</code> MUST be self-closed in React: <code>&lt;img /&gt;</code>.
          </li>
          <li>
            <strong>camelCase most attributes:</strong> Because <code>class</code> is a reserved word in JS, use <code>className</code>. Use <code>htmlFor</code> instead of <code>for</code>. Use <code>onClick</code> instead of <code>onclick</code>.
          </li>
          <li>
            <strong>JavaScript inside JSX:</strong> To write JavaScript variables or logic inside JSX, wrap it in curly braces <code>{`{}`}</code>.
          </li>
        </ol>

        <pre style={codeStyle}>
{`export default function JsxExample() {
  const name = "John";
  const elementClass = "greeting-text";

  // 1. Returning a single root element (Fragment)
  return (
    <>
      {/* 2 & 3. camelCase attributes and JS evaluation */}
      <h1 className={elementClass}>Hello, {name}!</h1>
      
      {/* 4. Self-closing tag */}
      <img src="profile.jpg" alt="Profile" />
      
      {/* Math inside JSX */}
      <p>2 + 2 = {2 + 2}</p>
    </>
  );
}`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 3: COMPONENTS
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>3. Functional Components</h2>
        <p>
          Components are independent, reusable bits of code. Think of them as Lego blocks. 
          A React component is simply a JavaScript function that returns JSX.
          <strong> Component names MUST start with a Capital letter.</strong>
        </p>

        <pre style={codeStyle}>
{`// Header.jsx
export default function Header() {
  return <header>Welcome to my App</header>;
}

// App.jsx (Importing and using the component)
import Header from './Header';

export default function App() {
  return (
    <div>
      {/* You render components just like HTML tags */}
      <Header /> 
      <main>Page Content</main>
    </div>
  );
}`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 4: PROPS
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>4. Props (Properties)</h2>
        <p>
          Props are how we pass data from a Parent component to a Child component. 
          <strong> Props are Read-Only!</strong> A child component cannot modify the props it receives.
        </p>

        <pre style={codeStyle}>
{`// 1. The Child Component
// We destructure { name, age } directly from the props object
function UserCard({ name, age }) {
  return (
    <div className="card">
      <h2>Name: {name}</h2>
      <p>Age: {age}</p>
    </div>
  );
}

// 2. The Parent Component
export default function App() {
  return (
    <div>
      {/* Passing data as attributes */}
      <UserCard name="Alice" age={25} />
      <UserCard name="Bob" age={30} />
    </div>
  );
}`}
        </pre>
        <h3>The <code>children</code> prop</h3>
        <p>
          Sometimes you want to pass content <em>between</em> the opening and closing tags of a component. 
          React automatically passes this content in a special prop called <code>children</code>.
        </p>
        <pre style={codeStyle}>
{`function Button({ children }) {
  return <button className="custom-btn">{children}</button>;
}

// Usage:
<Button>Click Me!</Button>
<Button><span>Submit</span></Button>`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 5: STATE (useState)
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>5. State (useState Hook)</h2>
        <p>
          Props are data passed DOWN. <strong>State</strong> is data managed <strong>INSIDE</strong> the component. 
          When state changes, React automatically re-renders the component to show the new data.
        </p>
        <p>
          We use the <code>useState</code> hook. It returns an array with two items:
          <br/>1. The current state value.
          <br/>2. A function to update that state.
        </p>

        <pre style={codeStyle}>
{`import { useState } from 'react';

export default function Counter() {
  // Destructuring the array returned by useState
  // count is the variable, setCount is the updater function, 0 is the initial value
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      {/* We call setCount to update the state */}
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}`}
        </pre>

        <h3>Important Rule: Previous State</h3>
        <p>
          If your new state depends on the old state (like adding 1 to a counter), 
          always pass a callback function to the setter: <code>setCount(prev =&gt; prev + 1)</code>. 
          This ensures you are working with the absolute latest state, preventing bugs in complex apps.
        </p>
      </section>

      {/* =====================================================================
          SECTION 6: EVENTS
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>6. Handling Events</h2>
        <p>
          React events are named using camelCase (e.g., <code>onClick</code>, <code>onChange</code>, <code>onSubmit</code>). 
          You pass a function as the event handler, not a string.
        </p>

        <pre style={codeStyle}>
{`export default function FormExample() {
  const [inputValue, setInputValue] = useState("");

  // Handler function
  const handleClick = () => {
    alert("Button Clicked!");
  };

  // Handler expecting an event object (e)
  const handleChange = (e) => {
    // e.target.value gets the current text in the input
    setInputValue(e.target.value); 
  };

  return (
    <div>
      {/* Notice we pass handleClick, NOT handleClick() */}
      <button onClick={handleClick}>Click Me</button>

      {/* Passing arguments to handlers requires an arrow function */}
      <button onClick={() => alert("Custom message!")}>Say Hello</button>

      {/* Listening to input changes */}
      <input type="text" value={inputValue} onChange={handleChange} />
      <p>You typed: {inputValue}</p>
    </div>
  );
}`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 7: CONDITIONAL RENDERING
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>7. Conditional Rendering</h2>
        <p>You can render different UI based on conditions using standard JavaScript logic.</p>

        <h3>1. The Ternary Operator (? :) - For If/Else</h3>
        <pre style={codeStyle}>
{`const [isLoggedIn, setIsLoggedIn] = useState(false);

return (
  <div>
    {isLoggedIn ? <h1>Welcome Back!</h1> : <h1>Please Log In</h1>}
  </div>
);`}
        </pre>

        <h3>2. Logical AND (&&) - For If (without Else)</h3>
        <pre style={codeStyle}>
{`const [notifications, setNotifications] = useState(3);

return (
  <div>
    {/* If the left side is true, it renders the right side */}
    {notifications > 0 && <p>You have {notifications} unread messages!</p>}
  </div>
);`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 8: LISTS AND KEYS
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>8. Lists & Keys</h2>
        <p>
          To render a list of data from an array, we use the JavaScript <code>.map()</code> array method. 
          Every element generated by <code>.map()</code> inside React MUST have a unique <code>key</code> prop.
        </p>
        <p>
          <strong>Why keys?</strong> React uses keys to track which items have changed, been added, or removed. 
          Never use the array <code>index</code> as a key if the list can be reordered or items deleted, as it causes severe bugs.
        </p>

        <pre style={codeStyle}>
{`export default function UserList() {
  const users = [
    { id: "a1", name: "Alice", role: "Admin" },
    { id: "b2", name: "Bob", role: "User" },
    { id: "c3", name: "Charlie", role: "User" }
  ];

  return (
    <ul>
      {users.map((user) => (
        // The key is on the outermost element returned by map
        <li key={user.id}>
          <strong>{user.name}</strong> - {user.role}
        </li>
      ))}
    </ul>
  );
}`}
        </pre>
      </section>

      {/* =====================================================================
          MILESTONE PROJECT: TO-DO LIST
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>Milestone Project: Fully Functional To-Do App</h2>
        <p>
          Here is a complete component utilizing <strong>State, Events, Forms, Conditional Rendering, and Lists</strong>. 
          Because you are viewing this in a React component, you can actually interact with it below!
        </p>
        
        <pre style={codeStyle}>
{`// The code for the app you see below:
import { useState } from 'react';

export function TodoApp() {
  // State for the list of todos
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React Fundamentals", completed: false }
  ]);
  // State for the text input
  const [inputValue, setInputValue] = useState("");

  const addTodo = (e) => {
    e.preventDefault(); // Prevents page reload on form submit
    if (inputValue.trim() === "") return;

    const newTodo = {
      id: Date.now(), // Quick way to get a unique ID
      text: inputValue,
      completed: false
    };

    // Update state using previous state + spread operator (...)
    setTodos(prevTodos => [...prevTodos, newTodo]);
    setInputValue(""); // Clear input
  };

  const deleteTodo = (id) => {
    // Filter out the todo with the matching ID
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    // Map through todos, invert the 'completed' boolean of the matching one
    setTodos(prevTodos => prevTodos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  return (
    <div className="todo-app">
      <h3>My Tasks</h3>
      <form onSubmit={addTodo}>
        <input 
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)} 
          placeholder="Add a new task..."
        />
        <button type="submit">Add</button>
      </form>

      {/* Conditional Rendering */}
      {todos.length === 0 && <p>No tasks left! You are all caught up.</p>}

      <ul>
        {/* List & Keys */}
        {todos.map(todo => (
          <li key={todo.id} style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
            <span onClick={() => toggleTodo(todo.id)} style={{ cursor: "pointer" }}>
              {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}`}
        </pre>

        {/* ACTUAL WORKING COMPONENT RENDERED BELOW */}
        <div style={{ border: "2px solid #ccc", padding: "20px", borderRadius: "10px", backgroundColor: "#f9f9f9" }}>
          <h3 style={{ marginTop: 0 }}>Interactive Demo: Try the To-Do App</h3>
          <TodoApp />
        </div>
      </section>

    </div>
  );
}

/* 
 * This is the live TodoApp component that renders in the demo above.
 * I placed it outside the main component to keep it clean.
 */
function TodoApp() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React Fundamentals", completed: false },
    { id: 2, text: "Build a Milestone Project", completed: true }
  ]);
  const [inputValue, setInputValue] = useState("");

  const addTodo = (e) => {
    e.preventDefault();
    if (inputValue.trim() === "") return;
    const newTodo = { id: Date.now(), text: inputValue, completed: false };
    setTodos(prevTodos => [...prevTodos, newTodo]);
    setInputValue("");
  };

  const deleteTodo = (id) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(prevTodos => prevTodos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  return (
    <div>
      <form onSubmit={addTodo} style={{ marginBottom: "15px" }}>
        <input 
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)} 
          placeholder="Add a new task..."
          style={{ padding: "8px", width: "200px", marginRight: "10px" }}
        />
        <button type="submit" style={{ padding: "8px 15px", cursor: "pointer", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "4px" }}>Add Task</button>
      </form>

      {todos.length === 0 && <p style={{ color: "#666", fontStyle: "italic" }}>No tasks left! You are all caught up.</p>}

      <ul style={{ paddingLeft: "20px" }}>
        {todos.map(todo => (
          <li key={todo.id} style={{ marginBottom: "10px", display: "flex", alignItems: "center", gap: "10px" }}>
            <input 
              type="checkbox" 
              checked={todo.completed} 
              onChange={() => toggleTodo(todo.id)} 
              style={{ cursor: "pointer" }}
            />
            <span style={{ 
              textDecoration: todo.completed ? "line-through" : "none", 
              color: todo.completed ? "#575249" : "#171614",
              flexGrow: 1
            }}>
              {todo.text}
            </span>
            <button 
              onClick={() => deleteTodo(todo.id)}
              style={{ padding: "4px 8px", backgroundColor: "#dc3545", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}