/**
 * JAVASCRIPT LESSON 12: BROWSER STORAGE AND NETWORK APIS
 *
 * Scope: Web Storage, JSON serialization, the fetch API for GET and POST
 * requests, URL construction, response handling, CORS, timeouts, and storage
 * security. Examples are written as functions so they can be run on demand.
 */

// ============================================================================
// 1. Web Storage
// ============================================================================

/*
 * localStorage and sessionStorage synchronously store string key-value pairs
 * scoped to an origin. localStorage persists across sessions; sessionStorage is
 * cleared when the tab's session ends. Values are converted to strings on write.
 * Storage is shared by every script on the origin and is readable by any
 * successful XSS payload.
 */

// ---------------------------------------------------------
// 1.1 Writing and reading
// ---------------------------------------------------------

localStorage.setItem("username", "Alice123");
localStorage.setItem("theme", "dark");
sessionStorage.setItem("cartCount", "3");

const savedTheme = localStorage.getItem("theme");
console.log(savedTheme); // Output: dark

// A missing key returns null, which is distinct from the string "null".
console.log(localStorage.getItem("missing")); // Output: null

// ---------------------------------------------------------
// 1.2 Removing and clearing
// ---------------------------------------------------------

localStorage.removeItem("theme");

// clear() removes every key for the origin, including keys written by other
// scripts on the same origin.
// localStorage.clear();

// ---------------------------------------------------------
// 1.3 Constraints and errors
// ---------------------------------------------------------
// Storage is string-only: setItem(name, object) stores "[object Object]".
// Quotas vary by browser and origin; exceeding the quota throws a
// QuotaExceededError. Access can also throw SecurityError when storage is
// blocked (for example, third-party context or disabled cookies).

const userProfile = { name: "Bob", level: 42, inventory: ["Sword", "Shield"] };
localStorage.setItem("brokenProfile", userProfile);
console.log(localStorage.getItem("brokenProfile")); // Output: [object Object]

// The storage event fires on other documents of the same origin when a value
// changes. It does not fire in the document that made the change.
window.addEventListener("storage", (event) => {
    console.log(event.key, event.oldValue, event.newValue);
});

// Security: storage is not encrypted and is accessible to JavaScript.
// Do not store access tokens, session identifiers, or personal data.

// ============================================================================
// 2. JSON serialization
// ============================================================================

/*
 * JSON.stringify produces a JSON text from a value. JSON.parse parses text into
 * a value. JSON is a data format, not an executable format; do not evaluate it
 * with eval or Function.
 */

// ---------------------------------------------------------
// 2.1 Writing and restoring structured data
// ---------------------------------------------------------

const savedGame = { name: "Bob", level: 42, inventory: ["Sword", "Shield"] };

const profileText = JSON.stringify(savedGame);
localStorage.setItem("savedGame", profileText);
console.log(profileText); // Output: {"name":"Bob","level":42,"inventory":["Sword","Shield"]}

const stored = localStorage.getItem("savedGame");
if (stored !== null) {
    try {
        const profile = JSON.parse(stored);
        console.log(profile.name, profile.level); // Output: Bob 42
    } catch (error) {
        console.log("Stored value is not valid JSON:", error.name);
    }
}

// ---------------------------------------------------------
// 2.2 Serialization limits
// ---------------------------------------------------------
// stringify omits undefined values and functions from objects, converts them
// to null inside arrays, throws on BigInt and on circular references, and uses
// toJSON when present. parse throws SyntaxError for invalid input.

console.log(JSON.stringify({ a: undefined, b: () => {}, c: 1 })); // Output: {"c":1}
console.log(JSON.stringify([undefined, () => {}])); // Output: [null,null]

try {
    JSON.parse("{ invalid");
} catch (error) {
    console.log(error.name); // Output: SyntaxError
}

// ============================================================================
// 3. fetch: GET requests
// ============================================================================

/*
 * fetch returns a promise for a Response. The promise fulfills for any HTTP
 * response, including 4xx and 5xx, and rejects only for network failures and
 * aborts. Check response.ok or response.status before reading the body.
 * response.json() reads and parses the body as JSON and itself returns a
 * promise.
 */

async function fetchUser() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users/1");

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        console.log(data.name, data.email);
    } catch (error) {
        console.log("Request failed:", error.message);
    }
}

// fetchUser();

// ---------------------------------------------------------
// 3.1 Response body formats
// ---------------------------------------------------------
// The body can be read once. Choose json, text, blob, or arrayBuffer according
// to the content type. response.body exposes a ReadableStream for large
// payloads.

