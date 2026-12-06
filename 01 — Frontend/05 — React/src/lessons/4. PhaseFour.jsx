import { useState, useEffect } from "react";

/**
 * PHASE 4: THE MODERN REACT ECOSYSTEM (LIBRARIES)
 * 
 * Instructions: 
 * Copy and paste this file into your React project. 
 * This covers React Router, Styling (Tailwind/shadcn), Zustand, and TanStack Query.
 * At the bottom, there is a live interactive Milestone Project (E-Commerce Store).
 * 
 * Note: To use the actual libraries mentioned in these notes, you would need to 
 * run `npm install react-router-dom zustand @tanstack/react-query` in your terminal.
 */

export default function PhaseFourNotes() {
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
        Phase 4: The Modern React Ecosystem
      </h1>
      <p>
        React is technically just a "UI Library," not a full framework. Out of the box, it doesn't 
        have routing, global state, or advanced data fetching. To build real-world applications, 
        you need to combine React with the industry-standard libraries covered in this phase.
      </p>

      {/* =====================================================================
          SECTION 1: ROUTING (REACT ROUTER)
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>1. Routing (React Router)</h2>
        <p>
          React creates Single Page Applications (SPAs). This means the browser never actually 
          loads a new HTML page. Instead, React Router intercepts the URL and swaps out the 
          React components instantly.
        </p>
        <p><em>Library to install: <code>npm install react-router-dom</code></em></p>

        <h3>Modern Setup (createBrowserRouter)</h3>
        <pre style={codeStyle}>
{`import { createBrowserRouter, RouterProvider, Link, Outlet, useParams } from 'react-router-dom';

// 1. Define your Pages
function Home() {
  return <div><h1>Home</h1><Link to="/about">Go to About</Link></div>;
}

function About() {
  return <div><h1>About</h1><Link to="/">Go Home</Link></div>;
}

// 2. Dynamic Routing (e.g., /user/123)
function UserProfile() {
  const { id } = useParams(); // Extracts '123' from the URL
  return <h1>Viewing Profile for User: {id}</h1>;
}

// 3. Layout Route (A wrapper that stays visible on all pages, like a Navbar)
function RootLayout() {
  return (
    <div>
      <nav>My Global Navbar</nav>
      {/* <Outlet /> is where the child routes will render */}
      <Outlet /> 
    </div>
  );
}

// 4. Create the Router configuration
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/user/:id", element: <UserProfile /> } // Dynamic route
    ]
  }
]);

// 5. Render the App
export default function App() {
  return <RouterProvider router={router} />;
}`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 2: STYLING STRATEGIES
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>2. Styling & Component Libraries</h2>
        <p>Writing raw CSS files in React is tedious and causes global naming conflicts. Here are the modern solutions:</p>

        <h3>Tailwind CSS (The Industry Standard)</h3>
        <p>
          Tailwind is a "utility-first" CSS framework. Instead of writing CSS in a separate file, 
          you apply pre-existing classes directly to your JSX elements. It completely eliminates 
          the need to invent class names.
        </p>
        <pre style={codeStyle}>
{`// Tailwind Example: Flexbox, centered, blue background, white text, rounded corners
export function TailwindButton() {
  return (
    <button className="flex items-center justify-center bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition">
      Click Me
    </button>
  );
}`}
        </pre>

        <h3>shadcn/ui (The Ultimate Component Library)</h3>
        <p>
          Instead of building dropdowns, modals, and accordions from scratch, we use component libraries. 
          <strong>shadcn/ui</strong> is the current favorite. Unlike old libraries (like Material UI) 
          where you <code>npm install</code> the whole library, shadcn/ui allows you to copy-paste the 
          raw code of components directly into your project. You fully own the code, and it's styled with Tailwind.
        </p>
      </section>

      {/* =====================================================================
          SECTION 3: GLOBAL CLIENT STATE (ZUSTAND)
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>3. Global Client State (Zustand)</h2>
        <p>
          In Phase 3, we used Context + useReducer. That works, but it causes re-renders across 
          large apps and requires lots of boilerplate. 
        </p>
        <p>
          <strong>Zustand</strong> (German for "State") is a tiny, incredibly fast state management library. 
          It is replacing Redux in many modern apps because it requires zero boilerplate.
        </p>
        <p><em>Library to install: <code>npm install zustand</code></em></p>

        <pre style={codeStyle}>
{`import { create } from 'zustand';

