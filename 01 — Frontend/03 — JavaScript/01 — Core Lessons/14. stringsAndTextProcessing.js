/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 14 - STRINGS & TEXT PROCESSING
 * ============================================================================
 * Almost everything users see or type on the web is text (Strings): usernames,
 * emails, URLs, search queries, prices, and chat messages.
 *
 * Think of a String like a sealed glass display case holding letter tiles in a
 * row. You can look at any tile, copy a slice of tiles, or build a BRAND NEW
 * display case with changed tiles — but you can NEVER reach inside and mutate
 * an existing string in place!
 *
 * In this exhaustive guide, we cover String immutability, indexing, searching,
 * slicing, cleaning, replacing, splitting, padding, locale sorting, Unicode &
 * emoji traps, and Tagged Template Literals.
 * No external tutorials needed. Let's master Strings.
 */


// ============================================================================
// PART 1: IMMUTABILITY, LENGTH & ACCESSING CHARACTERS
// ============================================================================

const word = "JavaScript";

// 1. Strings are IMMUTABLE (cannot be changed in place)
// word[0] = "j"; // Silently ignored (or TypeError in Strict Mode)!
console.log("1. Original string stays unchanged:", word); // "JavaScript"

// 2. .length tells you how many UTF-16 code units are in the string
console.log("Length:", word.length); // 10

// 3. Accessing characters: bracket [] vs .at() (ES2022)
console.log("First char:", word[0]);      // "J"
console.log("Last char (old):", word[word.length - 1]); // "t"
console.log("Last char (.at):", word.at(-1));           // "t" (Negative indexing!)


// ============================================================================
// PART 2: SEARCHING INSIDE STRINGS
// ============================================================================

const bio = "JavaScript runs in browsers and on servers with Node.js.";

// 1. includes() -> true / false (Most common check!)
console.log("Has 'browsers'?", bio.includes("browsers")); // true
console.log("Case-sensitive!", bio.includes("BROWSERS")); // false

// 2. startsWith() & endsWith() -> Great for URLs, file names, prefixes
console.log("Starts with 'Java'?", bio.startsWith("Java")); // true
console.log("Ends with 'Node.js.'?", bio.endsWith("Node.js.")); // true

// 3. indexOf() & lastIndexOf() -> Returns position number, or -1 if missing
const sentence = "cat dog cat bird cat";
console.log("First 'cat' at:", sentence.indexOf("cat"));     // 0
console.log("Last 'cat' at:", sentence.lastIndexOf("cat"));  // 17
console.log("Missing word:", sentence.indexOf("dragon"));    // -1


// ============================================================================
// PART 3: EXTRACTING PIECES (slice vs substring)
// ============================================================================
/*
 * Always prefer .slice(start, end) — it is cleaner and supports negative numbers!
 * Remember: `end` is NOT included (just like Array.slice).
 */

const fileName = "vacation_photo.png";

console.log("slice(0, 8):", fileName.slice(0, 8));   // "vacation"
console.log("slice(9):", fileName.slice(9));         // "photo.png" (to the end)
console.log("slice(-4):", fileName.slice(-4));       // ".png" (last 4 characters!)
console.log("slice(0, -4):", fileName.slice(0, -4)); // "vacation_photo"

// substring(start, end) is older: it treats negative numbers as 0 and swaps
// start/end if start > end. Usually stick to slice().
console.log("substring(0, 8):", fileName.substring(0, 8)); // "vacation"


// ============================================================================
// PART 4: CLEANING, CASING & PADDING
// ============================================================================

// 1. Trimming whitespace (ESSENTIAL for user form inputs!)
const messyEmail = "   Somto@Example.COM  \n";
const cleanEmail = messyEmail.trim().toLowerCase();
console.log("Cleaned email:", cleanEmail); // "somto@example.com"

console.log("trimStart:", "   hi   ".trimStart()); // "hi   "
console.log("trimEnd:",   "   hi   ".trimEnd());   // "   hi"

// 2. Casing: toUpperCase() / toLowerCase()
console.log("Loud:", "hello".toUpperCase()); // "HELLO"

// 3. Padding: padStart() & padEnd()
// Perfect for formatting clock times ("09:05"), invoice IDs ("00042"), or masking cards!
const minute = "5";
console.log("Clock format:", minute.padStart(2, "0")); // "05"

const cardLast4 = "4242";
console.log("Masked card:", cardLast4.padStart(16, "*")); // "************4242"

console.log("Aligned label:", "Price".padEnd(10, ".") + "$20"); // "Price.....$20"

// 4. repeat(count) -> Repeats a string N times
console.log("Divider:", "-".repeat(20));


// ============================================================================
// PART 5: REPLACING & SPLITTING
// ============================================================================

const post = "I love cats. My cats are the best cats!";

// 1. replace() -> ONLY replaces the FIRST match (Classic beginner trap!)
console.log("replace():", post.replace("cats", "dogs"));
// "I love dogs. My cats are the best cats!"