async function readText(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.text();
}

// ============================================================================
// 4. fetch: POST requests
// ============================================================================

/*
 * A POST request supplies method, headers, and body. The Content-Type header
 * must match the body encoding; a JSON body uses application/json and
 * JSON.stringify. Cross-origin application/json requests trigger a CORS
 * preflight.
 */

async function createPost() {
    const post = {
        title: "Example post",
        body: "Content",
        userId: 1,
    };

    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(post),
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const created = await response.json();
        console.log(created.id);
    } catch (error) {
        console.log("Create failed:", error.message);
    }
}

// createPost();

// Other methods follow the same pattern: PUT and PATCH for updates, DELETE for
// removal. The server defines which methods and status codes are supported.

// ============================================================================
// 5. URLs and query parameters
// ============================================================================

/*
 * URL parses, builds, and encodes URLs. URLSearchParams handles
 * application/x-www-form-urlencoded data. Both encode reserved characters,
 * which prevents malformed query strings.
 */

function buildUrl() {
    const url = new URL("https://jsonplaceholder.typicode.com/comments");
    url.searchParams.append("postId", "1");
    url.searchParams.append("_limit", "5");
    console.log(url.toString());
    // Output: https://jsonplaceholder.typicode.com/comments?postId=1&_limit=5
    return url;
}

const requestUrl = buildUrl();

// Search parameters also accept arrays and objects through set and append.

// ============================================================================
// 6. fetch limitations and operational concerns
// ============================================================================

/*
 * CORS: a cross-origin response is readable only if the server sends matching
 * Access-Control-Allow-Origin headers. The request may still reach the server.
 * Timeouts: fetch has no default timeout. Use AbortSignal.timeout(ms) or an
 * AbortController. Credentials: cookies are omitted from cross-origin requests
 * unless credentials: "include" is set and the server allows it. Caching:
 * fetch uses the HTTP cache by default; pass cache: "no-store" to bypass it.
 */

async function fetchWithTimeout(url) {
    try {
        const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
        return await response.json();
    } catch (error) {
        if (error.name === "AbortError" || error.name === "TimeoutError") {
            return null;
        }
        throw error;
    }
}

// AbortSignal.timeout is supported in current browsers and Node.js. The signal
// property can also be used with AbortController for user-initiated aborts.

// ============================================================================
// 7. Common errors and edge cases
// ============================================================================

/*
 * 1. Assuming fetch rejects on 404 or 500; check response.ok.
 * 2. Storing objects directly in Web Storage; the value becomes "[object
 *    Object]".
 * 3. Parsing storage data without a null check or try/catch.
 * 4. Storing tokens or personal data in localStorage; XSS can read it.
 * 5. Reading the same response body twice; the stream can be consumed once.
 * 6. Forgetting JSON.stringify or the Content-Type header on POST.
 * 7. Treating CORS failures as server errors; the browser blocks the response,
 *    not the request.
 * 8. Relying on fetch without a timeout; a pending request can hang.
 * 9. Assuming sessionStorage is shared between tabs; each tab has its own
 *    session storage.
 * 10. Using JSON.parse on untrusted text without handling SyntaxError.
 */

// ============================================================================
// 8. References
// ============================================================================

/*
 * MDN: Window.localStorage
 * https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
 *
 * MDN: Window.sessionStorage
 * https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage
 *
 * MDN: JSON
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON
 *
 * MDN: Using the Fetch API
 * https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
 *
 * MDN: Response
 * https://developer.mozilla.org/en-US/docs/Web/API/Response
 *
 * MDN: URL
 * https://developer.mozilla.org/en-US/docs/Web/API/URL
 *
 * WHATWG Fetch Standard
 * https://fetch.spec.whatwg.org/
 *
 * RFC 9110: HTTP Semantics
 * https://www.rfc-editor.org/rfc/rfc9110
 */

// ============================================================================
// 9. Review questions
// ============================================================================

/*
 * 1. What is the difference between localStorage and sessionStorage in scope
 *    and lifetime?
 * 2. Why does storing an object with setItem not preserve its structure?
 * 3. Which JSON values are omitted or converted by JSON.stringify, and which
 *    value throws?
 * 4. Why does fetch not reject on a 404 response, and what check is required?
 * 5. What must be set for a JSON POST request to be accepted by a server?
 * 6. What does CORS control, and why is a blocked response not a failed
 *    request?
 * 7. How is a timeout applied to fetch?
 * 8. Why is localStorage unsuitable for access tokens?
 */