// 1. Create the Store
// set() is a function Zustand gives us to update the state
const useBearStore = create((set) => ({
  bears: 0,
  increasePopulation: () => set((state) => ({ bears: state.bears + 1 })),
  removeAllBears: () => set({ bears: 0 }),
}));

// 2. Use the Store anywhere in your app (No Providers needed!)
function BearCounter() {
  // Extract just the pieces of state you need. 
  // This component will ONLY re-render when 'bears' changes.
  const bears = useBearStore((state) => state.bears);
  const increase = useBearStore((state) => state.increasePopulation);

  return (
    <div>
      <h1>{bears} around here ...</h1>
      <button onClick={increase}>Add Bear</button>
    </div>
  );
}`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 4: SERVER STATE (TANSTACK QUERY)
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>4. Server State & Data Fetching (TanStack Query)</h2>
        <p>
          Using <code>useEffect</code> to fetch data (like we did in Phase 2) is considered bad practice 
          for production apps. It doesn't cache data, doesn't retry failed requests, and doesn't handle 
          "race conditions".
        </p>
        <p>
          <strong>TanStack Query (React Query)</strong> handles all of this. It splits state into two concepts:
          <br/>1. <strong>Client State:</strong> Is the modal open? (Use Zustand)
          <br/>2. <strong>Server State:</strong> What is the user's data from the database? (Use React Query)
        </p>
        <p><em>Library to install: <code>npm install @tanstack/react-query</code></em></p>

        <pre style={codeStyle}>
{`import { useQuery, useMutation, QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

// 1. Wrap your app in the Provider
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <UserProfile />
    </QueryClientProvider>
  );
}

