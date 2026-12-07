/**
 * JAVASCRIPT LESSON 14: STRINGS AND TEXT PROCESSING
 *
 * Scope: immutability and indexing, searching, slicing, casing and padding,
 * replacement and splitting, locale comparison, Unicode handling, and tagged
 * templates. Methods are described with their string and regular expression
 * forms where they differ.
 */

// ============================================================================
// 1. Immutability, length, and indexing
// ============================================================================

/*
 * A string is an immutable sequence of UTF-16 code units. Methods return new
 * strings; they never modify the original. Indexing uses bracket notation or
 * at(), which accepts negative indices.
 */

const word = "JavaScript";

// Assignment to an index is ignored in sloppy mode and throws a TypeError in
// strict mode.
// word[0] = "j";

console.log(word); // Output: JavaScript
console.log(word.length); // Output: 10

console.log(word[0]); // Output: J
console.log(word[word.length - 1]); // Output: t
console.log(word.at(-1)); // Output: t
console.log(word.at(-2)); // Output: p

// codePointAt returns the Unicode code point at a position, which is not the
// same as the UTF-16 code unit when the character is outside the Basic
// Multilingual Plane.
console.log("A".codePointAt(0)); // Output: 65
console.log("🚀".codePointAt(0)); // Output: 128640
console.log(String.fromCodePoint(128640)); // Output: 🚀

// ============================================================================
// 2. Searching
// ============================================================================

/*
 * includes, startsWith, and endsWith return booleans. indexOf and lastIndexOf
 * return a position or -1. All string searches are case-sensitive unless the
 * string is normalized or case is folded explicitly.
 */

const bio = "JavaScript runs in browsers and on servers with Node.js.";

console.log(bio.includes("browsers")); // Output: true
console.log(bio.includes("BROWSERS")); // Output: false
console.log(bio.startsWith("JavaScript")); // Output: true
console.log(bio.endsWith("Node.js.")); // Output: true

const sentence = "cat dog cat bird cat";
console.log(sentence.indexOf("cat")); // Output: 0
console.log(sentence.lastIndexOf("cat")); // Output: 17
console.log(sentence.indexOf("dragon")); // Output: -1

// indexOf accepts a second argument for the starting position. includes does
// not accept a start position; slice the string first when needed.

// ============================================================================
// 3. Extracting substrings
// ============================================================================

/*
 * slice(start, end) copies from start up to, but excluding, end. Negative
 * indices count from the end. substring(start, end) treats negative values as
 * 0 and swaps the arguments when start > end. substr is deprecated.
 */

const fileName = "vacation_photo.png";

console.log(fileName.slice(0, 8)); // Output: vacation
console.log(fileName.slice(9)); // Output: photo.png
console.log(fileName.slice(-4)); // Output: .png
console.log(fileName.slice(0, -4)); // Output: vacation_photo

console.log(fileName.substring(0, 8)); // Output: vacation
console.log(fileName.substring(8, 0)); // Output: vacation (arguments swapped)
console.log(fileName.substring(-4)); // Output: vacation_photo.png (negative becomes 0)

// ============================================================================
// 4. Case, whitespace, padding, and repetition
// ============================================================================

/*
 * toLowerCase and toUpperCase are locale-independent. Use toLocaleLowerCase
 * and toLocaleUpperCase when language rules matter. trim removes whitespace
 * from both ends; trimStart and trimEnd remove one side.
 */

const messyEmail = "   Somto@Example.COM  \n";
console.log(messyEmail.trim().toLowerCase()); // Output: somto@example.com

console.log("   value   ".trimStart()); // Output: "value   "
console.log("   value   ".trimEnd()); // Output: "   value"

console.log("hello".toUpperCase()); // Output: HELLO

// padStart and padEnd add characters until the target length is reached.
console.log("5".padStart(2, "0")); // Output: 05
console.log("4242".padStart(16, "*")); // Output: ************4242
console.log("Price".padEnd(10, ".") + "$20"); // Output: Price.....$20

// repeat takes a non-negative finite count and throws RangeError otherwise.
console.log("-".repeat(20)); // Output: --------------------

// ============================================================================
// 5. Replacing and splitting
// ============================================================================

/*
 * replace(pattern, replacement) replaces the first match of a string pattern;
 * with a global regular expression it replaces all matches. replaceAll replaces
 * every match of a string pattern or of a global regular expression and throws
 * a TypeError for a non-global regular expression.
 */

const post = "I love cats. My cats are the best cats!";

console.log(post.replace("cats", "dogs"));
// Output: I love dogs. My cats are the best cats!

console.log(post.replaceAll("cats", "dogs"));
// Output: I love dogs. My dogs are the best dogs!

console.log(post.replace(/cats/g, "dogs"));
// Output: I love dogs. My dogs are the best dogs!

// A replacement function receives the match and capture groups.
console.log("a1b2".replace(/\d/g, (digit) => `{${digit}}`)); // Output: a{1}b{2}

