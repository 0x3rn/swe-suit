import { useState, useRef } from "react";

/**
 * PHASE 7: TESTING REACT APPLICATIONS
 *
 * Scope: the test stack, unit tests, component tests with React Testing
 * Library, user-event interactions, network mocking, end-to-end tests, and a
 * live test-runner simulation.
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
        Automated tests let you double-check that your app still works after every edit
        instead of clicking through every screen by hand. They won't catch every design
        flaw, but they catch regressions fast before you ship.
      </p>

      {/* =====================================================================
          SECTION 1: THE MODERN TESTING STACK
      ====================================================================== */}
      <section style={sectionStyle}>
        <h2>1. Testing stack</h2>
        <p>Each layer answers a different question, and the layers complement each other:</p>
        <ul>
          <li><strong>Vitest:</strong> the test runner. It integrates with Vite and runs tests in Node.js or a browser-like environment.</li>
          <li><strong>React Testing Library:</strong> renders components into a DOM environment (jsdom) and queries them the way a user would.</li>
          <li><strong>Playwright or Cypress:</strong> drives a real browser against a running application for end-to-end tests.</li>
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
        <h2>2. Unit tests</h2>
        <p>
          A unit test checks one small function in isolation: feed it known inputs and
          verify the output (often summarized as <strong>Arrange, Act, Assert</strong>).
          Vitest automatically picks up files named <code>*.test.js</code> or{" "}
          <code>*.test.ts</code>.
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
        <h2>3. Component tests</h2>
        <p>
          <strong>React Testing Library</strong> focuses on what a real user sees and
          does, not your component's internal state variable names. Render the
          component, find elements by their visible role or label, interact with them,
          and check what shows up on screen.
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
        <h3>3.1 Query priority</h3>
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
        <h2>4. User interactions</h2>
        <p>
          <code>@testing-library/user-event</code> replays real browser events—typing
          fires keydown, input, and keyup just like a human keyboard. Every interaction
          returns a Promise, so always put <code>await</code> in front of it so React
          finishes updating before your assertion runs.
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
        <h2>5. Mocking network requests</h2>
        <p>
          Tests should never break because a live third-party server went down or is
          slow. <strong>Mock Service Worker (MSW)</strong> intercepts HTTP requests at
          the network boundary, so your component runs its real <code>fetch()</code>{" "}
          code and still receives predictable fake JSON back.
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
        <h2>6. End-to-end tests</h2>
        <p>
          An <strong>end-to-end (E2E)</strong> test opens a real browser (Chromium,
          Firefox, or WebKit) against your running app to verify the frontend, API, and
          database together. Because E2E tests are slower than unit tests, focus them
          on critical journeys like sign-up, login, and checkout.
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
        <h2>7. Project: test-runner simulation</h2>
        <p>
          Click <strong>Run Tests</strong> below to watch a simulated test runner fill
          in the login form, submit invalid and valid credentials, and report each
          assertion live.
        </p>
        
        <div style={{ border: "2px solid #ccc", padding: "20px", borderRadius: "10px", backgroundColor: "#f9f9f9" }}>
          <TestRunnerSimulation />
        </div>
      </section>

      <section style={sectionStyle}>
        <h2>8. References</h2>
        <ul>
          <li>Vitest — https://vitest.dev/</li>
          <li>React Testing Library — https://testing-library.com/docs/react-testing-library/intro/</li>
          <li>user-event — https://testing-library.com/docs/user-event/intro</li>
          <li>Mock Service Worker — https://mswjs.io/</li>
          <li>Playwright — https://playwright.dev/</li>
        </ul>
      </section>

      <section>
        <h2>9. Review questions</h2>
        <ol>
          <li>What does each testing layer (unit, component, end-to-end) verify?</li>
          <li>Why should component tests assert on visible behavior rather than internal state?</li>
          <li>Why should getByRole be preferred over getByTestId?</li>
          <li>Why must user-event interactions be awaited?</li>
          <li>What advantage does a request-level mock have over replacing fetch in the component?</li>
          <li>When is an end-to-end test worth its cost?</li>
          <li>What does findByText add over getByText?</li>
        </ol>
      </section>

    </div>
  );
}

/* ============================================================================
   LIVE PROJECT COMPONENT (test-runner simulation)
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
    log("Starting test suite: Login Form", "title");
    await sleep(800);

    // Test 1
    log("test('renders email and password inputs')");
    await sleep(500);
    if (emailRef.current && passwordRef.current) {
      log("  PASS expect(emailInput).toBeVisible()", "pass");
      log("  PASS expect(passwordInput).toBeVisible()", "pass");
    } else {
      log("  FAIL Failed to find inputs", "fail");
    }
    await sleep(800);

    // Test 2
    log("test('shows error on wrong credentials')");
    await sleep(500);
    log("  > userEvent.type(emailInput, 'wrong@email.com')", "action");
    emailRef.current.value = "wrong@email.com";
    await sleep(600);
    log("  > userEvent.click(submitButton)", "action");
    submitBtnRef.current.click(); // Trigger form submit programmatically
    await sleep(600);
    if (document.getElementById("form-status").innerText.includes("Error")) {
      log("  PASS expect(errorMessage).toBeInTheDocument()", "pass");
    } else {
      log("  FAIL Expected error message not found", "fail");
    }
    await sleep(1000);

    // Test 3
    log("test('logs in successfully with correct credentials')");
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
      log("  PASS expect(successMessage).toBeInTheDocument()", "pass");
    } else {
      log("  FAIL Login failed", "fail");
    }
    
    await sleep(500);
    log("All tests completed.", "title");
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
          <span style={{ fontFamily: "monospace", fontWeight: "bold" }}>Vitest / RTL</span>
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