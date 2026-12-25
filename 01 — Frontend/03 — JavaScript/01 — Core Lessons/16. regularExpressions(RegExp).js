/**
 * JAVASCRIPT LESSON 16: REGULAR EXPRESSIONS
 *
 * This lesson shows how to write regular expressions (regex) to search,
 * validate, and transform text in JavaScript. You will learn patterns, flags,
 * groups, lookarounds, and how to safely handle user input.
 */

// ============================================================================
// 1. Creating a regular expression and flags
// ============================================================================

/*
 * A regular expression is a text-matching pattern you can reuse with regex and
 * string methods. Write a literal (`/pattern/`) when the pattern is fixed so
 * JavaScript compiles it once, or use `new RegExp()` when you build the pattern
 * from a variable at runtime.
 */

const literal = /javascript/i;
const dynamic = new RegExp("react", "gi");

console.log(literal.test("I use JavaScript")); // Output: true

// ---------------------------------------------------------
// 1.1 Flags
// ---------------------------------------------------------
// Flags go after the closing slash (like `/abc/gi`) to change how matching works:
// g  global: find every match instead of stopping at the first (tracks `lastIndex`)
// i  ignore case: treat uppercase and lowercase as equal
// m  multiline: `^` and `$` match each line's start and end, not just the whole string
// s  dotAll: let `.` match newline characters too
// u  Unicode mode: handle emojis and accented letters properly, and enable `\p{...}`
// v  Unicode sets: newer upgrade to `u` with set math (cannot be combined with `u`)
// y  sticky: only match starting right at `lastIndex`
// d  indices: include start and end character positions in match results

// Use the `u` flag when matching user text so accented letters and emojis work:
console.log(/^\p{L}+$/u.test("café")); // Output: true

// ============================================================================
// 2. Character classes and escapes
// ============================================================================

/*
 * Character classes match one character from a set. Put a shortcut like `\d`
 * in your pattern instead of typing out `[0123456789]`:
 *
 * .      any character except newlines (with `s`, newlines too)
 * \d     ASCII digit `[0-9]`           \D  anything except a digit
 * \w     letter, digit, or `_`         \W  anything else
 * \s     space, tab, or newline        \S  anything except whitespace
 * [abc]  one of a, b, or c             [^abc]  none of them
 * [a-z]  any character in the range    [0-9A-F]  hexadecimal digit
 * \p{L}  any Unicode letter (needs `u` flag)
 */

console.log("Order #4829".match(/\d+/)[0]); // Output: 4829
console.log("JavaScript".match(/[aeiou]/gi)); // Output: [ 'a', 'a', 'i' ]
console.log("(555) 123-4567".replace(/\D/g, "")); // Output: 5551234567

// `\d` and `\w` only match basic English ASCII characters, even with the `u`
// flag. Use `\p{...}` with `u` for international letters or digits.

// ============================================================================
// 3. Quantifiers
// ============================================================================

/*
 * Quantifiers say how many times the item right before them should repeat:
 *
 * *      0 or more
 * +      1 or more
 * ?      0 or 1 (optional)
 * {n}    exact count `n`
 * {n,}   `n` or more
 * {n,m}  between `n` and `m`
 *
 * By default, quantifiers are greedy: they grab as much text as they can. Add
 * `?` (like `.+?`) to make them lazy so they stop at the first match.
 */

console.log(/colou?r/.test("color")); // Output: true
console.log(/colou?r/.test("colour")); // Output: true
console.log(/\d{4}/.test("Year 2026")); // Output: true

const html = "<b>Hello</b> and <b>World</b>";
console.log(html.match(/<b>.+<\/b>/)[0]); // Output: <b>Hello</b> and <b>World</b>
console.log(html.match(/<b>.+?<\/b>/g)); // Output: [ '<b>Hello</b>', '<b>World</b>' ]

// ============================================================================
// 4. Anchors and boundaries
// ============================================================================

/*
 * Anchors check where you are in the text without grabbing any characters.
 * Use them when a match must sit at the start, end, or edge of a word:
 *
 * ^   start of string (or line with `m`)
 * $   end of string (or line with `m`)
 * \b  boundary between a word character and a non-word character
 * \B  anywhere that is not a word boundary
 */

