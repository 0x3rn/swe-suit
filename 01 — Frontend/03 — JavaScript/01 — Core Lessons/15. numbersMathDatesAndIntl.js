/**
 * JAVASCRIPT LESSON 15: NUMBERS, DATES, AND INTL
 *
 * This lesson covers how JavaScript stores numbers (and why `0.1 + 0.2 !== 0.3`),
 * handles huge integers with `BigInt`, works with `Date` timestamps, and formats
 * currencies and dates using the built-in `Intl` API.
 */

// ============================================================================
// 1. Number representation
// ============================================================================

/*
 * JavaScript's `Number` uses 64-bit binary floating point (IEEE 754). It holds
 * whole numbers safely up to `2^53 - 1`, and binary rounding means decimals
 * like `0.1 + 0.2` are slightly imprecise.
 */

console.log(0.1 + 0.2); // Output: 0.30000000000000004
console.log(0.1 + 0.2 === 0.3); // Output: false

// For money, use integer minor units (cents) or a decimal library. Comparing
// floating-point values requires a tolerance appropriate to the magnitude.

console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON); // Output: true

// Number.MAX_SAFE_INTEGER is 2^53 - 1. Integers beyond it may compare equal
// because they cannot be represented distinctly.

console.log(Number.MAX_SAFE_INTEGER); // Output: 9007199254740991
console.log(9007199254740992 === 9007199254740993); // Output: true

// Special values: Infinity, -Infinity, and NaN. NaN is the result of an
// undefined numeric operation and is not equal to itself.

console.log(1 / 0); // Output: Infinity
console.log(0 / 0); // Output: NaN

// ============================================================================
// 2. BigInt
// ============================================================================

/*
 * `BigInt` stores whole numbers of any size (add an `n` suffix or call
 * `BigInt()`). You cannot mix `BigInt` and `Number` directly in math, division
 * drops decimals toward zero, and `JSON.stringify()` throws on a `BigInt`.
 */

const bigA = 9007199254740992n;
const bigB = 9007199254740993n;
console.log(bigA === bigB); // Output: false

console.log(5n / 2n); // Output: 2n
// console.log(10n + 5); // TypeError
console.log(10n + BigInt(5)); // Output: 15n

// Comparison between BigInt and Number is allowed:
console.log(2n > 1); // Output: true
console.log(2n === 2); // Output: false (different types)
console.log(2n == 2); // Output: true (abstract equality)

// ============================================================================
// 3. Number utilities
// ============================================================================

/*
 * Always prefer `Number.isNaN()` and `Number.isFinite()` over the global
 * `isNaN()` and `isFinite()` — the `Number.*` versions never convert strings
 * behind your back.
 */

console.log(Number.isNaN(NaN)); // Output: true
console.log(Number.isNaN("hello")); // Output: false
console.log(isNaN("hello")); // Output: true (coerces)

console.log(Number.isFinite(42)); // Output: true
console.log(Number.isFinite(Infinity)); // Output: false
console.log(isFinite("42")); // Output: true (coerces)

console.log(Number.isInteger(4.0)); // Output: true
console.log(Number.isInteger(4.5)); // Output: false
console.log(Number.isSafeInteger(2 ** 53)); // Output: false

// ---------------------------------------------------------
// 3.1 Parsing
// ---------------------------------------------------------
// parseInt reads an integer prefix and stops at the first invalid character.
// parseFloat reads a decimal prefix. Number() converts the entire string and
// returns NaN if any part is invalid.

console.log(Number.parseInt("42px", 10)); // Output: 42
console.log(Number.parseInt("FF", 16)); // Output: 255
console.log(Number.parseFloat("19.99 USD")); // Output: 19.99
console.log(Number("19.99 USD")); // Output: NaN

// Always pass a radix to parseInt; otherwise strings such as "0x10" and leading
// zeros follow legacy rules.

// ---------------------------------------------------------
// 3.2 Formatting
// ---------------------------------------------------------
// toFixed returns a string with a fixed number of decimal places. It rounds the
// binary value, so results at exact ties may differ from decimal expectations.

const price = 19.987;
console.log(price.toFixed(2)); // Output: 19.99
console.log(price.toPrecision(4)); // Output: 19.99
console.log((255).toString(2)); // Output: 11111111
console.log((255).toString(16)); // Output: ff