// 2. replaceAll() (ES2021) -> Replaces EVERY match!
console.log("replaceAll():", post.replaceAll("cats", "dogs"));
// "I love dogs. My dogs are the best dogs!"

// 3. split(separator) -> Turns a String into an Array (opposite of Array.join())
const csvLine = "HTML,CSS,JavaScript,React";
const skills = csvLine.split(",");
console.log("split(','):", skills); // ["HTML", "CSS", "JavaScript", "React"]

// Optional 2nd argument limits how many items you keep:
console.log("split(',', 2):", csvLine.split(",", 2)); // ["HTML", "CSS"]


// ============================================================================
// PART 6: COMPARING STRINGS (localeCompare)
// ============================================================================
/*
 * Simple < and > compare raw character codes, so "Z" comes BEFORE "a" and
 * accented letters like "é" sort awkwardly at the end!
 * Use `localeCompare()` for human-friendly alphabetical sorting.
 */
const words = ["éclair", "apple", "Banana", "zebra"];
const sortedWords = words.toSorted((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }));
console.log("Human-sorted:", sortedWords); // ["apple", "Banana", "éclair", "zebra"]


// ============================================================================
// PART 7: UNICODE & THE EMOJI LENGTH TRAP (Under the Hood)
// ============================================================================
/*
 * JavaScript strings are stored in UTF-16 (16-bit "code units").
 * Normal letters like "A" take 1 code unit.
 * Many emojis (like "🚀") take TWO code units (a surrogate pair)!
 */
const rocket = "🚀";
console.log("'🚀'.length is:", rocket.length); // 2 (Surprise! Not 1!)

// THE FIX: Spread `[...str]` or `for...of` iterates by real Unicode code points!
console.log("Real code point count:", [..."Hi 🚀"].length); // 4 ("H", "i", " ", "🚀")

// Inspecting & creating characters by Unicode code point:
console.log("Code point of 'A':", "A".codePointAt(0));     // 65
console.log("Code point of '🚀':", "🚀".codePointAt(0));   // 128640 (0x1F680)
console.log("From code point:", String.fromCodePoint(128640)); // "🚀"

// Unicode Normalization: Two visually identical strings can have different bytes!
// e.g. "é" as 1 char (\u00E9) vs "e" + accent (\u0065\u0301)
const eComposed = "\u00E9";
const eDecomposed = "e\u0301";
console.log("Look same, equal raw?", eComposed === eDecomposed); // false!
console.log("Equal after normalize('NFC')?", eComposed.normalize("NFC") === eDecomposed.normalize("NFC")); // true!


// ============================================================================
// PART 8: TAGGED TEMPLATE LITERALS & String.raw (Pro Feature)
// ============================================================================
/*
 * You already know template literals: `Hello ${name}`.
 * A "Tagged Template" puts a FUNCTION NAME right in front of the backticks!
 * JS splits the literal into:
 *   1. `strings`: array of the static text chunks
 *   2. `...values`: all the interpolated ${...} values
 * Libraries use this to escape HTML (preventing XSS) or build safe SQL queries!
 */

function safeHtml(strings, ...values) {
    const escape = (val) =>
        String(val)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;");

    return strings.reduce((result, chunk, i) => {
        const value = i < values.length ? escape(values[i]) : "";
        return result + chunk + value;
    }, "");
}

const hackerInput = "<script>stealCookies()</script>";
const rendered = safeHtml`<p>Welcome, ${hackerInput}!</p>`;
console.log("8A. Safe Tagged Template:", rendered);
// <p>Welcome, &lt;script&gt;stealCookies()&lt;/script&gt;!</p>

// Built-in tag: String.raw -> Ignores escape characters like \n or \t!
// Super handy for Windows file paths or Regular Expressions!
const windowsPath = String.raw`C:\Users\newFolder\test.js`;
console.log("8B. String.raw path:", windowsPath);


/**
 * ============================================================================
 * SUMMARY OF TOPIC 14
 * ============================================================================
 * 1. IMMUTABLE: Strings can never be edited in place; methods return new strings.
 * 2. SEARCHING: includes(), startsWith(), endsWith(), indexOf(), lastIndexOf().
 * 3. SLICING: Always prefer slice(start, end) — supports negative indices.
 * 4. CLEANING: trim(), toLowerCase(), padStart(), padEnd(), repeat().
 * 5. REPLACING: replace() only hits the FIRST match; use replaceAll() for all!
 * 6. SPLITTING: split() turns a String into an Array.
 * 7. UNICODE: .length counts UTF-16 units (emojis = 2). Spread [...str] or use
 *    codePointAt()/normalize('NFC') when Unicode accuracy matters.
 * 8. TAGGED TEMPLATES: fn`text ${val}` powers safe HTML/SQL escaping & String.raw.
 */
