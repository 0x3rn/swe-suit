/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 16 - REGULAR EXPRESSIONS (RegExp)
 * ============================================================================
 * A Regular Expression (RegEx) is a pattern-matching mini-language built right
 * into JavaScript. Think of it like "Ctrl+F on steroids": instead of searching
 * for ONE exact word, you describe the SHAPE of text you want to find, validate,
 * extract, or replace (like emails, phone numbers, dates, or hashtags).
 *
 * In this exhaustive guide, we cover creating RegExes, flags, character classes,
 * quantifiers (greedy vs lazy), anchors, groups & named groups, lookarounds,
 * every JS RegEx method, the stateful `/g` trap, and safe escaping.
 * No external tutorials needed. Let's demystify RegEx forever.
 */


// ============================================================================
// PART 1: CREATING A REGEX & FLAGS
// ============================================================================

// Way 1: RegEx Literal (Best when the pattern is fixed/known ahead of time)
const literalRegex = /javascript/i;

// Way 2: RegExp Constructor (Needed when building a pattern dynamically from a variable)
const searchWord = "react";
const dynamicRegex = new RegExp(searchWord, "gi");

/*
 * COMMON FLAGS (placed right after the closing slash `/pattern/flags`):
 *  g  -> Global: find ALL matches, not just the first one.
 *  i  -> Case-insensitive: "JS" matches "js" and "Js".
 *  m  -> Multiline: ^ and $ match start/end of EACH LINE, not just whole string.
 *  s  -> DotAll: lets `.` match newline characters (\n) too.
 *  u  -> Unicode: properly handles emojis & Unicode properties like \p{L}.
 *  v  -> Unicode Sets (ES2024): upgraded `u` flag with set subtraction/intersection.
 *  y  -> Sticky: matches ONLY at exact `lastIndex` position.
 *  d  -> Indices (ES2022): includes start/end index positions of capture groups.
 */
console.log("1. Basic test:", literalRegex.test("I love JavaScript!")); // true


// ============================================================================
// PART 2: CHARACTER CLASSES (Matching "Kinds" of Characters)
// ============================================================================
/*
 *  .      -> Any single character (except newline, unless /s flag is on)
 *  \d     -> Any digit (0-9)           | \D -> NOT a digit
 *  \w     -> Word char (a-z, A-Z, 0-9, _) | \W -> NOT a word char
 *  \s     -> Whitespace (space, tab, newline) | \S -> NOT whitespace
 *  [abc]  -> Match 'a', 'b', OR 'c'    | [^abc] -> Anything EXCEPT a, b, or c
 *  [a-z]  -> Any lowercase letter      | [0-9A-F] -> Hex characters
 */

console.log("2A. Digits:", "Order #4829".match(/\d+/)[0]);        // "4829"
console.log("2B. Vowels:", "JavaScript".match(/[aeiou]/gi));      // ["a", "a", "i"]
console.log("2C. Non-digits stripped:", "(555) 123-4567".replace(/\D/g, "")); // "5551234567"


// ============================================================================
// PART 3: QUANTIFIERS (How Many Times?) — GREEDY vs LAZY
// ============================================================================
/*
 *  *      -> 0 or more times
 *  +      -> 1 or more times
 *  ?      -> 0 or 1 time (optional!)
 *  {3}    -> Exactly 3 times
 *  {2,5}  -> Between 2 and 5 times
 *  {2,}   -> 2 or more times
 */

console.log("3A. Optional 'u':", /colou?r/.test("color"), /colou?r/.test("colour")); // true true
console.log("3B. 4-digit year:", /\d{4}/.test("Year 2026")); // true

// GREEDY vs LAZY TRAP!
// By default, `*` and `+` are GREEDY — they grab as much text as possible!
// Adding `?` after a quantifier (`+?` or `*?`) makes it LAZY (stops ASAP).
const html = "<b>Hello</b> and <b>World</b>";
console.log("3C. Greedy <.+>:", html.match(/<b>.+<\/b>/)[0]);  // Grabs EVERYTHING to the last </b>!
console.log("3D. Lazy  <.+?>:", html.match(/<b>.+?<\/b>/g));   // ["<b>Hello</b>", "<b>World</b>"]


// ============================================================================
// PART 4: ANCHORS & WORD BOUNDARIES (Positions, Not Characters)
// ============================================================================
/*
 *  ^   -> Start of string (or line with /m)
 *  $   -> End of string (or line with /m)
 *  \b  -> Word boundary (edge between a word char and space/punctuation)
 *  \B  -> NOT a word boundary
 */

// Without ^ and $, /\d{4}/ matches "123456" because it CONTAINS 4 digits!
console.log("4A. Loose match '123456':", /\d{4}/.test("123456"));    // true (usually a bug!)
console.log("4B. Exact match '123456':", /^\d{4}$/.test("123456"));  // false (must be ONLY 4 digits!)
console.log("4C. Exact match '2026':",   /^\d{4}$/.test("2026"));    // true

// Word boundary \b stops "cat" from matching inside "caterpillar":
console.log("4D. Whole word 'cat':", "The caterpillar saw a cat.".match(/\bcat\b/g)); // ["cat"]


// ============================================================================
// PART 5: GROUPS, NAMED GROUPS, ALTERNATION & BACKREFERENCES
// ============================================================================
/*
 *  (abc)        -> Capturing group: saves what matched so you can extract it!
 *  (?:abc)      -> Non-capturing group: groups without saving.
 *  (?<name>abc) -> Named capturing group: access via `match.groups.name`!
 *  a|b          -> Alternation (OR): matches "a" OR "b".
 *  \1           -> Backreference: matches the EXACT same text captured by group #1.
 */

