import { useState, useEffect } from "react";

/**
 * PHASE 4: THE REACT ECOSYSTEM
 *
 * Scope: client-side routing, styling approaches, client state with Zustand,
 * server state with TanStack Query, and a live store project. The libraries are
 * presented as one common choice among several; examples are illustrative and
 * require installation.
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
        React focuses on components and rendering, leaving routing, global state, and
        data caching up to libraries you pick. This lesson walks through the most
        common tools in each category and when you actually need them.
      </p>

      {/* =====================================================================
          SECTION 1: ROUTING (REACT ROUTER)
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>1. Client-side routing</h2>
        <p>
          In a single-page app, the browser loads one HTML file and swaps components
          when the URL changes—no full page reload. <strong>React Router</strong> maps
          URL paths (including dynamic ones like <code>/user/123</code>) and shared
          layout wrappers to React components. Your web server still needs to serve the
          main HTML shell for direct visits to any of those URLs.
        </p>
        <p><em>Requires <code>npm install react-router-dom</code>.</em></p>

        <h3>1.1 Router configuration</h3>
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
        <h2>2. Styling</h2>
        <p>
          Different styling tools mostly differ in where you write CSS and how you keep
          names from colliding. Plain CSS and CSS Modules live in stylesheets, utility
          frameworks put small classes right in your JSX, and component libraries ship
          ready-made UI pieces.
        </p>

        <h3>2.1 Utility classes</h3>
        <p>
          Utility-first frameworks like <strong>Tailwind CSS</strong> style elements
          with small single-purpose classes (<code>px-4</code>, <code>rounded-md</code>).
          You skip inventing class names and only the classes you actually use get
          shipped, though your JSX <code>className</code> strings can get long.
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

        <h3>2.2 Component libraries</h3>
        <p>
          Component libraries give you accessible building blocks for tricky widgets
          like dialogs, dropdowns, and tables. Most install into{" "}
          <code>node_modules</code> as packages you upgrade over time.{" "}
          <strong>shadcn/ui</strong> takes a different approach: it copies the component
          source right into your repo so you own and edit it directly—trading automatic
          upgrades for full control.
        </p>
      </section>

      {/* =====================================================================
          SECTION 3: GLOBAL CLIENT STATE (ZUSTAND)
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>3. Client state with Zustand</h2>
        <p>
          Context plus <code>useReducer</code> works well for low-frequency values like
          theme or auth status. Its downside is that every consumer re-renders whenever
          any field inside the context object changes, and you have to wrap your app in
          providers.
        </p>
        <p>
          <strong>Zustand</strong> keeps global client state outside the React tree.
          Each component subscribes to just the slice it reads (like{" "}
          <code>state =&gt; state.bears</code>), so it only re-renders when that slice
          changes—with no provider wrapper needed.
        </p>
        <p><em>Requires <code>npm install zustand</code>.</em></p>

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
        <h2>4. Server state with TanStack Query</h2>
        <p>
          Data fetched from a backend behaves differently than UI state like "is this
          modal open?"—it can be shared across screens, go out of date, and fail on the
          network. Fetching it inside raw <code>useEffect</code> means rebuilding
          caching, retries, cancellation, and race-condition handling by hand.
        </p>
        <p>
          <strong>TanStack Query</strong> handles that server state automatically: it
          caches results under a <code>queryKey</code>, merges duplicate requests,
          retries temporary errors, and tracks loading/error/stale states for you.
        </p>
        <p><em>Requires <code>npm install @tanstack/react-query</code>.</em></p>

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

// 2. Fetch data easily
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
        <h2>5. Project: store</h2>
        <p>
          This demo combines page switching, a shared cart, and calculated totals in
          one file using React state to simulate a router and global store.
        </p>
        
        {/* ACTUAL WORKING COMPONENT RENDERED BELOW */}
        <div style={{ border: "2px solid #ccc", padding: "20px", borderRadius: "10px", backgroundColor: "#f9f9f9" }}>
          <MockEcommerceApp />
        </div>
      </section>

      <section style={sectionStyle}>
        <h2>6. References</h2>
        <ul>
          <li>React Router — https://reactrouter.com/</li>
          <li>Tailwind CSS — https://tailwindcss.com/docs</li>
          <li>shadcn/ui — https://ui.shadcn.com/docs</li>
          <li>Zustand — https://zustand.docs.pmnd.rs/</li>
          <li>TanStack Query — https://tanstack.com/query/latest/docs/framework/react/overview</li>
        </ul>
      </section>

      <section>
        <h2>7. Review questions</h2>
        <ol>
          <li>Why must a single-page application's server still return the shell for client routes?</li>
          <li>What does a layout route provide, and what renders inside Outlet?</li>
          <li>What problem do utility classes solve, and what is their cost?</li>
          <li>How does copying a component library into the project change maintenance?</li>
          <li>When does Context cause unnecessary re-renders in a large tree?</li>
          <li>How does Zustand limit re-renders to selected slices?</li>
          <li>Name three concerns of server state that a manual useEffect fetch must reimplement.</li>
          <li>Why are query keys central to caching and invalidation?</li>
          <li>Why must child components be declared outside their parent component?</li>
        </ol>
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

// Child components are declared outside MockEcommerceApp. Declaring them inside
// would create new component types on each render, remounting their subtree and
// resetting local state and effects.
function StoreNavbar({ totalItems, onNavigate }) {
  return (
    <nav style={{ display: "flex", justifyContent: "space-between", background: "#20232a", color: "white", padding: "15px", borderRadius: "8px" }}>
      <div style={{ fontWeight: "bold", cursor: "pointer" }} onClick={() => onNavigate("home")}>
        ReactMart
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