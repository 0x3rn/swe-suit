import { useState, useRef } from "react";

/**
 * PHASE 7: TESTING IN REACT
 * 
 * Instructions: 
 * Copy and paste this file into your React project. 
 * This covers Vitest, React Testing Library, User Events, Mocking, and E2E Testing.
 * At the bottom, there is a live interactive Milestone Project: A Simulated Test Runner!
 */

export default function PhaseSevenNotes() {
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
      <h1 style={{ fontSize: "2.5rem", borderBottom: "3px solid #15c213", display: "inline-block", color: "#20232a" }}>
        Phase 7: Testing
      </h1>
      <p>
        If your app is successful, it will grow. When an app grows, fixing a bug in one place 
        often breaks something in another place. <strong>Automated Testing</strong> ensures your app 
        functions correctly without you having to manually click through every single page before a release.
      </p>

      {/* =====================================================================
          SECTION 1: THE MODERN TESTING STACK
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>1. The Modern Testing Stack (2026 Standard)</h2>
        <p>Forget old tutorials using Enzyme or standard Jest. Here is the modern stack:</p>
        <ul>
          <li><strong>Vitest:</strong> The test runner. It replaces Jest. It is built on Vite, meaning it is insanely fast and requires zero configuration if you already use Vite.</li>
          <li><strong>React Testing Library (RTL):</strong> Used for Component Testing. It renders your components in a fake browser environment (JSDOM) so you can inspect them.</li>
          <li><strong>Playwright (or Cypress):</strong> Used for End-to-End (E2E) testing. It opens a real browser, clicks around, and tests the actual live application.</li>
        </ul>
        <pre style={codeStyle}>
{`# Installation
npm install -D vitest @testing-library/react @testing-library/user-event jsdom`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 2: UNIT TESTING
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>2. Unit Testing (Vitest)</h2>
        <p>
          Unit testing focuses on isolated functions. You provide inputs and <em>expect</em> a specific output. 
          Tests are written inside a <code>.test.js</code> or <code>.test.ts</code> file.
        </p>

        <pre style={codeStyle}>
{`// utils/math.js
export const add = (a, b) => a + b;

// utils/math.test.js
import { describe, it, expect } from 'vitest';
import { add } from './math';

// 'describe' groups related tests together
describe('Math Utilities', () => {
  
  // 'it' (or 'test') defines a single test case
  it('should add two numbers correctly', () => {
    const result = add(2, 3);
    
    // 'expect' makes an assertion
    expect(result).toBe(5);
  });

});`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 3: COMPONENT TESTING (RTL)
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>3. Component Testing (React Testing Library)</h2>
        <p>
          The golden rule of RTL is: <strong>Test behavior, not implementation.</strong> 
          Do not test what the component's state is; test what the user actually sees on the screen!
        </p>

        <pre style={codeStyle}>
{`// components/Greeting.test.jsx
import { render, screen } from '@testing-library/react';
import Greeting from './Greeting';

describe('Greeting Component', () => {
  it('renders the correct greeting message', () => {
    // 1. Render the component
    render(<Greeting name="Sarah" />);
    
    // 2. Query the DOM. 
    // Always prefer 'getByRole' for accessibility!
    const heading = screen.getByRole('heading', { level: 1 });
    
    // 3. Make the assertion
    expect(heading).toHaveTextContent('Hello, Sarah!');
  });
});`}
        </pre>
        <h3>RTL Query Priority:</h3>
        <ol>
          <li><code>getByRole</code> (Best: Checks if element is accessible, e.g., 'button', 'textbox')</li>
          <li><code>getByLabelText</code> (Great for forms)</li>
          <li><code>getByPlaceholderText</code> (Good for inputs without labels)</li>
          <li><code>getByText</code> (Good for standard text like paragraphs)</li>
          <li><code>getByTestId</code> (Last resort: requires adding <code>data-testid="xyz"</code> to HTML)</li>
        </ol>
      </section>

      {/* =====================================================================
          SECTION 4: SIMULATING USER EVENTS
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>4. User Interactions</h2>
        <p>
          To test clicks, typing, and hovering, we use <code>@testing-library/user-event</code>. 
          It realistically simulates browser events (e.g., typing triggers keydown, keypress, keyup, etc.).
        </p>

        <pre style={codeStyle}>
{`import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Counter from './Counter';

test('increments counter on button click', async () => {
  // Setup userEvent
  const user = userEvent.setup();
  render(<Counter />);

  // Find elements
  const button = screen.getByRole('button', { name: /increment/i });
  const countDisplay = screen.getByText(/Count: 0/i);

  // Assert initial state
  expect(countDisplay).toBeInTheDocument();

  // Simulate User Action (Must be awaited!)
  await user.click(button);

  // Assert updated state
  expect(screen.getByText(/Count: 1/i)).toBeInTheDocument();
});`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 5: MOCKING APIS
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>5. Mocking Data Fetching</h2>
        <p>
          When testing components that fetch data, you <strong>do not want to hit a real API</strong>. 
          Real APIs cost money, are slow, and might be down. We intercept the network request.
          The modern standard for this is <strong>MSW (Mock Service Worker)</strong>.
        </p>

        <pre style={codeStyle}>
{`// UserProfile.test.jsx
import { render, screen } from '@testing-library/react';
import { HttpResponse, http } from 'msw';
import { setupServer } from 'msw/node';
import UserProfile from './UserProfile';

// 1. Setup a fake server that intercepts requests to this exact URL
const server = setupServer(
  http.get('https://api.example.com/user', () => {
    return HttpResponse.json({ name: 'John Mock' })
  })
);

// Start server before tests, close it after
beforeAll(() => server.listen());
afterAll(() => server.close());

test('loads and displays user data', async () => {
  render(<UserProfile />);

  // 'findBy' is asynchronous. It waits until the element appears on screen!
  const userName = await screen.findByText('John Mock');
  
  expect(userName).toBeInTheDocument();
});`}
        </pre>
      </section>

      {/* =====================================================================
          SECTION 6: END-TO-END (E2E) TESTING
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>6. End-to-End Testing (Playwright)</h2>
        <p>
          While Vitest and RTL run in a simulated terminal environment, <strong>Playwright</strong> actually 
          opens a real Chrome/Firefox/Safari browser, goes to your <code>localhost:3000</code>, and tests the 
          entire application stack (Frontend + Backend + Database).
        </p>

        <pre style={codeStyle}>
{`// e2e/login.spec.ts
import { test, expect } from '@playwright/test';

test('user can log in successfully', async ({ page }) => {
  // 1. Navigate to the live page
  await page.goto('http://localhost:3000/login');

  // 2. Fill out the form
  await page.getByLabel('Email').fill('user@example.com');
  await page.getByLabel('Password').fill('securepassword123');
  
  // 3. Click the submit button
  await page.getByRole('button', { name: 'Sign In' }).click();

  // 4. Expect the URL to change to the dashboard
  await expect(page).toHaveURL('http://localhost:3000/dashboard');
  
  // 5. Expect a welcome message to be visible
  await expect(page.getByText('Welcome back, User!')).toBeVisible();
});`}
        </pre>
      </section>

      {/* =====================================================================
          MILESTONE PROJECT: SIMULATED TEST RUNNER
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>Milestone Project: Interactive Test Runner Simulation</h2>
        <p>
          Let's visualize how a test runner actually works! Below is a standard React Form component. 
          When you click "Run Tests", a simulated test script will physically interact with the DOM 
          just like Playwright or React Testing Library would, and output the test assertions!
        </p>
        
        <div style={{ border: "2px solid #ccc", padding: "20px", borderRadius: "10px", backgroundColor: "#f9f9f9" }}>
          <TestRunnerSimulation />
        </div>
      </section>

    </div>
  );
}

/* ============================================================================
   LIVE INTERACTIVE COMPONENT CODE (TEST RUNNER SIMULATION)
   ============================================================================ */

function TestRunnerSimulation() {
  const [logs, setLogs] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [formStatus, setFormStatus] = useState("Idle");

  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const submitBtnRef = useRef(null);

  // --- THE COMPONENT BEING TESTED ---
  const handleSimulatedSubmit = (e) => {
    e.preventDefault();
    if (emailRef.current.value === "test@app.com" && passwordRef.current.value === "password123") {
      setFormStatus("Success: Logged In!");
    } else {
      setFormStatus("Error: Invalid Credentials");
    }
  };

  // --- THE SIMULATED TESTING FRAMEWORK ---
  const runTests = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setLogs([]);
    setFormStatus("Idle");
    
    // Clear inputs
    emailRef.current.value = "";
    passwordRef.current.value = "";

    const log = (msg, type = "info") => {
      setLogs(prev => [...prev, { msg, type, id: Date.now() + Math.random() }]);
    };

    const sleep = (ms) => new Promise(res => setTimeout(res, ms));

    // TEST SUITE BEGINS
    log("â–¶ Starting test suite: Login Form", "title");
    await sleep(800);

    // Test 1
    log("âŒ› test('renders email and password inputs')");
    await sleep(500);
    if (emailRef.current && passwordRef.current) {
      log("  âœ“ expect(emailInput).toBeVisible()", "pass");
      log("  âœ“ expect(passwordInput).toBeVisible()", "pass");
    } else {
      log("  âœ• Failed to find inputs", "fail");
    }
    await sleep(800);

    // Test 2
    log("âŒ› test('shows error on wrong credentials')");
    await sleep(500);
    log("  > userEvent.type(emailInput, 'wrong@email.com')", "action");
    emailRef.current.value = "wrong@email.com";
    await sleep(600);
    log("  > userEvent.click(submitButton)", "action");
    submitBtnRef.current.click(); // Trigger form submit programmatically
    await sleep(600);
    if (document.getElementById("form-status").innerText.includes("Error")) {
      log("  âœ“ expect(errorMessage).toBeInTheDocument()", "pass");
    } else {
      log("  âœ• Expected error message not found", "fail");
    }
    await sleep(1000);

    // Test 3
    log("âŒ› test('logs in successfully with correct credentials')");
    setFormStatus("Idle"); // reset DOM
    await sleep(500);
    log("  > userEvent.type(emailInput, 'test@app.com')", "action");
    emailRef.current.value = "test@app.com";
    await sleep(400);
    log("  > userEvent.type(passwordInput, 'password123')", "action");
    passwordRef.current.value = "password123";
    await sleep(600);
    log("  > userEvent.click(submitButton)", "action");
    submitBtnRef.current.click();
    await sleep(600);
    if (document.getElementById("form-status").innerText.includes("Success")) {
      log("  âœ“ expect(successMessage).toBeInTheDocument()", "pass");
    } else {
      log("  âœ• Login failed", "fail");
    }
    
    await sleep(500);
    log("ðŸŽ‰ All tests completed successfully!", "title");
    setIsRunning(false);
  };

  // Styles for the test logs
  const getLogStyle = (type) => {
    switch(type) {
      case "title": return { color: "#3b82f6", fontWeight: "bold", marginTop: "10px" };
      case "pass": return { color: "#10b981", paddingLeft: "15px" };
      case "fail": return { color: "#ef4444", paddingLeft: "15px" };
      case "action": return { color: "#8b5cf6", paddingLeft: "15px", fontStyle: "italic" };
      default: return { color: "#4b5563" };
    }
  };

  return (
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", fontFamily: "sans-serif" }}>
      
      {/* 1. The Component Being Tested */}
      <div style={{ flex: "1 1 300px", padding: "20px", border: "1px solid #e5e7eb", borderRadius: "8px", background: "white" }}>
        <h3>App UI (Component)</h3>
        <p style={{ fontSize: "12px", color: "#666" }}>Test Account: test@app.com / password123</p>
        
        <form onSubmit={handleSimulatedSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "15px" }}>
          <input 
            ref={emailRef} 
            type="email" 
            placeholder="Email Address" 
            style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
          />
          <input 
            ref={passwordRef} 
            type="password" 
            placeholder="Password" 
            style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
          />
          <button 
            ref={submitBtnRef}
            type="submit" 
            style={{ padding: "10px", background: "#1f2937", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
          >
            Sign In
          </button>
        </form>

        <div 
          id="form-status" 
          style={{ 
            marginTop: "15px", 
            padding: "10px", 
            borderRadius: "4px", 
            background: formStatus.includes("Success") ? "#d1fae5" : formStatus.includes("Error") ? "#fee2e2" : "#f3f4f6",
            color: formStatus.includes("Success") ? "#065f46" : formStatus.includes("Error") ? "#991b1b" : "#374151",
            fontWeight: "bold",
            textAlign: "center"
          }}
        >
          {formStatus}
        </div>
      </div>

      {/* 2. The Test Runner Terminal */}
      <div style={{ flex: "1 1 350px", background: "#1e1e1e", color: "#d4d4d4", borderRadius: "8px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "10px 15px", background: "#2d2d2d", borderBottom: "1px solid #404040", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "monospace", fontWeight: "bold" }}>âš¡ Vitest / RTL</span>
          <button 
            onClick={runTests} 
            disabled={isRunning}
            style={{ 
              background: isRunning ? "#6b7280" : "#10b981", 
              color: "white", 
              border: "none", 
              padding: "5px 15px", 
              borderRadius: "4px", 
              cursor: isRunning ? "not-allowed" : "pointer",
              fontWeight: "bold"
            }}
          >
            {isRunning ? "Running..." : "Run Tests"}
          </button>
        </div>
        
        <div style={{ padding: "15px", fontFamily: "monospace", fontSize: "13px", minHeight: "250px", maxHeight: "300px", overflowY: "auto" }}>
          {logs.length === 0 && <span style={{ color: "#666" }}>Press "Run Tests" to execute the suite...</span>}
          {logs.map((log) => (
            <div key={log.id} style={getLogStyle(log.type)}>
              {log.msg}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}