// 1. Named Capturing Groups (Cleanest way to parse structured strings!)
const datePattern = /^(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})$/;
const dateMatch = "2026-11-27".match(datePattern);
console.log("5A. Named groups:", dateMatch.groups);
// { year: "2026", month: "11", day: "27" }

// 2. Alternation (OR)
console.log("5B. Alternation:", /^(cat|dog)$/.test("dog")); // true

// 3. Backreference (\1) -> Catch repeated duplicate words like "the the"!
const duplicateWord = /\b(\w+)\s+\1\b/i;
console.log("5C. Duplicate word found:", "I went to the the store".match(duplicateWord)[0]); // "the the"


// ============================================================================
// PART 6: LOOKAHEAD & LOOKBEHIND (Match Only If Neighbor Matches!)
// ============================================================================
/*
 * Lookarounds check what is BEFORE or AFTER without consuming those characters!
 *  (?=...)  -> Positive Lookahead  ("must be followed by ...")
 *  (?!...)  -> Negative Lookahead  ("must NOT be followed by ...")
 *  (?<=...) -> Positive Lookbehind ("must be preceded by ...")
 *  (?<!...) -> Negative Lookbehind ("must NOT be preceded by ...")
 */

const prices = "Item A: $40, Item B: €25, Item C: $120";
// Extract ONLY numbers that have a "$" right before them (without grabbing the "$")!
console.log("6A. Dollar amounts (lookbehind):", prices.match(/(?<=\$)\d+/g)); // ["40", "120"]

// Password strength check using Positive Lookaheads:
// At least 8 chars, 1 uppercase, 1 lowercase, 1 number:
const strongPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
console.log("6B. Weak 'password':", strongPassword.test("password"));   // false
console.log("6C. Strong 'Pass1234':", strongPassword.test("Pass1234")); // true


// ============================================================================
// PART 7: ALL JAVASCRIPT REGEX METHODS & THE /g STATEFUL TRAP
// ============================================================================

const text = "Tags: #js, #react, #node";

// 1. regex.test(str) -> true / false (fastest for validation)
console.log("7A. test:", /#react/.test(text)); // true

// 2. str.match(regex) -> array of matches (or null if none!)
console.log("7B. match:", text.match(/#\w+/g)); // ["#js", "#react", "#node"]

// 3. str.matchAll(regex) (ES2020) -> Returns an iterator of FULL match objects
//    (including capture groups!) — MUST have /g flag!
const tags = [...text.matchAll(/#(?<tag>\w+)/g)].map(m => m.groups.tag);
console.log("7C. matchAll named tags:", tags); // ["js", "react", "node"]

// 4. str.replace() with capture groups ($1, $<name>) or a callback function
const swapped = "John Doe".replace(/(\w+)\s+(\w+)/, "$2, $1");
console.log("7D. Reordered name:", swapped); // "Doe, John"

const doubledNumbers = "Prices: 10 and 25".replace(/\d+/g, (num) => Number(num) * 2);
console.log("7E. Callback replace:", doubledNumbers); // "Prices: 20 and 50"

// 5. str.search(regex) -> Index of first match, or -1
console.log("7F. search:", text.search(/#react/)); // 11

// 6. str.split(regex) -> Split by flexible delimiters (e.g., comma OR semicolon + spaces)
console.log("7G. split:", "a, b;  c,d".split(/[,;]\s*/)); // ["a", "b", "c", "d"]

// THE FAMOUS /g TRAP WITH .test()!
// A regex with the /g flag remembers `regex.lastIndex` between calls!
const leakyGlobal = /abc/g;
console.log("7H. Global .test() #1:", leakyGlobal.test("abc")); // true (lastIndex is now 3!)
console.log("7I. Global .test() #2:", leakyGlobal.test("abc")); // FALSE!! (Starts searching at 3!)
// RULE: Never use `/g` with `.test()` unless you intentionally reset `regex.lastIndex = 0`.


// ============================================================================
// PART 8: ESCAPING USER INPUT SAFELY (RegExp.escape — ES2025)
// ============================================================================
/*
 * If a user types "$10.00 (sale)" into a search box and you pass it straight
 * into `new RegExp(userInput)`, characters like $, ., and () act as RegEx syntax!
 * Always escape untrusted strings before building a dynamic RegExp.
 */
function escapeRegExp(str) {
    // Use native ES2025 RegExp.escape if available, otherwise fallback:
    if (typeof RegExp.escape === "function") {
        return RegExp.escape(str);
    }
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const userQuery = "$10.00";
const safeRegex = new RegExp(escapeRegExp(userQuery));
console.log("8. Escaped match:", safeRegex.test("Total is $10.00 today")); // true


/**
 * ============================================================================
 * SUMMARY OF TOPIC 16
 * ============================================================================
 * 1. CREATION: /pattern/flags for static patterns, new RegExp(str, flags) for dynamic.
 * 2. CLASSES: \d (digit), \w (word), \s (space), [a-z], [^a-z].
 * 3. QUANTIFIERS: *, +, ?, {n,m}. Add ? (like +?) to make them LAZY instead of greedy.
 * 4. ANCHORS: ^ (start), $ (end), \b (word boundary) validate whole strings/words.
 * 5. GROUPS: (?<name>...) captures named values; \1 backreferences group 1.
 * 6. LOOKAROUNDS: (?=...), (?!...), (?<=...), (?<!...) check context without consuming.
 * 7. METHODS: test(), match(), matchAll(), replace(), search(), split().
 * 8. SAFETY: Avoid /g with .test() (stateful lastIndex), and always escape user input!
 */
