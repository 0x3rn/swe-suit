import { useReducer, useContext, createContext } from "react";

/**
 * PHASE 3: SHARED STATE AND ADVANCED FEATURES
 *
 * Scope: context and prop drilling, reducers, memoization, portals, lazy
 * loading with Suspense, error boundaries, and a live shopping-cart project.
 * The project component is rendered live by the lesson runner.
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
        As an application grows, state must be shared across branches of the component
        tree and updated through complex transitions. This lesson covers context,
        reducers, memoization, and the React features that isolate rendering
        concerns: portals, Suspense, and error boundaries.
      </p>

      {/* =====================================================================
          SECTION 1: PROP DRILLING & CONTEXT API
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>1. Context</h2>

        <h3>1.1 Prop drilling</h3>
        <p>
          Prop drilling is passing a value through intermediate components that do
          not use it themselves, only to reach a descendant. Deep trees make this
          repetitive and couple unrelated components to the data.
        </p>

        <h3>1.2 Providing context</h3>
        <p>
          Context makes a value available to a subtree without an explicit prop at
          every level. A provider supplies the value, and consumers read it with
          useContext. The provider must wrap every consumer, and a missing provider
          returns the context's default value.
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
        <h2>2. Reducers with <code>useReducer</code></h2>
        <p>
          useState is sufficient for independent values. When state is a structured
          object with related fields and transitions depend on the current state, a
          reducer centralizes the transition rules: a reducer receives the current
          state and an action and returns the next state. useReducer returns the
          state and a dispatch function.
        </p>
        <p>
          A reducer must be pure. It must not mutate its arguments or perform side
          effects, so every transition is reproducible and testable.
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
        <h2>3. Memoization</h2>
        <p>
          A state update re-renders the component and, by default, its children.
          Rendering is usually fast enough; optimize only after measuring. The three
          tools below trade memory and complexity for skipped work.
        </p>

        <h3>3.1 React.memo</h3>
        <p>
          memo wraps a component and skips its re-render when its props are shallowly
          equal to the previous props. It does not prevent renders caused by context
          or by its own state.
        </p>

        <h3>3.2 useMemo</h3>
        <p>
          useMemo caches the result of a calculation and recomputes only when a
          dependency changes. It is for expensive computations, not for every value.
        </p>

        <h3>3.3 useCallback</h3>
        <p>
          useCallback returns the same function reference while its dependencies are
          unchanged. This matters when a function prop would defeat memo on a child.
          An inline arrow function creates a new reference on every render.
        </p>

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
        <p>
          Memoization has a cost: retained memory, dependency arrays to maintain,
          and extra comparisons. Apply it to measured bottlenecks, not by default.
        </p>
      </section>

      {/* =====================================================================
          SECTION 4: ADVANCED FEATURES
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>4. Portals, Suspense, and error boundaries</h2>

        <h3>4.1 Portals</h3>
        <p>
          A portal renders children into a different DOM node while keeping the React
          tree relationship. It is used for modals, tooltips, and toasts that must
          escape an ancestor's overflow or stacking context. Events still propagate
          through the React tree, not the DOM tree.
        </p>

        <h3>4.2 Lazy loading and Suspense</h3>
        <p>
          React.lazy loads a component's module on demand, which splits the bundle.
          Suspense displays a fallback while the module or a suspended read is
          pending. Lazy components must be rendered inside a Suspense boundary.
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

        <h3>4.3 Error boundaries</h3>
        <p>
          An error boundary catches errors thrown during rendering, in lifecycle
          methods, and in constructors of its descendants, then renders a fallback.
          Boundaries are implemented with a class component that defines
          getDerivedStateFromError or componentDidCatch. The react-error-boundary
          package provides a wrapper around that class. Error boundaries do not catch
          errors in event handlers, asynchronous callbacks, or server rendering.
        </p>
      </section>

      {/* =====================================================================
          MILESTONE PROJECT: GLOBAL CART USING CONTEXT & REDUCER
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>5. Project: shopping cart</h2>
        <p>
          The project combines context with a reducer. The cart state and dispatch
          function are provided at the top; the product list and the cart display are
          independent components that share the same state.
        </p>
        
        {/* ACTUAL WORKING COMPONENT RENDERED BELOW */}
        <div style={{ border: "2px solid #ccc", padding: "20px", borderRadius: "10px", backgroundColor: "#f9f9f9" }}>
          <h3 style={{ marginTop: 0 }}>Shopping cart demo</h3>
          <CartMilestoneApp />
        </div>
      </section>

      <section style={sectionStyle}>
        <h2>6. References</h2>
        <ul>
          <li>React: passing data deeply with context — https://react.dev/learn/passing-data-deeply-with-context</li>
          <li>React: extracting state logic into a reducer — https://react.dev/learn/extracting-state-logic-into-a-reducer</li>
          <li>React: memo — https://react.dev/reference/react/memo</li>
          <li>React: useMemo — https://react.dev/reference/react/useMemo</li>
          <li>React: useCallback — https://react.dev/reference/react/useCallback</li>
          <li>React: portals — https://react.dev/reference/react-dom/createPortal</li>
          <li>React: lazy — https://react.dev/reference/react/lazy</li>
          <li>React: error boundaries — https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary</li>
        </ul>
      </section>

      <section>
        <h2>7. Review questions</h2>
        <ol>
          <li>What problem does prop drilling create, and how does context change it?</li>
          <li>When does a reducer suit the state better than useState?</li>
          <li>Why must a reducer be pure?</li>
          <li>What does React.memo compare, and when does it not prevent a re-render?</li>
          <li>When does useCallback change behavior rather than only reduce work?</li>
          <li>What does a portal change about the DOM tree and the React tree?</li>
          <li>Why must a lazy component render inside a Suspense boundary?</li>
          <li>Which errors does an error boundary not catch?</li>
        </ol>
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
        <p><em>ProductList and CartDisplay are separate components that read the same context value.</em></p>
        <ProductList />
        <CartDisplay />
      </div>
    </CartProvider>
  );
}