// 2. Fetch data effortlessly
function UserProfile() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['user', 1], // The cache key. If we request this elsewhere, it pulls from cache instantly!
    queryFn: async () => {
      const res = await fetch('https://api.example.com/users/1');
      if (!res.ok) throw new Error("Network error");
      return res.json();
    }
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  return <div><h1>{data.name}</h1></div>;
}`}
        </pre>
      </section>

      {/* =====================================================================
          MILESTONE PROJECT: E-COMMERCE MOCK APP
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>Milestone Project: Mini E-Commerce App</h2>
        <p>
          This live project brings it all together! Because this is a single file, we are 
          <em>simulating</em> Routing (using state) and <em>simulating</em> a global cart, 
          but structurally, it mimics how React Router and Zustand work.
        </p>
        
        {/* ACTUAL WORKING COMPONENT RENDERED BELOW */}
        <div style={{ border: "2px solid #ccc", padding: "20px", borderRadius: "10px", backgroundColor: "#f9f9f9" }}>
          <MockEcommerceApp />
        </div>
      </section>

    </div>
  );
}

/* ============================================================================
   LIVE INTERACTIVE COMPONENT CODE (MILESTONE PROJECT)
   ============================================================================ */

// Mock Database Data
const MOCK_PRODUCTS = [
    { id: 1, name: "Premium Wireless Headphones", price: 299, category: "Audio" },
    { id: 2, name: "Mechanical Gaming Keyboard", price: 149, category: "Accessories" },
    { id: 3, name: "4K Ultra HD Monitor", price: 499, category: "Displays" },
    { id: 4, name: "Ergonomic Office Chair", price: 199, category: "Furniture" }
  ];
  
// Helper styles for the Navbar buttons
const navBtnStyle = {
  background: "transparent",
  color: "white",
  border: "none",
  cursor: "pointer",
  fontSize: "16px",
};

// IMPORTANT REACT RULE: Always define child components OUTSIDE their parent!
// Defining components INSIDE MockEcommerceApp would cause React to destroy and
// remount them on every single state update (losing local state & restarting effects!).
function StoreNavbar({ totalItems, onNavigate }) {
  return (
    <nav style={{ display: "flex", justifyContent: "space-between", background: "#20232a", color: "white", padding: "15px", borderRadius: "8px" }}>
      <div style={{ fontWeight: "bold", cursor: "pointer" }} onClick={() => onNavigate("home")}>
        ðŸ›’ ReactMart
      </div>
      <div style={{ display: "flex", gap: "15px" }}>
        <button style={navBtnStyle} onClick={() => onNavigate("products")}>Products</button>
        <button style={navBtnStyle} onClick={() => onNavigate("cart")}>
          Cart ({totalItems})
        </button>
      </div>
    </nav>
  );
}

function StoreHomeRoute({ onShopNow }) {
  return (
    <div style={{ textAlign: "center", padding: "40px 0" }}>
      <h2>Welcome to ReactMart!</h2>
      <p>The best fake store on the internet.</p>
      <button
        onClick={onShopNow}
        style={{ padding: "10px 20px", background: "#61dafb", color: "#000", border: "none", borderRadius: "5px", cursor: "pointer", marginTop: "20px", fontSize: "16px" }}
      >
        Shop Now
      </button>
    </div>
  );
}

function StoreProductsRoute({ onAddToCart }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) return <p style={{ padding: "20px" }}>Loading products from server...</p>;

  return (
    <div style={{ padding: "20px 0" }}>
      <h2>All Products</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px" }}>
        {MOCK_PRODUCTS.map(prod => (
          <div key={prod.id} style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "8px", background: "white" }}>
            <span style={{ fontSize: "12px", color: "#888", textTransform: "uppercase" }}>{prod.category}</span>
            <h4 style={{ margin: "10px 0" }}>{prod.name}</h4>
            <p style={{ fontWeight: "bold", fontSize: "18px" }}>${prod.price}</p>
            <button
              onClick={() => onAddToCart(prod)}
              style={{ width: "100%", padding: "10px", background: "#28a745", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function StoreCartRoute({ cart, totalPrice, onRemove, onCheckout }) {
  return (
    <div style={{ padding: "20px 0" }}>
      <h2>Checkout</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty. Go buy something!</p>
      ) : (
        <div>
          {cart.map(item => (
            <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #ddd", padding: "10px 0" }}>
              <div>
                <strong>{item.name}</strong> <br />
                <span style={{ color: "#666" }}>${item.price} x {item.qty}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                <span style={{ fontWeight: "bold" }}>${item.price * item.qty}</span>
                <button
                  onClick={() => onRemove(item.id)}
                  style={{ background: "#dc3545", color: "white", border: "none", padding: "5px 10px", borderRadius: "4px", cursor: "pointer" }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div style={{ marginTop: "20px", textAlign: "right", fontSize: "20px" }}>
            <strong>Total: ${totalPrice}</strong>
          </div>
          <button
            onClick={onCheckout}
            style={{ marginTop: "15px", padding: "10px 20px", background: "#007bff", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", width: "100%", fontSize: "16px", fontWeight: "bold" }}
          >
            Checkout & Pay
          </button>
        </div>
      )}
    </div>
  );
}

export function MockEcommerceApp() {
  const [currentRoute, setCurrentRoute] = useState("home");
  const [cart, setCart] = useState([]);
  const [checkoutNotice, setCheckoutNotice] = useState("");

  const addToCart = (product) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  const handleCheckout = () => {
    setCheckoutNotice(`Payment simulated! You paid $${totalPrice}.`);
    setCart([]);
    setCurrentRoute("home");
  };

  return (
    <div style={{ fontFamily: "sans-serif" }}>
      <StoreNavbar totalItems={totalItems} onNavigate={setCurrentRoute} />
      {checkoutNotice && <p style={{ color: "#15803d", fontWeight: "bold", marginTop: "12px" }}>{checkoutNotice}</p>}
      {currentRoute === "home" && <StoreHomeRoute onShopNow={() => setCurrentRoute("products")} />}
      {currentRoute === "products" && <StoreProductsRoute onAddToCart={addToCart} />}
      {currentRoute === "cart" && (
        <StoreCartRoute
          cart={cart}
          totalPrice={totalPrice}
          onRemove={removeFromCart}
          onCheckout={handleCheckout}
        />
      )}
    </div>
  );
}