// ============================================================================
// 4. Object.is and equality
// ============================================================================

/*
 * `Object.is()` works like `===` with two fixes: `Object.is(NaN, NaN)` is
 * `true`, and `Object.is(0, -0)` is `false`.
 */

console.log(Object.is(NaN, NaN)); // Output: true
console.log(NaN === NaN); // Output: false
console.log(Object.is(0, -0)); // Output: false
console.log(0 === -0); // Output: true

// ============================================================================
// 5. The Math object
// ============================================================================

/*
 * `Math` provides built-in math helpers. Pay attention to negative numbers:
 * `floor` goes down (`-4.9 -> -5`), `ceil` goes up, `trunc` chops off decimals
 * (`-4.9 -> -4`), and `round` rounds half up toward `+Infinity`.
 */

console.log(Math.round(4.5)); // Output: 5
console.log(Math.floor(4.9)); // Output: 4
console.log(Math.ceil(4.1)); // Output: 5
console.log(Math.trunc(-4.9)); // Output: -4
console.log(Math.floor(-4.9)); // Output: -5
console.log(Math.round(-4.5)); // Output: -4

console.log(Math.abs(-15)); // Output: 15
console.log(Math.sign(-15)); // Output: -1
console.log(Math.sqrt(81)); // Output: 9
console.log(Math.cbrt(27)); // Output: 3
console.log(Math.pow(2, 8)); // Output: 256

const scores = [12, 88, 45, 99, 3];
console.log(Math.max(...scores)); // Output: 99
console.log(Math.min(...scores)); // Output: 3

// ============================================================================
// 6. Randomness
// ============================================================================

/*
 * `Math.random()` gives a decimal from `0` (inclusive) to `1` (exclusive). It
 * is predictable, so never use it for tokens or passwords — use
 * `crypto.getRandomValues()` or `crypto.randomUUID()` instead.
 */

function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(randomInt(1, 6)); // an integer from 1 to 6 inclusive

// Do not use Math.random for passwords, session identifiers, or keys.

// ============================================================================
// 7. Dates and timestamps
// ============================================================================

/*
 * A `Date` stores milliseconds since January 1, 1970 UTC (the Unix epoch).
 * Always prefer ISO strings with an explicit timezone (like `Z`) so dates mean
 * the same instant everywhere.
 */

// ---------------------------------------------------------
// 7.1 Creation
// ---------------------------------------------------------

const nowMs = Date.now();
console.log(nowMs); // current epoch milliseconds

const now = new Date();
const launch = new Date("2026-12-25T15:30:00Z"); // explicit UTC

// The constructor with components uses local time, and months are zero-based.
const newYearsDay = new Date(2026, 0, 1); // January 1, 2026, local time

// Parse ISO date-only strings as UTC: new Date("2026-12-25").

// ---------------------------------------------------------
// 7.2 Parts and formatting
// ---------------------------------------------------------

console.log(launch.toISOString()); // Output: 2026-12-25T15:30:00.000Z
console.log(launch.getUTCFullYear()); // Output: 2026
console.log(launch.getUTCMonth()); // Output: 11 (December)
console.log(launch.getUTCDate()); // Output: 25
console.log(launch.getUTCDay()); // Output: 5 (Friday)

// Local getters (getFullYear, getMonth, getDate) depend on the host time zone.

// ---------------------------------------------------------
// 7.3 Arithmetic
// ---------------------------------------------------------
// Date arithmetic operates on milliseconds. Adding 24 hours is not always the
// same as adding one calendar day across a daylight-saving transition.

const oneDayMs = 24 * 60 * 60 * 1000;
const nextDay = new Date(launch.getTime() + oneDayMs);
console.log(nextDay.toISOString()); // Output: 2026-12-26T15:30:00.000Z

// ---------------------------------------------------------
// 7.4 Mutation and invalid dates
// ---------------------------------------------------------
// Date objects are mutable; setFullYear and similar methods change the
// instance. Copy with new Date(date.getTime()) before modifying a shared value.
// An invalid date has NaN as its time value; toISOString throws RangeError.

const copy = new Date(launch.getTime());
copy.setUTCFullYear(2027);
console.log(launch.getUTCFullYear()); // Output: 2026

