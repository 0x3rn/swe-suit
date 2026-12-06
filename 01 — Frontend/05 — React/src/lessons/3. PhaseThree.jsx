import { useReducer, useContext, createContext } from "react";

/**
 * PHASE 3: ADVANCED REACT & STATE MANAGEMENT
 * 
 * Instructions: 
 * Copy and paste this file into your React project. 
 * This covers Context API, useReducer, Performance Optimization (useMemo, useCallback), 
 * Portals, Suspense, and Error Boundaries.
 * At the bottom, there is a live interactive Milestone Project (Global Cart State).
 */

export default function PhaseThreeNotes() {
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
        Phase 3: Advanced React & State Management
      </h1>
      <p>
        As your applications grow larger, managing state across dozens of components becomes 
        the hardest part of React. In this phase, we tackle global state, complex logic, 
        and application performance.
      </p>

      {/* =====================================================================
          SECTION 1: PROP DRILLING & CONTEXT API
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>1. The Context API (<code>useContext</code>)</h2>
        
        <h3>The Problem: Prop Drilling</h3>
        <p>
          "Prop Drilling" happens when you need to pass data from a top-level component down to a 
          deeply nested child component. You end up passing props through 5 intermediate components 
          that don't actually need the data themselves.
        </p>

        <h3>The Solution: Context API</h3>
        <p>
          Context acts like a global wormhole. You provide data at the top, and any component 
          deep down in the tree can instantly access it without passing props.
        </p>

        <pre style={codeStyle}>
{`import { createContext, useContext, useState } from 'react';

// 1. Create the Context (Export it so other files can use it)
export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  // 2. Wrap children in the Provider and pass the values you want to share
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. Use the Context in any child component
function DeeplyNestedButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button 
      onClick={toggleTheme} 
      style={{ background: theme === "dark" ? "#333" : "#fff" }}
    >
      Current Theme: {theme}
    </button>
  );
}`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 2: USEREDUCER
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>2. Complex State (<code>useReducer</code>)</h2>
        <p>
          When you have complex state objects containing multiple sub-values, or when the next state 
          depends heavily on the previous state, <code>useState</code> gets messy. 
          <code>useReducer</code> brings structure using a "Reducer Function" and "Actions".
        </p>

        <pre style={codeStyle}>
{`import { useReducer } from 'react';

// 1. Define initial state
const initialState = { count: 0, error: null };

// 2. Create a Reducer function (Takes current state and an action, returns NEW state)
function counterReducer(state, action) {
  switch (action.type) {
    case 'INCREMENT':
      return { ...state, count: state.count + 1, error: null };
    case 'DECREMENT':
      if (state.count === 0) return { ...state, error: "Cannot go below 0!" };
      return { ...state, count: state.count - 1, error: null };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

export function CounterApp() {
  // 3. Initialize useReducer
  const [state, dispatch] = useReducer(counterReducer, initialState);

  return (
    <div>
      <p>Count: {state.count}</p>
      {state.error && <p style={{ color: 'red' }}>{state.error}</p>}
      
      {/* 4. Dispatch actions to trigger state changes */}
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
      <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
    </div>
  );
}`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 3: PERFORMANCE OPTIMIZATION
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>3. Performance: <code>useMemo</code>, <code>useCallback</code> & <code>React.memo</code></h2>
        <p>
          By default, when a React component's state changes, it re-renders. <strong>It also forces all of its child components to re-render.</strong> Usually, this is fast enough. But sometimes, you need to optimize.
        </p>

        <h3><code>React.memo</code> (Component Caching)</h3>
        <p>Wraps a child component. It tells React: "Only re-render this child if its PROPS have changed."</p>

        <h3><code>useMemo</code> (Value Caching)</h3>
        <p>Caches the result of an expensive calculation so it doesn't run on every render.</p>

        <h3><code>useCallback</code> (Function Caching)</h3>
        <p>Caches a function definition. Functions are recreated on every render in React. If you pass a function as a prop to a <code>React.memo</code> child, it will break the memoization unless you wrap the function in <code>useCallback</code>.</p>

        <pre style={codeStyle}>
{`import { useState, useMemo, useCallback, memo } from 'react';

// Wrap child in React.memo
const ExpensiveChild = memo(({ onClick }) => {
  console.log("ExpensiveChild rendered!");
  return <button onClick={onClick}>Do Something</button>;
});

export function ParentComponent() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  // 1. useMemo: Only recalculate if 'count' changes.
  const expensiveCalculation = useMemo(() => {
    let result = 0;
    for (let i = 0; i < 1000000000; i++) { result += 1; }
    return count + result;
  }, [count]);

  // 2. useCallback: Prevents function recreation, saving ExpensiveChild from re-rendering
  // when 'text' state changes.
  const handleChildClick = useCallback(() => {
    console.log("Child clicked");
  },[]); // Empty array means function never changes

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <p>Result: {expensiveCalculation}</p>
      
      {/* If we didn't use useCallback, typing in the input would re-render ExpensiveChild! */}
      <ExpensiveChild onClick={handleChildClick} />
    </div>
  );
}`}
        </pre>
        <p><em>Warning: Do not wrap everything in these hooks! Caching takes memory. Only use them when you notice a specific performance issue.</em></p>
      </section>

      {/* =====================================================================
          SECTION 4: ADVANCED FEATURES
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>4. Advanced Features: Portals, Suspense, and Error Boundaries</h2>

        <h3>Portals (<code>createPortal</code>)</h3>
        <p>
          Normally, child components are nested deep inside their parents in the HTML DOM. 
          Portals allow you to render a component (like a Modal or Tooltip) completely outside 
          the React root hierarchy (e.g., appending it directly to <code>document.body</code>) to avoid CSS overflow/z-index issues.
        </p>

        <h3>Lazy Loading & Suspense</h3>
        <p>
          If your app is huge, you shouldn't load every single component when the user first visits. 
          You can load components only when they are needed using <code>React.lazy</code>.
        </p>
        <pre style={codeStyle}>
{`import { lazy, Suspense } from 'react';

