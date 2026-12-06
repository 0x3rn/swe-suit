import { useState } from "react";

/**
 * PHASE 6: REACT FRAMEWORKS (NEXT.JS)
 * 
 * Instructions: 
 * Copy and paste this file into your React project. 
 * This covers Next.js, The App Router, Server Components, and Server Actions.
 */

export default function PhaseSixNotes() {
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
      <h1 style={{ fontSize: "2.5rem", borderBottom: "3px solid #000", display: "inline-block", color: "#000" }}>
        Phase 6: React Frameworks (Next.js)
      </h1>
      <p>
        Vite is great for standard Single Page Applications (SPAs). However, SPAs have drawbacks: 
        bad SEO (search engines see an empty page initially) and large JavaScript bundles. 
        In 2026, the industry standard for production apps is to use a <strong>Meta-Framework</strong>. 
        The absolute king of React frameworks is <strong>Next.js</strong>.
      </p>

      {/* =====================================================================
          SECTION 1: THE APP ROUTER & FILE-BASED ROUTING
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>1. The App Router (File-Based Routing)</h2>
        <p>
          In Vite, you used <code>react-router-dom</code> to map URLs to components. 
          Next.js uses <strong>File-Based Routing</strong>. The folder structure of your app automatically 
          becomes your URL structure!
        </p>
        
        <h3>How it works:</h3>
        <ul>
          <li><code>app/page.tsx</code> âž” maps to <code>yoursite.com/</code></li>
          <li><code>app/about/page.tsx</code> âž” maps to <code>yoursite.com/about</code></li>
          <li><code>app/blog/[id]/page.tsx</code> âž” maps to <code>yoursite.com/blog/123</code> (Dynamic Route)</li>
        </ul>

        <pre style={codeStyle}>
{`// app/about/page.tsx
// You don't need to configure routes! Just create the file and export a component.

export default function AboutPage() {
  return (
    <main>
      <h1>About Us</h1>
      <p>This is rendered automatically at /about</p>
    </main>
  );
}`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 2: REACT SERVER COMPONENTS (RSC)
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>2. React Server Components (RSC)</h2>
        <p>
          This is the biggest paradigm shift in modern React. By default, <strong>every component in Next.js is a Server Component</strong>.
        </p>
        <p>
          <strong>Server Components:</strong> Render completely on the server. They send pure HTML to the browser. 
          Zero JavaScript is shipped to the client for these components, making your app insanely fast. 
          However, they <em>cannot</em> use interactivity (no <code>useState</code>, no <code>onClick</code>).
        </p>
        <p>
          <strong>Client Components:</strong> If you need interactivity, you must add <code>"use client"</code> at the 
          top of the file. This tells Next.js to ship the JS to the browser so the component can be interactive.
        </p>

        <pre style={codeStyle}>
{`// 1. A Server Component (Default)
// app/page.tsx
import InteractiveButton from './InteractiveButton';

export default function HomePage() {
  return (
    <div>
      <h1>I render instantly on the server!</h1>
      {/* We can mix Server and Client components perfectly */}
      <InteractiveButton /> 
    </div>
  );
}

// -----------------------------------------------------

// 2. A Client Component
// app/InteractiveButton.tsx
"use client"; // <--- CRITICAL: Tells Next.js this needs JS in the browser

import { useState } from 'react';

export default function InteractiveButton() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Clicks: {count}</button>;
}`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 3: DATA FETCHING
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>3. Server-Side Data Fetching</h2>
        <p>
          Say goodbye to <code>useEffect</code> for initial data fetching! 
          Because Server Components run on the server (close to your database), you can make the component itself <code>async</code> and fetch data directly.
        </p>

        <pre style={codeStyle}>
{`// app/users/page.tsx
// Notice the 'async' keyword directly on the component!