console.log(/\d{4}/.test("123456")); // Output: true (contains four digits)
console.log(/^\d{4}$/.test("123456")); // Output: false
console.log(/^\d{4}$/.test("2026")); // Output: true

console.log("The caterpillar saw a cat.".match(/\bcat\b/g)); // Output: [ 'cat' ]

// In multiline mode, ^ and $ also match at line breaks:
console.log(/^\w+$/m.test("first\nsecond")); // Output: true

// ============================================================================
// 5. Groups, alternation, and backreferences
// ============================================================================

/*
 * Groups let you bundle parts of a pattern together or pull out pieces of a
 * match (like the year, month, and day from a date string). Backreferences let
 * you match the exact text a previous group just captured:
 *
 * (abc)        capturing group (saves the matched text)
 * (?:abc)      non-capturing group (groups without saving)
 * (?<name>abc) named capturing group (saves under `match.groups.name`)
 * a|b          alternation (matches `a` or `b`)
 * \1           backreference to group 1
 * \k<name>     backreference to a named group
 */

const datePattern = /^(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})$/;
const dateMatch = "2026-11-27".match(datePattern);
console.log(dateMatch.groups); // Output: { year: '2026', month: '11', day: '27' }

console.log(/^(cat|dog)$/.test("dog")); // Output: true

const duplicate = /\b(\w+)\s+\1\b/i;
console.log("I went to the the store".match(duplicate)[0]); // Output: the the

// In `replace()`, you can insert a named group with `$<name>`.

// ============================================================================
// 6. Lookarounds
// ============================================================================

/*
 * Lookarounds check what sits right before or after a match without including
 * it in the result. That way, you can match prices after `$` and get `"40"`
 * instead of `"$40"`:
 *
 * (?=...)  positive lookahead  (must be followed by `...`)
 * (?!...)  negative lookahead  (must not be followed by `...`)
 * (?<=...) positive lookbehind (must be preceded by `...`)
 * (?<!...) negative lookbehind (must not be preceded by `...`)
 */

const priceText = "Item A: $40, Item B: €25, Item C: $120";
console.log(priceText.match(/(?<=\$)\d+/g)); // Output: [ '40', '120' ]

// Password policy: at least 8 characters with lowercase, uppercase, and digit.
const passwordPolicy = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
console.log(passwordPolicy.test("password")); // Output: false
console.log(passwordPolicy.test("Pass1234")); // Output: true

// Modern JS engines support lookbehind. Remember that regex password checks
// only enforce formatting rules—length and breach checks matter much more.

// ============================================================================
// 7. RegExp and String methods
// ============================================================================

/*
 * Pick the method that matches what you need back—a yes/no check, full match
 * details, or a modified string:
 *
 * - `regex.test(str)` returns `true` or `false`.
 * - `regex.exec(str)` returns one detailed match object, or `null`.
 * - `str.match(regex)` returns a match array (or `null`); with `g`, it skips capture groups.
 * - `str.matchAll(regex)` requires `g` and returns an iterator of full match objects (including groups and `d` indices).
 * - `str.replace()` / `str.replaceAll()` swap matched text with a string or callback result.
 * - `str.search(regex)` returns the index of the first match, or `-1`.
 * - `str.split(regex)` breaks a string into an array wherever the pattern matches.
 */

const tags = "Tags: #js, #react, #node";

