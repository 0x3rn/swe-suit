import { useState } from "react";

/**
 * PHASE 1: REACT FUNDAMENTALS
 *
 * Scope: project setup with Vite, the rendering model, JSX, components, props,
 * state, events, conditional rendering, lists, and a task-list project. The
 * project component at the end of the file is rendered live by the lesson runner.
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
        React lets you build interfaces out of small, reusable JavaScript functions
        called components. In this lesson you will set up a project and learn the core
        building blocks: JSX, components, props, state, events, conditional rendering,
        and lists.
      </p>

      {/* =====================================================================
          SECTION 1: VITE VS CREATE REACT APP & HOW REACT WORKS
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>1. Setting up a project and the rendering model</h2>

        <h3>1.1 Creating a project with Vite</h3>
        <p>
          Skip Create React App—it is no longer maintained. <strong>Vite</strong> is the
          standard tool for starting a React single-page app: it runs a fast local dev
          server while you code and bundles optimized files for production.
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

        <h3>1.2 Rendering and reconciliation</h3>
        <p>
          When your app's data changes, you do not manually hunt down DOM nodes to
          edit. Instead, React runs your components to produce a lightweight blueprint
          of what the UI should look like, compares it with the previous blueprint
          (called <strong>reconciliation</strong>), and updates only the real DOM nodes
          that actually changed.
        </p>
      </section>

      {/* =====================================================================
          SECTION 2: JSX
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>2. JSX</h2>
        <p>
          JSX lets you write HTML-like markup right inside JavaScript functions. Behind
          the scenes, your build tool compiles JSX into plain JavaScript calls that
          create React elements.
        </p>

        <h3>2.1 JSX syntax rules</h3>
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
        <h2>3. Components</h2>
        <p>
          A component is just a JavaScript function that returns JSX—like a custom HTML
          tag you invent yourself. Always start component names with a capital letter
          (<code>Header</code>, not <code>header</code>) so React knows it is your
          component instead of a built-in HTML tag.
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
        <h2>4. Props</h2>
        <p>
          Props (short for "properties") are how a parent component passes data down to
          a child, just like arguments passed to a function. Treat props as read-only: a
          child component should never modify the props it receives.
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
        <h3>4.1 The <code>children</code> prop</h3>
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
        <h2>5. State with useState</h2>
        <p>
          State is a component's own memory—data that can change over time, such as a
          counter, search text, or whether a menu is open. Calling{" "}
          <code>useState(initialValue)</code> gives you two things: the current value
          and a setter function that updates the value and tells React to re-render.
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

        <h3>5.1 Functional updates</h3>
        <p>
          If the new state depends on the previous state, pass a function instead of a
          raw value: <code>setCount(prev =&gt; prev + 1)</code>. React queues these
          updater functions in order, so even when several updates happen quickly,
          each one sees the latest value.
        </p>
      </section>

      {/* =====================================================================
          SECTION 6: EVENTS
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>6. Event handling</h2>
        <p>
          React handles user actions with camelCase event props like{" "}
          <code>onClick</code>, <code>onChange</code>, and <code>onSubmit</code>.
          Pass a function itself (<code>onClick=&#123;handleClick&#125;</code>), not
          the result of calling it (<code>handleClick()</code>)—otherwise it runs
          immediately during render instead of waiting for the click.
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
        <h2>7. Conditional rendering</h2>
        <p>Conditional rendering uses ordinary JavaScript expressions inside JSX.</p>

        <h3>7.1 Ternary operator</h3>
        <pre style={codeStyle}>
{`const [isLoggedIn, setIsLoggedIn] = useState(false);

return (
  <div>
    {isLoggedIn ? <h1>Welcome Back!</h1> : <h1>Please Log In</h1>}
  </div>
);`}
        </pre>

        <h3>7.2 Logical AND</h3>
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
        <h2>8. Lists and keys</h2>
        <p>
          Use JavaScript's <code>map()</code> method to turn an array of data into an
          array of JSX elements. Give the outermost element returned inside{" "}
          <code>map()</code> a unique <code>key</code> prop so React can tell items
          apart when the list changes.
        </p>
        <p>
          Always use a stable ID from your data (like <code>user.id</code>). Only use
          an array index when the list never reorders, adds, or deletes items—otherwise
          React can mix up item state and DOM elements after an edit.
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
        <h2>9. Project: task list</h2>
        <p>
          This live task list brings together state, events, forms, conditional
          rendering, and list keys. Try adding, toggling, and deleting tasks below.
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
          <h3 style={{ marginTop: 0 }}>Task list demo</h3>
          <TodoApp />
        </div>
      </section>

      <section style={sectionStyle}>
        <h2>10. References</h2>
        <ul>
          <li>React documentation: components and props — https://react.dev/learn/components-and-props</li>
          <li>React documentation: state — https://react.dev/learn/state-a-components-memory</li>
          <li>React documentation: rendering lists — https://react.dev/learn/rendering-lists</li>
          <li>Vite guide — https://vite.dev/guide/</li>
        </ul>
      </section>

      <section>
        <h2>11. Review questions</h2>
        <ol>
          <li>What does a component return, and what is the component naming rule?</li>
          <li>Why must JSX have a single root element, and when is a fragment used?</li>
          <li>What is the difference between props and state?</li>
          <li>When must the functional updater form of useState be used?</li>
          <li>What does reconciliation compare, and what does React change in the DOM?</li>
          <li>Why is an array index a poor key for a reorderable list?</li>
          <li>How do the ternary operator and logical AND differ in conditional rendering?</li>
          <li>Why are event handlers passed as functions rather than invoked calls?</li>
        </ol>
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