export default async function UsersPage() {
  // This fetch happens ON THE SERVER. The user's browser never sees this request!
  const res = await fetch('https://api.example.com/users', { 
    cache: 'no-store' // Tells Next.js to fetch fresh data every time
  });
  
  const users = await res.json();

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 4: SERVER ACTIONS
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>4. Server Actions (Mutations)</h2>
        <p>
          Historically, if you wanted to submit a form to a database, you had to build a separate API endpoint 
          (e.g., <code>/api/submit</code>) and call it with <code>fetch()</code>. 
          <strong>Server Actions</strong> allow you to write secure server-side functions directly in your React components.
        </p>

        <pre style={codeStyle}>
{`// app/posts/new/page.tsx

export default function NewPostPage() {
  
  // This function runs ONLY on the server!
  async function createPost(formData: FormData) {
    "use server"; // <--- Defines this as a Server Action
    
    const title = formData.get("title");
    
    // Connect to database directly here (e.g., Prisma)
    // await db.post.create({ data: { title } });
    
    console.log("Saved to database:", title);
  }

  return (
    // We pass the server action directly to the action prop of the form!
    <form action={createPost}>
      <input type="text" name="title" placeholder="Post Title" required />
      <button type="submit">Publish</button>
    </form>
  );
}`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 5: SEO & METADATA
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>5. SEO (Metadata)</h2>
        <p>Because Next.js renders on the server, generating dynamic SEO tags is incredibly easy.</p>

        <pre style={codeStyle}>
{`// app/blog/[slug]/page.tsx

// Next.js automatically looks for this exported function to generate <head> tags
export async function generateMetadata({ params }) {
  // Fetch post data based on URL parameter
  const post = await fetchPost(params.slug);
  
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      images: [post.thumbnailUrl],
    },
  };
}

export default function BlogPost({ params }) {
  return <div>Post content here...</div>;
}`}
        </pre>
      </section>

      {/* =====================================================================
          MILESTONE PROJECT: SIMULATED NEXT.JS BLOG
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>Milestone Project: Full-Stack Blog Dashboard (Simulation)</h2>
        <p>
          Since we are in a pure React environment right now, we can't run real Next.js server code. 
          However, this interactive project <em>simulates</em> the architecture of Next.js. 
          Notice how the "Server Component" fetches data instantly (mocked), and the "Client Component" 
          handles the form interactivity!
        </p>
        
        <div style={{ border: "2px solid #ccc", padding: "20px", borderRadius: "10px", backgroundColor: "#f9f9f9" }}>
          <NextJsSimulationApp />
        </div>
      </section>

    </div>
  );
}

/* ============================================================================
   LIVE INTERACTIVE COMPONENT CODE (NEXT.JS SIMULATION)
   ============================================================================ */

// Fake Database
let FAKE_DB = [
  { id: 1, title: "Why Next.js App Router is the Future", author: "Vercel Fan" },
  { id: 2, title: "React Server Components Explained", author: "React Dev" },
];

export function NextJsSimulationApp() {
  // We use standard React state to hold our mock DB so the UI updates
  const [posts, setPosts] = useState(FAKE_DB);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // --- SIMULATED SERVER ACTION ---
  // In real Next.js, this would have "use server" and run on Node.js
  const simulateServerAction_addPost = async (formData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newPost = {
          id: Date.now(),
          title: formData.get("title"),
          author: formData.get("author") || "Anonymous"
        };
        // Mutate our fake database
        FAKE_DB.push(newPost);
        resolve(newPost);
      }, 800); // Simulate network/DB delay
    });
  };

  // Function to refresh data (Simulates Next.js revalidatePath)
  const refreshData = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setPosts([...FAKE_DB]);
      setIsRefreshing(false);
    }, 400);
  };

  return (
    <div style={{ fontFamily: "sans-serif" }}>
      
      {/* --- SIMULATED SERVER COMPONENT --- */}
      <div style={{ border: "2px dashed #3b82f6", padding: "15px", marginBottom: "20px", borderRadius: "8px", background: "#eff6ff" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ background: "#3b82f6", color: "white", padding: "3px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: "bold" }}>
            Server Component (async)
          </span>
          {isRefreshing && <span style={{ fontSize: "12px", color: "#666" }}>Refetching from DB...</span>}
        </div>
        
        <h2 style={{ marginTop: "10px" }}>Latest Blog Posts</h2>
        <ul style={{ listStyleType: "none", padding: 0 }}>
          {posts.map(post => (
            <li key={post.id} style={{ background: "white", padding: "10px", marginBottom: "10px", borderRadius: "4px", border: "1px solid #bfdbfe" }}>
              <strong>{post.title}</strong>
              <div style={{ fontSize: "12px", color: "#666" }}>By {post.author}</div>
            </li>
          ))}
        </ul>
      </div>

      {/* --- SIMULATED CLIENT COMPONENT --- */}
      <div style={{ border: "2px dashed #10b981", padding: "15px", borderRadius: "8px", background: "#ecfdf5" }}>
        <span style={{ background: "#10b981", color: "white", padding: "3px 8px", borderRadius: "4px", fontSize: "12px", fontWeight: "bold" }}>
          Client Component ("use client")
        </span>
        
        <h3 style={{ marginTop: "10px" }}>Create New Post</h3>
        <p style={{ fontSize: "14px", color: "#666", marginBottom: "15px" }}>
          This component has interactivity. It uses a Simulated Server Action to save to the database.
        </p>

        <SimulatedClientForm 
          serverAction={simulateServerAction_addPost} 
          onSuccess={refreshData} 
        />
      </div>

    </div>
  );
}

// Separate component to mimic "use client" boundaries
function SimulatedClientForm({ serverAction, onSuccess }) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  // In Next.js, we could pass the action directly: <form action={serverAction}>
  // Since we are simulating, we intercept it to show loading states manually
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.target);
    
    // Call the "Server Action"
    await serverAction(formData);
    
    e.target.reset();
    setIsSubmitting(false);
    
    // Trigger "revalidatePath" simulation
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      <input 
        name="title"
        type="text" 
        placeholder="Post Title..." 
        required
        disabled={isSubmitting}
        style={{ padding: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
      />
      <input 
        name="author"
        type="text" 
        placeholder="Author Name..." 
        required
        disabled={isSubmitting}
        style={{ padding: "10px", borderRadius: "4px", border: "1px solid #ccc" }}
      />
      <button 
        type="submit" 
        disabled={isSubmitting}
        style={{ 
          padding: "10px", 
          background: isSubmitting ? "#9ca3af" : "#10b981", 
          color: "white", 
          border: "none", 
          borderRadius: "4px", 
          cursor: isSubmitting ? "not-allowed" : "pointer",
          fontWeight: "bold"
        }}
      >
        {isSubmitting ? "Saving to Database..." : "Publish Post (Server Action)"}
      </button>
    </form>
  );
}