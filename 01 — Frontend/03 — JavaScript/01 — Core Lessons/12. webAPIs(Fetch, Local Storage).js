/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 12 - WEB APIs (Fetch & Local Storage)
 * ============================================================================
 * JavaScript itself is just a language (variables, loops, functions). But when 
 * it runs inside a browser, the browser gives it a massive toolbox of extra 
 * superpowers called Web APIs (Application Programming Interfaces).
 * 
 * In this exhaustive guide, we will cover the Web Storage API (Local and 
 * Session storage), the JSON data format, and the modern Fetch API for HTTP 
 * Networking (GET, POST, URL Parameters, and the dreaded "Fetch Error Trap").
 * 
 * No external tutorials needed. Let's connect your code to the outside world.
 */


// ============================================================================
// PART 1: WEB STORAGE API (The Browser's Backpack)
// ============================================================================
/*
 * Web Storage allows you to save Key-Value pairs directly inside the user's browser.
 * There are two types, and they have the EXACT same methods:
 * 1. localStorage: Persistent. Survives even if the computer is turned off.
 * 2. sessionStorage: Temporary. Erased the moment the user closes the tab.
 */

// ---------------------------------------------------------
// 1A. Saving Data (.setItem)
// ---------------------------------------------------------
// Arguments: (keyName, value). 
// IMPORTANT: Web Storage CAN ONLY STORE STRINGS! (We will solve this in Part 2)

localStorage.setItem("username", "Alice123");
localStorage.setItem("theme", "dark");
sessionStorage.setItem("cartCount", "3"); // Will be deleted on tab close

// ---------------------------------------------------------
// 1B. Reading Data (.getItem)
// ---------------------------------------------------------
// If the key exists, it returns the string. If it doesn't, it returns `null`.

const savedTheme = localStorage.getItem("theme");
console.log(`Current Theme: ${savedTheme}`); // Output: Current Theme: dark

// ---------------------------------------------------------
// 1C. Removing Data (.removeItem & .clear)
// ---------------------------------------------------------

// Delete one specific item:
localStorage.removeItem("theme");

// Delete EVERYTHING in this website's local storage (Use with extreme caution!):
// localStorage.clear();


// ============================================================================
// PART 2: THE JSON TRAP (Serializing Complex Data)
// ============================================================================
/*
 * Because localStorage ONLY accepts strings, what happens if we try to save 
 * an Array or an Object? JavaScript panics and converts it to "[object Object]".
 * Your data gets completely destroyed.
 */

const userProfile = { name: "Bob", level: 42, inventory: ["Sword", "Shield"] };

// THE BUG: localStorage.setItem("user", userProfile); -> Saves as "[object Object]"

// ---------------------------------------------------------
// THE FIX: JSON (JavaScript Object Notation)
// ---------------------------------------------------------
// JSON is a universal text format. We must convert our Object into a JSON String 
// before saving, and parse it back into an Object after loading.

// STEP 1: Stringify (Object -> String)
const profileString = JSON.stringify(userProfile);
localStorage.setItem("savedGame", profileString);
// Now it is safely stored as text: '{"name":"Bob","level":42,"inventory":["Sword","Shield"]}'

// STEP 2: Parse (String -> Object)
const retrievedData = localStorage.getItem("savedGame");

// PRO TIP: Always check if the data exists before parsing, and use try/catch 
// in case the data got corrupted!
if (retrievedData) {
    try {
        const parsedProfile = JSON.parse(retrievedData);
        console.log("Restored Object:", parsedProfile);
        console.log(`Welcome back, ${parsedProfile.name}! Level: ${parsedProfile.level}`);
    } catch (error) {
        console.log("Error parsing saved data!", error);
    }
}


// ============================================================================
// PART 3: THE FETCH API (Talking to the Internet)
// ============================================================================
/*
 * The fetch() API allows JavaScript to send HTTP requests to other servers 
 * across the internet to get or save data. 
 * Because internet speed varies, fetch() is ASYNCHRONOUS. It returns a Promise.
 */

// ---------------------------------------------------------
// 3A. A Basic GET Request (Asking for data)
// ---------------------------------------------------------
// We will use JSONPlaceholder, a free fake API for testing.

