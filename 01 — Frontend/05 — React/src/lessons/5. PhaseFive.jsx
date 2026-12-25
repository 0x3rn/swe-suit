import { useState } from "react";

/**
 * PHASE 5: TYPESCRIPT WITH REACT
 *
 * Scope: project setup, typing props, state, events, context, and generic
 * components, with a live task-tracker project. The project component is
 * written in JavaScript so it runs in this lesson; the TypeScript equivalents
 * are noted inline.
 */

export default function PhaseFiveNotes() {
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
      <h1 style={{ fontSize: "2.5rem", borderBottom: "3px solid #3178c6", display: "inline-block", color: "#20232a" }}>
        Phase 5: TypeScript with React
      </h1>
      <p>
        TypeScript checks your React props, state, and event handlers while you write
        code—catching typos and missing fields before you ever open the browser. Files
        with JSX use the <code>.tsx</code> extension, and remember that types disappear
        at runtime, so API and form data still need runtime checks.
      </p>

      {/* =====================================================================
          SECTION 1: SETUP
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>1. Setting up a TypeScript project</h2>
        <p>
          Use Vite's <code>react-ts</code> template to get TypeScript and JSX wired up
          out of the box. TypeScript only runs during development and builds—the
          browser still downloads plain JavaScript.
        </p>
        
        <pre style={codeStyle}>
{`# Create a new Vite React app, but specify the TypeScript template
npm create vite@latest my-ts-app -- --template react-ts

# Navigate and install
cd my-ts-app
npm install`}
        </pre>
        <p>
          The generated tsconfig.json sets the compiler targets, the strictness
          options, and the JSX mode used by the build.
        </p>
      </section>

      {/* =====================================================================
          SECTION 2: TYPING PROPS
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>2. Props</h2>
        <p>
          A props interface acts like a contract for what a component accepts. Mark
          optional props with <code>?</code>, limit fixed options with union types
          (<code>"Admin" | "User" | "Guest"</code>), and type <code>children</code> as{" "}
          <code>React.ReactNode</code> so it accepts JSX, strings, numbers, or null.
        </p>

        <pre style={codeStyle}>
{`
// 1. Define the Interface (Usually placed right above the component)
// Use '?' to make a prop optional
interface UserCardProps {
  name: string;
  age: number;
  isEmployed?: boolean; // Optional prop
  role: "Admin" | "User" | "Guest"; // Union type (Must be one of these exact strings)
  children?: React.ReactNode; // The standard type for React children
}

// 2. Apply the interface to the component props
export function UserCard({ name, age, isEmployed = false, role, children }: UserCardProps) {
  return (
    <div className="card">
      <h2>{name} ({role})</h2>
      <p>Age: {age}</p>
      <p>Status: {isEmployed ? "Working" : "Unemployed"}</p>
      <div className="extra-content">{children}</div>
    </div>
  );
}`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 3: TYPING STATE (USESTATE)
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>3. State</h2>
        <p>
          <code>useState</code> automatically guesses the type from your initial value
          (like <code>false</code> → <code>boolean</code>). Pass an explicit type in
          angle brackets (<code>&lt;User | null&gt;</code>) whenever the state starts
          as <code>null</code>, <code>undefined</code>, or an empty array{" "}
          <code>[]</code>.
        </p>

        <pre style={codeStyle}>
{`import { useState } from 'react';

// Define the shape of your data
interface User {
  id: number;
  username: string;
}

export function StateExample() {
  // 1. Inferred Type (TS knows this is a boolean)
  const [isLoading, setIsLoading] = useState(false);

  // 2. Explicit Type with Union (It can be a User object, OR null)
  // We use the < > generic syntax to tell useState what type to expect.
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // 3. Typing Arrays
  const [usersList, setUsersList] = useState<User[]>([]);

  const login = () => {
    // If you tried to pass { id: 1 } missing the username, TS would throw a massive red error!
    setCurrentUser({ id: 1, username: "john_doe" });
  };

  return (
    <div>
      {currentUser ? <p>Welcome, {currentUser.username}</p> : <button onClick={login}>Login</button>}
    </div>
  );
}`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 4: TYPING EVENTS
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>4. Event handlers</h2>
        <p>
          When you write an event handler inline (<code>onChange=&#123;e =&gt; ...&#125;</code>),
          TypeScript figures out the type of <code>e</code> automatically. When you
          pull the handler into its own function above JSX, add the React event type
          (such as <code>React.ChangeEvent&lt;HTMLInputElement&gt;</code>) so{" "}
          <code>e.target.value</code> stays typed.
        </p>

        <pre style={codeStyle}>
{`import { useState } from 'react';

export function FormExample() {
  const [text, setText] = useState("");

  // 1. Typing an Input Change Event
  // We specify that the event comes from an HTMLInputElement
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  // 2. Typing a Form Submit Event
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Submitted:", text);
  };

  // 3. Typing a Button Click Event (Usually inferred if inline, but explicit here)
  const handleCancel = (e: React.MouseEvent<HTMLButtonElement>) => {
    setText("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" value={text} onChange={handleChange} />
      <button type="submit">Save</button>
      <button type="button" onClick={handleCancel}>Cancel</button>
    </form>
  );
}`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 5: TYPING CONTEXT & CUSTOM HOOKS
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>5. Context</h2>
        <p>
          If you create a context with <code>null</code> as its starting value
          (<code>createContext&lt;T | null&gt;(null)</code>), consumers have to handle
          the missing-provider case. A custom hook like <code>useTheme()</code> that
          throws if context is <code>null</code> turns silent bugs into a clear error
          and guarantees the returned value is never null.
        </p>

        <pre style={codeStyle}>
{`import { createContext, useContext, useState } from 'react';

// 1. Define what the Context holds
interface ThemeContextType {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

// 2. Create the context with an initial value of null. 
// We type it as ThemeContextType OR null.
const ThemeContext = createContext<ThemeContextType | null>(null);

// Provider Component
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const toggleTheme = () => setTheme(prev => prev === "light" ? "dark" : "light");

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Custom Hook to consume the context safely
export function useTheme() {
  const context = useContext(ThemeContext);
  // If context is null, it means the user forgot to wrap their app in <ThemeProvider>
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context; // Now TS knows this is 100% ThemeContextType (not null)
}`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 6: GENERIC COMPONENTS
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>6. Generic components</h2>
        <p>
          Generics let a reusable component (like a <code>&lt;List&gt;</code>) work
          with any item type without losing autocomplete. Pass an array of strings and
          <code>renderItem</code> knows each item is a string; pass user objects and it
          knows each item has an <code>id</code> and <code>name</code>.
        </p>

        <pre style={codeStyle}>
{`// The trailing comma in <T,> is required in .tsx files; without it the JSX
// parser would read the type parameter as a tag.

interface ListProps<T> {
  items: T[];
  // A function that takes an item of type T and returns JSX
  renderItem: (item: T) => React.ReactNode; 
}

// The Component
export const List = <T,>({ items, renderItem }: ListProps<T>) => {
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{renderItem(item)}</li>
      ))}
    </ul>
  );
};

// --- USAGE ---
// TS automatically infers that 'item' is a string
<List 
  items={["Apple", "Banana"]} 
  renderItem={(item) => <strong>{item.toUpperCase()}</strong>} 
/>

// TS automatically infers that 'item' is an object with an id and name
<List 
  items={[{ id: 1, name: "John" }, { id: 2, name: "Jane" }]} 
  renderItem={(item) => <span>{item.name}</span>} 
/>`}
        </pre>
      </section>

      {/* =====================================================================
          MILESTONE PROJECT: TYPED TASK TRACKER
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>7. Project: task tracker</h2>
        <p>
          This live task tracker runs in JavaScript so it works inside this browser
          lesson. Comments in the source show the exact TypeScript interfaces, unions,
          and event types you would add in a real <code>.tsx</code> file.
        </p>
        
        <div style={{ border: "2px solid #ccc", padding: "20px", borderRadius: "10px", backgroundColor: "#f9f9f9" }}>
          <TypedTaskTrackerDemo />
        </div>
      </section>

      <section style={sectionStyle}>
        <h2>8. References</h2>
        <ul>
          <li>React: TypeScript — https://react.dev/learn/typescript</li>
          <li>React TypeScript Cheatsheets — https://react-typescript-cheatsheet.netlify.app/</li>
          <li>TypeScript Handbook — JSX — https://www.typescriptlang.org/docs/handbook/jsx.html</li>
          <li>Vite: React with TypeScript template — https://vite.dev/guide/</li>
        </ul>
      </section>

      <section>
        <h2>9. Review questions</h2>
        <ol>
          <li>Why are component props typed at compile time, and why is runtime validation still required for external data?</li>
          <li>When does useState require an explicit type argument?</li>
          <li>Why do extracted event handlers need an explicit type while inline handlers do not?</li>
          <li>Why does a context created with null need a guarded consumer hook?</li>
          <li>What does a generic component preserve that a union-typed prop does not?</li>
          <li>Why is the trailing comma required in a generic arrow component in .tsx?</li>
          <li>What does React.ReactNode accept for children?</li>
        </ol>
      </section>

    </div>
  );
}

/* ============================================================================
   LIVE PROJECT COMPONENT
   Written in JavaScript so it runs in this lesson; TypeScript equivalents are
   noted inline.
   ============================================================================ */

function TypedTaskTrackerDemo() {
  // In TS, this state would be: useState<Task[]>([])
  // interface Task { id: string; title: string; priority: "Low" | "Medium" | "High"; completed: boolean; }
  const [tasks, setTasks] = useState([
    { id: "1", title: "Learn TypeScript basics", priority: "High", completed: false },
    { id: "2", title: "Convert old app to .tsx", priority: "Medium", completed: false }
  ]);

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium"); // "Low" | "Medium" | "High"

  // In TS: (e: React.FormEvent<HTMLFormElement>) => void
  const handleAddTask = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask = {
      id: crypto.randomUUID(),
      title,
      priority,
      completed: false
    };

    setTasks(prev => [...prev, newTask]);
    setTitle("");
  };

  // In TS: (id: string) => void
  const toggleTask = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const getPriorityColor = (p) => {
    if (p === "High") return "#dc3545"; // Red
    if (p === "Medium") return "#ffc107"; // Yellow
    return "#28a745"; // Green
  };

  return (
    <div style={{ fontFamily: "sans-serif" }}>
      <h3>TypeScript Task Manager</h3>
      
      <form onSubmit={handleAddTask} style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New Task..."
          style={{ flexGrow: 1, padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
        />
        <select 
          value={priority} 
          onChange={(e) => setPriority(e.target.value)}
          style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        <button type="submit" style={{ padding: "8px 15px", background: "#3178c6", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
          Add Task
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.length === 0 ? <p>No tasks left!</p> : tasks.map(task => (
          <li 
            key={task.id} 
            style={{ 
              display: "flex", 
              justifyContent: "space-between", 
              alignItems: "center",
              padding: "10px",
              borderBottom: "1px solid #eee",
              opacity: task.completed ? 0.6 : 1
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <input 
                type="checkbox" 
                checked={task.completed} 
                onChange={() => toggleTask(task.id)}
                style={{ cursor: "pointer" }}
              />
              <span style={{ textDecoration: task.completed ? "line-through" : "none" }}>
                {task.title}
              </span>
            </div>
            <span style={{ 
              fontSize: "12px", 
              padding: "3px 8px", 
              borderRadius: "12px", 
              background: getPriorityColor(task.priority),
              color: task.priority === "Medium" ? "#000" : "#fff" 
            }}>
              {task.priority}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}