// Only downloads this file when the user actually needs it
const HeavyChartComponent = lazy(() => import('./HeavyChartComponent'));

export function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      {/* Suspense provides a fallback UI while the chunk is downloading */}
      <Suspense fallback={<h2>Loading Chart...</h2>}>
        <HeavyChartComponent />
      </Suspense>
    </div>
  );
}`}
        </pre>

        <h3>Error Boundaries</h3>
        <p>
          If a component throws a JavaScript error, the entire React app crashes to a blank white screen. 
          Error Boundaries catch these errors and show a fallback UI instead. 
          In modern React, we use the library <code>react-error-boundary</code> instead of writing complex class components.
        </p>
      </section>

      {/* =====================================================================
          MILESTONE PROJECT: GLOBAL CART USING CONTEXT & REDUCER
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>Milestone Project: Global Shopping Cart</h2>
        <p>
          This combines <strong>Context API</strong> and <strong>useReducer</strong>. 
          We create a global state that any component can access to add or remove items from a cart. 
          Try it below!
        </p>
        
        {/* ACTUAL WORKING COMPONENT RENDERED BELOW */}
        <div style={{ border: "2px solid #ccc", padding: "20px", borderRadius: "10px", backgroundColor: "#f9f9f9" }}>
          <h3 style={{ marginTop: 0 }}>Interactive Demo: Context + Reducer E-commerce</h3>
          <CartMilestoneApp />
        </div>
      </section>

    </div>
  );
}

/* ============================================================================
   LIVE INTERACTIVE COMPONENT CODE
   ============================================================================ */

// 1. Initial State & Reducer
const cartInitialState = { items:[], total: 0 };

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item => 
            item.id === action.payload.id ? { ...item, qty: item.qty + 1 } : item
          ),
          total: state.total + action.payload.price
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, qty: 1 }],
        total: state.total + action.payload.price
      };
    }

    case 'REMOVE_ITEM': {
      const itemToRemove = state.items.find(item => item.id === action.payload.id);
      if (!itemToRemove) return state;
      
      if (itemToRemove.qty > 1) {
        return {
          ...state,
          items: state.items.map(item => 
            item.id === action.payload.id ? { ...item, qty: item.qty - 1 } : item
          ),
          total: state.total - itemToRemove.price
        };
      }
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload.id),
        total: state.total - itemToRemove.price
      };
    }

    case 'CLEAR_CART':
      return cartInitialState;

    default:
      return state;
  }
}

// 2. Create Context
const CartContext = createContext();

// 3. Create Provider Component
function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, cartInitialState);

  return (
    <CartContext.Provider value={{ cartState: state, cartDispatch: dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

// 4. Child Component: Product List
function ProductList() {
  const { cartDispatch } = useContext(CartContext);
  
  const products = [
    { id: 1, name: "Mechanical Keyboard", price: 100 },
    { id: 2, name: "Wireless Mouse", price: 50 },
    { id: 3, name: "HD Monitor", price: 200 }
  ];

  return (
    <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
      {products.map(product => (
        <div key={product.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', background: 'white' }}>
          <h4>{product.name}</h4>
          <p>${product.price}</p>
          <button 
            onClick={() => cartDispatch({ type: 'ADD_ITEM', payload: product })}
            style={{ padding: "8px 15px", backgroundColor: "#28a745", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

// 5. Child Component: Cart Display
function CartDisplay() {
  const { cartState, cartDispatch } = useContext(CartContext);

  return (
    <div style={{ borderTop: "2px dashed #ccc", paddingTop: "20px" }}>
      <h2>Your Cart</h2>
      {cartState.items.length === 0 ? (
        <p>Cart is empty.</p>
      ) : (
        <div>
          <ul>
            {cartState.items.map(item => (
              <li key={item.id} style={{ marginBottom: "10px" }}>
                {item.name} (x{item.qty}) - ${item.price * item.qty}
                <button 
                  onClick={() => cartDispatch({ type: 'REMOVE_ITEM', payload: item })}
                  style={{ marginLeft: "10px", padding: "4px 8px", backgroundColor: "#dc3545", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
                >
                  Remove 1
                </button>
              </li>
            ))}
          </ul>
          <h3>Total: ${cartState.total}</h3>
          <button 
             onClick={() => cartDispatch({ type: 'CLEAR_CART' })}
             style={{ padding: "8px 15px", backgroundColor: "#6c757d", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
          >
            Clear Cart
          </button>
        </div>
      )}
    </div>
  );
}

// 6. Main Wrapper Component
function CartMilestoneApp() {
  return (
    <CartProvider>
      <div style={{ fontFamily: "sans-serif" }}>
        <p><em>Notice how ProductList and CartDisplay are totally separate components, but they share state seamlessly via Context!</em></p>
        <ProductList />
        <CartDisplay />
      </div>
    </CartProvider>
  );
}