async function fetchUserData() {
    console.log("\n--- Starting Fetch Request ---");
    
    try {
        // 1. Send the request. 'await' pauses until the server responds.
        const response = await fetch("https://jsonplaceholder.typicode.com/users/1");

        // 2. THE FETCH TRAP (CRITICAL!)
        // fetch() ONLY throws a native error if your internet disconnects. 
        // If the server returns a 404 (Not Found) or 500 (Server Crash), 
        // fetch() considers that a "successful connection" and will NOT trigger 
        // the catch block! We MUST manually check `response.ok`.
        if (!response.ok) {
            throw new Error(`HTTP Error! Status: ${response.status}`); // Forces it to the catch block
        }

        // 3. The server replied, but the data is locked in a raw data stream.
        // We must use .json() to parse the stream into a JS Object. (This also takes time!)
        const userData = await response.json();

        // 4. Use the data!
        console.log(`Success! User Name: ${userData.name}`);
        console.log(`Email: ${userData.email}`);

    } catch (error) {
        console.log("Fetch failed:", error.message);
    }
}

fetchUserData();


// ============================================================================
// PART 4: POST REQUESTS (Sending data to the Server)
// ============================================================================
/*
 * By default, fetch() makes a "GET" request. To create an account, post a tweet, 
 * or submit a form, we must make a "POST" request and pass a Configuration Object.
 */

async function createNewPost() {
    // 1. Prepare the data
    const newPost = {
        title: "My Awesome Post",
        body: "This is the content of my post.",
        userId: 1
    };

    try {
        // 2. Add the Configuration Object as the second argument
        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST", // Tell the server we are sending data
            headers: {
                // We MUST tell the server what format the data is in
                "Content-Type": "application/json" 
            },
            // We MUST stringify our JS object before sending it across the web
            body: JSON.stringify(newPost) 
        });

        if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

        // 3. The server usually replies with the created object (including a new ID)
        const reply = await response.json();
        
        console.log("\n--- POST Request Successful ---");
        console.log("Server created the post and assigned ID:", reply.id);

    } catch (error) {
        console.log("Could not create post:", error.message);
    }
}

createNewPost();


// ============================================================================
// PART 5: ADVANCED FETCHING (Query Parameters & URL Builder)
// ============================================================================
/*
 * Often, you need to add "Query Parameters" to a URL to filter data.
 * Example: https://api.website.com/search?category=shoes&sort=price
 * 
 * Instead of manually typing "?" and "&" and risking typos, modern JS gives us 
 * the 'URL' object to build safe, perfect links automatically!
 */

function buildAndFetch() {
    // Create a base URL
    const myUrl = new URL("https://jsonplaceholder.typicode.com/comments");
    
    // Add query parameters safely
    myUrl.searchParams.append("postId", "1"); // Only get comments for Post #1
    
    console.log(`\nAuto-Generated URL: ${myUrl.toString()}`);
    // Output: https://jsonplaceholder.typicode.com/comments?postId=1
    
    // Now you can pass myUrl directly into fetch(myUrl)!
}

buildAndFetch();


/**
 * ============================================================================
 * SUMMARY OF TOPIC 12
 * ============================================================================
 * 1. WEB STORAGE: localStorage (permanent) vs sessionStorage (temporary).
 * 2. STORAGE METHODS: .setItem(), .getItem(), .removeItem(), .clear().
 * 3. JSON TRAP: Storage only takes Strings. Use JSON.stringify() to save Objects,
 *    and JSON.parse() to load them back.
 * 4. FETCH API (GET): fetch("url") -> await res.json() -> Use Data.
 * 5. THE FETCH TRAP: Always check `if (!response.ok)` because fetch does not 
 *    throw errors for 404/500 HTTP status codes!
 * 6. FETCH API (POST): Requires a config object with method, headers, and body.
 * 7. URL BUILDER: Use `new URL()` and `.searchParams.append()` for clean URLs.
 * 
 * You have successfully connected your JavaScript to the rest of the world.
 * You are now equipped to build massive, interactive, data-driven applications!
 * 
 * Whenever you are ready, paste your notes for the FINAL TOPIC: 
 * Topic 13: Modules (Organizing your code).
 */