console.log(/#react/.test(tags)); // Output: true
console.log(tags.match(/#\w+/g)); // Output: [ '#js', '#react', '#node' ]

const names = [...tags.matchAll(/#(?<tag>\w+)/g)].map((match) => match.groups.tag);
console.log(names); // Output: [ 'js', 'react', 'node' ]

const reordered = "John Doe".replace(/(\w+)\s+(\w+)/, "$2, $1");
console.log(reordered); // Output: Doe, John

const doubled = "Prices: 10 and 25".replace(/\d+/g, (value) => String(Number(value) * 2));
console.log(doubled); // Output: Prices: 20 and 50

console.log(tags.search(/#react/)); // Output: 11
console.log("a, b;  c,d".split(/[,;]\s*/)); // Output: [ 'a', 'b', 'c', 'd' ]

// ---------------------------------------------------------
// 7.1 Stateful lastIndex
// ---------------------------------------------------------
// When a regex has the `g` or `y` flag, it remembers where the last match
// ended in `regex.lastIndex`. The next `test()` or `exec()` starts there,
// which can make the exact same call flip from `true` to `false`. Reset
// `lastIndex = 0` or create a fresh regex for each independent check.

const globalRegex = /abc/g;
console.log(globalRegex.test("abc")); // Output: true, lastIndex is 3
console.log(globalRegex.test("abc")); // Output: false, search starts at 3

globalRegex.lastIndex = 0;
console.log(globalRegex.test("abc")); // Output: true

// ============================================================================
// 8. Escaping and regular expression denial of service
// ============================================================================

/*
 * Passing raw user input to `new RegExp()` treats characters like `.`, `*`, and
 * `$` as pattern operators instead of plain text. Always escape user text
 * first so you match what the user actually typed.
 */

function escapeRegExp(text) {
    if (typeof RegExp.escape === "function") {
        return RegExp.escape(text);
    }
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const query = "$10.00";
const safeRegex = new RegExp(escapeRegExp(query));
console.log(safeRegex.test("Total is $10.00 today")); // Output: true

// `RegExp.escape` is newer, so check if the runtime supports it first. The
// fallback regex escapes all special characters in ordinary patterns.

// Watch out for ReDoS (Regular Expression Denial of Service). Nested
// quantifiers like `(a+)+` force the engine to test huge numbers of failing
// combinations, which can freeze your app on long non-matching text. Avoid
// stacking quantifiers on the same characters and cap input length first,
// because JavaScript has no built-in timeout for regex execution.

// ============================================================================
// 9. Common errors and edge cases
// ============================================================================

/*
 * 1. Assuming `\d` matches digits from every language; it only matches `0-9`.
 * 2. Forgetting `^` and `$` when you need the whole string to match.
 * 3. Using greedy `.+` between tags or quotes; use lazy `.+?` or a negated class like `[^<]+`.
 * 4. Reusing a `g`-flagged regex for separate `test()` calls; `lastIndex` carries over.
 * 5. Calling `matchAll()` without the `g` flag; JavaScript throws a `TypeError`.
 * 6. Reading `match.groups` before checking that `match` is not `null`.
 * 7. Dropping raw user text into `new RegExp()` without escaping special characters.
 * 8. Nesting quantifiers like `(a+)+`, which can hang the thread on bad input (ReDoS).
 * 9. Trying to parse nested HTML with regex; use a real HTML parser instead.
 * 10. Expecting `str.match(/.../g)` to return capture groups; use `matchAll()` or `exec()`.
 */

// ============================================================================
// 10. References
// ============================================================================

/*
 * MDN: Regular expressions
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions
 *
 * MDN: RegExp
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp
 *
 * MDN: String.prototype.matchAll
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/matchAll
 *
 * MDN: RegExp.escape
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RegExp/escape
 *
 * ECMA-262: RegExp objects
 * https://tc39.es/ecma262/#sec-regexp-regular-expression-objects
 *
 * OWASP: Regular expression denial of service
 * https://owasp.org/www-community/attacks/Regular_expression_Denial_of_Service_-_ReDoS
 */

// ============================================================================
// 11. Review questions
// ============================================================================

/*
 * 1. When should a regular expression be created with the constructor instead
 *    of a literal?
 * 2. What is the difference between the u and v flags?
 * 3. Explain greedy and lazy quantifiers with the <b> tag example.
 * 4. Why does /^\d{4}$/ reject "123456" while /\d{4}/ accepts it?
 * 5. What does a named capturing group provide, and how is it read from a match
 *    object?
 * 6. What is the difference between a lookahead and a capturing group?
 * 7. Why can calling test twice on the same g-flagged regex return true and
 *    then false?
 * 8. How is a literal string safely embedded in a RegExp pattern?
 * 9. What input pattern causes catastrophic backtracking, and how is the risk
 *    reduced?
 */
