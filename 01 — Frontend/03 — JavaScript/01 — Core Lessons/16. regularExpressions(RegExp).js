/**
 * JAVASCRIPT LESSON 16: REGULAR EXPRESSIONS
 *
 * Scope: construction and flags, character classes, quantifiers, anchors,
 * groups and backreferences, lookarounds, the RegExp and String methods, the
 * stateful lastIndex behavior, and safe construction from user input.
 */

// ============================================================================
// 1. Creating a regular expression and flags
// ============================================================================

/*
 * A regular expression is a pattern used by RegExp methods and several String
 * methods. A literal is compiled once; the constructor compiles a pattern from
 * a string at runtime.
 */

const literal = /javascript/i;
const dynamic = new RegExp("react", "gi");

console.log(literal.test("I use JavaScript")); // Output: true

// ---------------------------------------------------------
// 1.1 Flags
// ---------------------------------------------------------
// g  global: find all matches; also enables stateful lastIndex on exec and test
// i  ignore case
// m  multiline: ^ and $ match at line boundaries
// s  dotAll: . matches line terminators
// u  Unicode mode: code point semantics and \p{...} property escapes
// v  Unicode sets: an upgrade of u with set operations (mutually exclusive with u)
// y  sticky: match only at lastIndex
// d  indices: match objects expose start and end indices for captures

// Prefer the u flag for patterns that operate on user text:
console.log(/^\p{L}+$/u.test("café")); // Output: true

// ============================================================================
// 2. Character classes and escapes
// ============================================================================

/*
 * .      any character except line terminators (with s: any character)
 * \d     ASCII digit [0-9]           \D  not a digit
 * \w     ASCII word character [A-Za-z0-9_]  \W  not a word character
 * \s     whitespace                  \S  not whitespace
 * [abc]  one of a, b, c              [^abc]  none of them
 * [a-z]  range                       [0-9A-F]  hexadecimal digits
 * \p{L}  Unicode letter (u flag)
 */

console.log("Order #4829".match(/\d+/)[0]); // Output: 4829
console.log("JavaScript".match(/[aeiou]/gi)); // Output: [ 'a', 'a', 'i' ]
console.log("(555) 123-4567".replace(/\D/g, "")); // Output: 5551234567

// \d and \w are ASCII-only even in Unicode mode. Use \p{...} with the u flag
// for Unicode categories.

// ============================================================================
// 3. Quantifiers
// ============================================================================

/*
 * *      0 or more
 * +      1 or more
 * ?      0 or 1
 * {n}    exactly n
 * {n,}   n or more
 * {n,m}  between n and m
 *
 * Quantifiers are greedy by default: they match as much as possible, then
 * backtrack. Adding ? makes them lazy: they match as little as possible.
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
 * ^   start of input (or line with m)
 * $   end of input (or line with m)
 * \b  word boundary
 * \B  not a word boundary
 *
 * Anchors assert a position; they do not consume characters.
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
 * (abc)       capturing group
 * (?:abc)     non-capturing group
 * (?<name>abc) named capturing group
 * a|b         alternation
 * \1          backreference to group 1
 * \k<name>    backreference to a named group
 */

const datePattern = /^(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})$/;
const dateMatch = "2026-11-27".match(datePattern);
console.log(dateMatch.groups); // Output: { year: '2026', month: '11', day: '27' }

console.log(/^(cat|dog)$/.test("dog")); // Output: true

const duplicate = /\b(\w+)\s+\1\b/i;
console.log("I went to the the store".match(duplicate)[0]); // Output: the the

// Named groups are also available in replacement strings with $<name>.

// ============================================================================
// 6. Lookarounds
// ============================================================================

/*
 * (?=...)  positive lookahead
 * (?!...)  negative lookahead
 * (?<=...) positive lookbehind
 * (?<!...) negative lookbehind
 *
 * Lookarounds assert context without consuming it, so the surrounding text
 * remains available to subsequent matches and replacements.
 */

const priceText = "Item A: $40, Item B: €25, Item C: $120";
console.log(priceText.match(/(?<=\$)\d+/g)); // Output: [ '40', '120' ]

// Password policy: at least 8 characters with lowercase, uppercase, and digit.
const passwordPolicy = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
console.log(passwordPolicy.test("password")); // Output: false
console.log(passwordPolicy.test("Pass1234")); // Output: true

// Lookbehind is supported in current engines. A regex password policy enforces
// a character rule, not overall password strength; length and breach checks
// matter more.

// ============================================================================
// 7. RegExp and String methods
// ============================================================================

/*
 * RegExp.prototype.test returns a boolean.
 * RegExp.prototype.exec returns a match object or null.
 * String.prototype.match returns an array or null; with g it returns all
 * matches without capture groups.
 * String.prototype.matchAll requires g and returns an iterator of match
 * objects with groups and indices (d flag).
 * String.prototype.replace and replaceAll substitute matches.
 * String.prototype.search returns the first index or -1.
 * String.prototype.split splits by a pattern.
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
// With the g or y flag, exec and test update lastIndex. Repeated calls continue
// from that position, so a loop or a second test call can produce unexpected
// results. Reset lastIndex or create a new RegExp for each independent test.

const globalRegex = /abc/g;
console.log(globalRegex.test("abc")); // Output: true, lastIndex is 3
console.log(globalRegex.test("abc")); // Output: false, search starts at 3

globalRegex.lastIndex = 0;
console.log(globalRegex.test("abc")); // Output: true

// ============================================================================
// 8. Escaping and regular expression denial of service
// ============================================================================

/*
 * A string passed to the RegExp constructor is pattern syntax, not literal
 * text. Escape metacharacters before interpolating user input. Do not rely on
 * string concatenation to build patterns from untrusted values.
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

// RegExp.escape is a recent addition; check runtime support. The fallback above
// covers the metacharacters used by ordinary patterns.

// Catastrophic backtracking (ReDoS): nested quantifiers such as (a+)+ applied to
// long non-matching input can take exponential time. Avoid nested quantifiers
// over the same characters, bound input length, and test patterns against
// adversarial strings. There is no general timeout for RegExp execution in
// JavaScript; validation must happen before matching untrusted data.

// ============================================================================
// 9. Common errors and edge cases
// ============================================================================

/*
 * 1. Assuming \d matches all Unicode digits; it matches ASCII digits.
 * 2. Forgetting anchors when a whole-string match is required.
 * 3. Using a greedy quantifier for tag-like delimiters; use the lazy form or a
 *    character class.
 * 4. Reusing a g-flagged regex across independent test calls; lastIndex
 *    persists.
 * 5. Passing a non-global regex to matchAll; it throws TypeError.
 * 6. Accessing match.groups without checking that the match succeeded.
 * 7. Building a pattern from user input without escaping; metacharacters change
 *    the pattern.
 * 8. Writing nested quantifiers that cause catastrophic backtracking.
 * 9. Using regex to parse HTML or other recursive formats; use a parser.
 * 10. Ignoring the difference between match (array of strings with g) and exec
 *     (match object with groups).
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
