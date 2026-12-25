import { useState } from "react";

/**
 * PHASE 6: META-FRAMEWORKS AND NEXT.JS
 *
 * Scope: file-based routing, server and client components, data fetching in
 * server components, server actions, metadata, and a simulated blog dashboard.
 * Next.js is one meta-framework; the concepts apply to comparable frameworks.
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
        Plain client-side React sends an empty page plus a JavaScript bundle and builds
        the UI in the browser. Meta-frameworks like <strong>Next.js</strong> add
        server rendering, static generation, file-based routing, and built-in data
        fetching so pages appear faster and ship less JS.
      </p>

      {/* =====================================================================
          SECTION 1: THE APP ROUTER & FILE-BASED ROUTING
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>1. File-based routing</h2>
        <p>
          With the App Router, your folder structure inside <code>app/</code> defines
          your URLs. Adding a <code>page.tsx</code> file makes that folder a live page,
          and wrapping a folder name in brackets (<code>[id]</code>) captures a
          variable piece of the URL.
        </p>

        <h3>1.1 Route files</h3>
        <ul>
          <li><code>app/page.tsx</code> maps to <code>/</code></li>
          <li><code>app/about/page.tsx</code> maps to <code>/about</code></li>
          <li><code>app/blog/[id]/page.tsx</code> maps to <code>/blog/123</code> and receives params.id</li>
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
        <h2>2. Server and client components</h2>
        <p>
          In Next.js App Router, every component is a <strong>Server Component</strong>{" "}
          by default. Choosing Server vs. Client decides where the component runs and
          which features it can use.
        </p>

        <h3>2.1 Server components</h3>
        <p>
          A Server Component runs strictly on the server and ships zero component code
          to the browser. It can query databases or read secrets directly, but cannot
          use <code>useState</code>, <code>useEffect</code>, click handlers, or browser
          APIs like <code>window</code>.
        </p>

        <h3>2.2 Client components</h3>
        <p>
          Add <code>"use client"</code> at the top of a file to run it (and everything
          it imports) in the browser so state, effects, and event handlers work. A
          Server Component can render a Client Component; a Client Component cannot
          import a Server Component directly, though it can receive one as a prop (like{" "}
          <code>children</code>).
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
        <h2>3. Data fetching in server components</h2>
        <p>
          Server Components can be marked <code>async</code> and <code>await</code>{" "}
          data right inside the component body—no <code>useEffect</code> loading dance
          needed for initial data. Always choose the caching option that fits how fresh
          the data must be, and check authentication and permissions before returning
          private data.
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
        <h2>4. Server actions</h2>
        <p>
          A <strong>Server Action</strong> is an async function marked with{" "}
          <code>"use server"</code> that runs on the server when a form submits or a
          client button calls it. It saves you from writing boilerplate API routes, but
          remember it is still a public HTTP endpoint—always check who is calling,
          verify they are allowed to make the change, and validate the input.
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
        <h2>5. Metadata</h2>
        <p>
          Because the server builds HTML before sending it, search engines and link
          previews see your page's title and description right away. Export a static{" "}
          <code>metadata</code> object or an async <code>generateMetadata()</code>{" "}
          function from your route file.
        </p>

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
        <h2>6. Project: blog dashboard simulation</h2>
        <p>
          Because real Next.js server code cannot run inside this static browser lesson,
          this widget simulates the architecture: a Server-style post list paired with
          a Client form that triggers a delayed mock Server Action.
        </p>
        
        <div style={{ border: "2px solid #ccc", padding: "20px", borderRadius: "10px", backgroundColor: "#f9f9f9" }}>
          <NextJsSimulationApp />
        </div>
      </section>

      <section style={sectionStyle}>
        <h2>7. References</h2>
        <ul>
          <li>Next.js: App Router — https://nextjs.org/docs/app</li>
          <li>Next.js: server components — https://nextjs.org/docs/app/building-your-application/rendering/server-components</li>
          <li>Next.js: data fetching — https://nextjs.org/docs/app/building-your-application/data-fetching</li>
          <li>Next.js: server actions — https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations</li>
          <li>Next.js: metadata — https://nextjs.org/docs/app/building-your-application/optimizing/metadata</li>
        </ul>
      </section>

      <section>
        <h2>8. Review questions</h2>
        <ol>
          <li>How does the App Router derive a route from the file tree?</li>
          <li>What can a server component not use, and why?</li>
          <li>What does the "use client" directive change about bundling and execution?</li>
          <li>Why must a server action still validate and authorize input?</li>
          <li>When is a server component the wrong place to fetch data?</li>
          <li>What does generateMetadata return, and why does server rendering help metadata?</li>
        </ol>
      </section>

    </div>
  );
}

/* ============================================================================
   LIVE PROJECT COMPONENT (Next.js simulation)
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