// split converts a string into an array. The separator may be a string or a
// regular expression; the limit argument caps the number of elements.
const skills = "HTML,CSS,JavaScript,React".split(",");
console.log(skills); // Output: [ 'HTML', 'CSS', 'JavaScript', 'React' ]
console.log("HTML,CSS,JavaScript".split(",", 2)); // Output: [ 'HTML', 'CSS' ]

// ============================================================================
// 6. Locale comparison and sorting
// ============================================================================

/*
 * Relational operators compare UTF-16 code units, so uppercase letters sort
 * before lowercase and accented characters sort poorly. localeCompare compares
 * strings according to a locale's collation rules. Intl.Collator constructs a
 * reusable comparator.
 */

const words = ["éclair", "apple", "Banana", "zebra"];
const sorted = [...words].sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }));
console.log(sorted); // Output: [ 'apple', 'Banana', 'éclair', 'zebra' ]

const collator = new Intl.Collator("en", { sensitivity: "base" });
console.log(["b", "A", "c"].sort(collator.compare)); // Output: [ 'A', 'b', 'c' ]

// ============================================================================
// 7. Unicode handling
// ============================================================================

/*
 * String length and indexing operate on UTF-16 code units. Characters outside
 * the Basic Multilingual Plane (including most emoji) occupy two code units, so
 * length and index positions do not match user-perceived characters. User
 * perceived characters are grapheme clusters, which may combine several code
 * points.
 */

console.log("🚀".length); // Output: 2
console.log([..."🚀"].length); // Output: 1

// for...of and spread iterate by code point:
console.log([..."Hi 🚀"]); // Output: [ 'H', 'i', ' ', '🚀' ]

// Normalization: the same visible character can have different code points.
const composed = "\u00E9"; // é as one code point
const decomposed = "e\u0301"; // e plus combining acute accent
console.log(composed === decomposed); // Output: false
console.log(composed.normalize("NFC") === decomposed.normalize("NFC")); // Output: true

// Grapheme cluster segmentation requires Intl.Segmenter. Code point iteration
// is not sufficient for family emoji or flags, which combine several code
// points.
const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });
console.log([...segmenter.segment("a👨‍👩‍👧b")].map((part) => part.segment));
// Output: [ 'a', '👨‍👩‍👧', 'b' ]

// ============================================================================
// 8. Tagged templates and String.raw
// ============================================================================

/*
 * A tagged template calls a function with the literal parts and the evaluated
 * expressions. The function controls how the parts are combined. String.raw is
 * a built-in tag that preserves backslashes.
 */

function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

function safeHtml(strings, ...values) {
    return strings.reduce((result, part, index) => {
        const value = index < values.length ? escapeHtml(values[index]) : "";
        return result + part + value;
    }, "");
}

const input = "<script>alert(1)</script>";
console.log(safeHtml`<p>${input}</p>`);
// Output: <p>&lt;script&gt;alert(1)&lt;/script&gt;</p>

// Contextual escaping: HTML text, attribute values, URLs, and script contexts
// require different escaping rules. A single escape function is not sufficient
// for all contexts; use a dedicated sanitizer for untrusted HTML.

console.log(String.raw`C:\Users\name\file.js`); // Output: C:\Users\name\file.js

// ============================================================================
// 9. Common errors and edge cases
// ============================================================================

/*
 * 1. Assuming length counts visible characters; it counts UTF-16 code units.
 * 2. Using substring with negative indices; slice handles them correctly.
 * 3. Expecting replace to replace every occurrence; use replaceAll or a global
 *    regular expression.
 * 4. Passing a non-global regular expression to replaceAll; it throws.
 * 5. Comparing case-insensitively without normalizing or folding case.
 * 6. Concatenating untrusted text into HTML or SQL; escaping is
 *    context-specific.
 * 7. Sorting strings with < and >; use localeCompare or Intl.Collator.
 * 8. Treating code points as grapheme clusters; use Intl.Segmenter for
 *    user-perceived characters.
 * 9. Using repeat with a negative or infinite count; it throws RangeError.
 */

// ============================================================================
// 10. References
// ============================================================================

/*
 * MDN: String
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String
 *
 * MDN: String.prototype.replaceAll
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/replaceAll
 *
 * MDN: String.prototype.localeCompare
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/localeCompare
 *
 * MDN: Intl.Segmenter
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter
 *
 * Unicode Standard Annex #15: Normalization Forms
 * https://unicode.org/reports/tr15/
 *
 * ECMA-262: String objects
 * https://tc39.es/ecma262/#sec-string-objects
 */

// ============================================================================
// 11. Review questions
// ============================================================================

/*
 * 1. Why does assigning to str[0] not change the string?
 * 2. What is the difference between length, code point count, and grapheme
 *    cluster count?
 * 3. Describe the difference between slice and substring for negative and
 *    reversed arguments.
 * 4. When does replace replace every occurrence, and what does replaceAll
 *    require for a regular expression pattern?
 * 5. Why does localeCompare produce a different order from the < operator?
 * 6. What problem does Unicode normalization solve? Give an example.
 * 7. What does a tagged template function receive, and how is String.raw
 *    implemented conceptually?
 * 8. Why is a single HTML escape function insufficient for all output
 *    contexts?
 */