const invalid = new Date("not a date");
console.log(Number.isNaN(invalid.getTime())); // Output: true

// ============================================================================
// 8. Temporal proposal
// ============================================================================

/*
 * `Temporal` is the newer TC39 API that fixes `Date` quirks with immutable
 * types (`PlainDate`, `ZonedDateTime`, `Duration`) and 1-based months. Check
 * runtime support before relying on it everywhere.
 */

console.log(typeof globalThis.Temporal !== "undefined"); // runtime support check

// ============================================================================
// 9. Intl formatting
// ============================================================================

/*
 * The built-in `Intl` API formats currencies, dates, lists, and plurals for
 * any language with zero external libraries. Create a formatter once and reuse
 * it instead of recreating it inside a loop.
 */

// ---------------------------------------------------------
// 9.1 Number and currency
// ---------------------------------------------------------

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const ngn = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" });
const compact = new Intl.NumberFormat("en-US", { notation: "compact" });

console.log(usd.format(12500.5)); // Output: $12,500.50
console.log(ngn.format(12500.5)); // Output: ₦12,500.50
console.log(compact.format(1500000)); // Output: 1.5M

// ---------------------------------------------------------
// 9.2 Dates and relative time
// ---------------------------------------------------------

const dateFmt = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "UTC",
});
console.log(dateFmt.format(launch));

const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
console.log(relative.format(-1, "day")); // Output: yesterday
console.log(relative.format(3, "hour")); // Output: in 3 hours

// ---------------------------------------------------------
// 9.3 Lists and plurals
// ---------------------------------------------------------

const listFmt = new Intl.ListFormat("en", { style: "long", type: "conjunction" });
console.log(listFmt.format(["HTML", "CSS", "JavaScript"]));
// Output: HTML, CSS, and JavaScript

const plural = new Intl.PluralRules("en-US");
console.log(plural.select(1)); // Output: one
console.log(plural.select(5)); // Output: other

// Locale-aware collation uses Intl.Collator; see the strings lesson.

// ============================================================================
// 10. Common errors and edge cases
// ============================================================================

/*
 * 1. Comparing floating-point results with ===; use a tolerance or integer
 *    units.
 * 2. Assuming all integers are exact; limit arithmetic to safe integers or use
 *    BigInt.
 * 3. Mixing BigInt and Number in arithmetic; convert explicitly.
 * 4. Using global isNaN or isFinite; use the Number methods.
 * 5. Using parseInt without a radix.
 * 6. Treating toFixed as exact decimal rounding; it rounds the binary value.
 * 7. Using new Date(string) with non-ISO formats; parsing is
 *    implementation-dependent.
 * 8. Forgetting that months are zero-based in the Date constructor.
 * 9. Mutating a Date that is shared; clone before changing.
 * 10. Forming local-time timestamps from strings without an offset; store UTC
 *     ISO strings.
 * 11. Assuming adding 24 hours equals adding a calendar day across DST.
 * 12. Using Math.random for security-sensitive values.
 */

// ============================================================================
// 11. References
// ============================================================================

/*
 * MDN: Number
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number
 *
 * MDN: BigInt
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt
 *
 * MDN: Object.is
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/is
 *
 * MDN: Math
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math
 *
 * MDN: Date
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date
 *
 * MDN: Intl
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl
 *
 * TC39: Temporal proposal
 * https://tc39.es/proposal-temporal/
 *
 * ECMA-262: Number and Date objects
 * https://tc39.es/ecma262/#sec-numbers-and-dates
 */

// ============================================================================
// 12. Review questions
// ============================================================================

/*
 * 1. Why does 0.1 + 0.2 not equal 0.3, and which representation avoids the
 *    problem for money?
 * 2. What is Number.MAX_SAFE_INTEGER, and when is BigInt required?
 * 3. When does Object.is differ from ===?
 * 4. Which Number method should replace the global isNaN, and why?
 * 5. What does parseInt do differently from Number when parsing "42px"?
 * 6. Why is adding 24 hours to a Date not always adding one calendar day?
 * 7. Why are Date objects considered mutable, and what does that imply for
 *    shared state?
 * 8. What is the current status of Temporal, and why should runtime support be
 *    checked?
 * 9. Which Intl formatter would you use for currency, relative time, and
 *    plural selection?
 */
