/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 15 - NUMBERS, MATH, DATES & INTL
 * ============================================================================
 * Numbers, dates, and currencies look simple until they silently break in
 * production: `0.1 + 0.2 !== 0.3`, months in `new Date()` start at 0, and
 * formatting "$1,250.50" manually fails for global users.
 *
 * In this exhaustive guide, we cover the full Number API, floating-point math,
 * BigInt rules, Object.is(), the Math toolkit, Dates & Timestamps (plus the
 * modern Temporal API), and the built-in Intl Internationalization API.
 * No external tutorials needed. Let's make your math and dates rock-solid.
 */


// ============================================================================
// PART 1: HOW JAVASCRIPT NUMBERS REALLY WORK (IEEE 754)
// ============================================================================
/*
 * Every standard JS `Number` is a 64-bit floating-point number (IEEE 754).
 * That gives you two famous traps to ALWAYS remember:
 */

// TRAP 1: Decimal Precision (0.1 + 0.2)
// Binary computers cannot represent 0.1 or 0.2 cleanly, just like 1/3 = 0.333...
console.log("0.1 + 0.2 =", 0.1 + 0.2);                   // 0.30000000000000004
console.log("0.1 + 0.2 === 0.3?", 0.1 + 0.2 === 0.3);    // false!

// THE FIX FOR MONEY: Store prices in integer CENTS (e.g., 10 + 20 = 30 cents),
// OR check within Number.EPSILON for scientific math:
console.log("Safe float compare:", Math.abs((0.1 + 0.2) - 0.3) < Number.EPSILON); // true

// TRAP 2: Maximum Safe Integer (2^53 - 1)
console.log("MAX_SAFE_INTEGER:", Number.MAX_SAFE_INTEGER); // 9007199254740991
console.log("Precision breaks past max:", 9007199254740992 === 9007199254740993); // true!!

// THE FIX FOR HUGE INTEGERS: BigInt (add 'n' at the end)
const hugeA = 9007199254740992n;
const hugeB = 9007199254740993n;
console.log("BigInt is exact:", hugeA === hugeB); // false (Correct!)
// RULE: You CANNOT mix BigInt and Number in math (`10n + 5` throws TypeError!).
// Convert explicitly: `10n + BigInt(5)` -> 15n.
// Also: BigInt division drops decimals (5n / 2n === 2n).


// ============================================================================
// PART 2: THE NUMBER API (Parsing, Validating & Formatting)
// ============================================================================

// 1. Number.isNaN() vs global isNaN() (HUGE TRAP!)
// Global isNaN() coerces strings first, so isNaN("hello") is TRUE (misleading!).
// ALWAYS use Number.isNaN() — it ONLY returns true for the actual NaN value!
console.log("Global isNaN('hello'):", isNaN("hello"));       // true (trap!)
console.log("Number.isNaN('hello'):", Number.isNaN("hello")); // false (accurate!)
console.log("Number.isNaN(NaN):", Number.isNaN(NaN));        // true

// 2. Number.isFinite(), Number.isInteger(), Number.isSafeInteger()
console.log("isFinite(42):", Number.isFinite(42));           // true
console.log("isFinite(Infinity):", Number.isFinite(Infinity)); // false
console.log("isInteger(4.0):", Number.isInteger(4.0));       // true
console.log("isInteger(4.5):", Number.isInteger(4.5));       // false

// 3. Parsing strings: Number.parseInt(str, radix) & Number.parseFloat(str)
// Always pass radix `10` for base-10 integers!
console.log("parseInt('42px', 10):", Number.parseInt("42px", 10));     // 42
console.log("parseInt('FF', 16):", Number.parseInt("FF", 16));         // 255
console.log("parseFloat('19.99 USD'):", Number.parseFloat("19.99 USD")); // 19.99

// 4. Formatting decimals & bases (Returns a STRING!)
const price = 19.987;
console.log("toFixed(2):", price.toFixed(2));           // "19.99" (String!)
console.log("toPrecision(4):", price.toPrecision(4));   // "19.99"
console.log("Binary string:", (255).toString(2));       // "11111111"
console.log("Hex string:", (255).toString(16));         // "ff"

// 5. Object.is(a, b) -> "SameValue" Equality
// Fixes the 2 weird edge cases of ===: NaN === NaN (false) and +0 === -0 (true)
console.log("Object.is(NaN, NaN):", Object.is(NaN, NaN)); // true
console.log("Object.is(+0, -0):", Object.is(+0, -0));     // false


// ============================================================================
// PART 3: THE MATH OBJECT (Built-in Scientific Calculator)
// ============================================================================

// 1. Rounding methods (know the difference on NEGATIVE numbers!)
console.log("Math.round(4.5):", Math.round(4.5));   // 5 (nearest integer)
console.log("Math.floor(4.9):", Math.floor(4.9));   // 4 (always rounds DOWN)
console.log("Math.ceil(4.1):", Math.ceil(4.1));     // 5 (always rounds UP)
console.log("Math.trunc(-4.9):", Math.trunc(-4.9)); // -4 (just chops off decimal!)
console.log("Math.floor(-4.9):", Math.floor(-4.9)); // -5 (rounds down to -5!)

// 2. Powers, Roots, Absolute & Sign
console.log("Math.abs(-15):", Math.abs(-15));     // 15
console.log("Math.sign(-15):", Math.sign(-15));   // -1 (returns -1, 0, or 1)
console.log("Math.sqrt(81):", Math.sqrt(81));     // 9
console.log("Math.cbrt(27):", Math.cbrt(27));     // 3
console.log("Math.pow(2, 8):", Math.pow(2, 8));   // 256 (same as 2 ** 8)

// 3. Min & Max (Use spread ... with arrays!)
const scores = [12, 88, 45, 99, 3];
console.log("Highest score:", Math.max(...scores)); // 99
console.log("Lowest score:", Math.min(...scores));  // 3

// 4. Random Numbers (MEMORIZE THIS FORMULA!)
// Math.random() returns a decimal from 0 (inclusive) up to 1 (exclusive).
// Formula for a random integer between min and max (BOTH INCLUSIVE):
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log("Dice roll (1-6):", randomInt(1, 6));
// Note: Math.random() is NOT cryptographically secure! For tokens/passwords,
// use `crypto.randomUUID()` or `crypto.getRandomValues()`.


// ============================================================================
// PART 4: DATES & TIMES (The Classic Date API & Modern Temporal)
// ============================================================================
/*
 * Under the hood, a JavaScript Date is just ONE number:
 * the count of milliseconds since January 1, 1970 00:00:00 UTC (the Unix Epoch).
 */

// 1. Getting the current timestamp (fast, no object created)
const nowMs = Date.now();
console.log("Current Epoch ms:", nowMs);

// 2. Creating Dates (ALWAYS prefer ISO-8601 strings ending in 'Z' for UTC!)
const now = new Date();
const launchDate = new Date("2026-12-25T15:30:00Z"); // Unambiguous UTC!

// TRAP #1: Months in new Date(year, monthIndex, day) are ZERO-INDEXED!
// 0 = January, 11 = December!! (One of JS's most infamous quirks)
const newYearsDay = new Date(2026, 0, 1); // Jan 1, 2026 (local time)
console.log("ISO string (always UTC):", launchDate.toISOString());

// 3. Reading Date Parts (UTC vs Local)
console.log("UTC Year:", launchDate.getUTCFullYear());   // 2026
console.log("UTC Month (0-11):", launchDate.getUTCMonth()); // 11 (December)
console.log("UTC Day of month:", launchDate.getUTCDate());  // 25
console.log("UTC Day of week (0=Sun):", launchDate.getUTCDay());

// 4. Measuring Elapsed Time / Adding Days
const oneDayMs = 24 * 60 * 60 * 1000;
const nextDay = new Date(launchDate.getTime() + oneDayMs);
console.log("Launch + 1 day:", nextDay.toISOString());

// 5. TRAP #2: Date objects are MUTABLE!
// Calling `d.setDate(...)` mutates `d` in place. Clone first: `new Date(d.getTime())`.

// 6. THE FUTURE (Modern JS): `Temporal` API
/*
 * Because `Date` is mutable, 0-indexed on months, and weak on timezones,
 * TC39 standardized the `Temporal` API (shipping across modern engines):
 *   - Temporal.PlainDate.from("2026-12-25")  // Calendar date without time/zone
 *   - Temporal.ZonedDateTime                 // Full IANA timezone awareness
 *   - Temporal.Instant.now()                 // Exact UTC point in time
 *   - Immutable by default, 1-indexed months (1 = Jan, 12 = Dec)!
 */
console.log("Temporal available in this runtime?", typeof globalThis.Temporal !== "undefined");


// ============================================================================
// PART 5: THE Intl API (Native Internationalization — Zero Libraries Needed!)
// ============================================================================
/*
 * Never manually format currencies, dates, or "2 days ago" strings with messy
 * string concatenation! JavaScript has a world-class `Intl` object built in.
 */

// 1. Intl.NumberFormat (Currencies, Percentages, Compact Numbers)
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const ngn = new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" });
const compact = new Intl.NumberFormat("en-US", { notation: "compact" });

console.log("USD:", usd.format(12500.5));      // "$12,500.50"
console.log("NGN:", ngn.format(12500.5));      // "₦12,500.50"
console.log("Compact:", compact.format(1500000)); // "1.5M"

// 2. Intl.DateTimeFormat (Human-readable dates in any timezone/locale)
const dateFmt = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "UTC"
});
console.log("Formatted date:", dateFmt.format(launchDate));

// 3. Intl.RelativeTimeFormat ("2 days ago", "in 3 hours")
const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
console.log("Relative:", rtf.format(-1, "day"), "|", rtf.format(3, "hour"));
// "yesterday | in 3 hours"

// 4. Intl.ListFormat ("HTML, CSS, and JavaScript")
const listFmt = new Intl.ListFormat("en", { style: "long", type: "conjunction" });
console.log("Formatted list:", listFmt.format(["HTML", "CSS", "JavaScript"]));

// 5. Intl.PluralRules (Smart singular/plural selection)
const pluralRules = new Intl.PluralRules("en-US");
console.log("1 ->", pluralRules.select(1), "| 5 ->", pluralRules.select(5)); // "one" | "other"


/**
 * ============================================================================
 * SUMMARY OF TOPIC 15
 * ============================================================================
 * 1. FLOATS: 0.1 + 0.2 !== 0.3. Store money in integer cents; use BigInt for huge ints.
 * 2. NUMBER API: Always prefer Number.isNaN(), Number.isFinite(), parseInt(s, 10).
 * 3. EQUALITY: Object.is() handles NaN === NaN (true) and +0 vs -0 (false).
 * 4. MATH: round/floor/ceil/trunc, abs, min/max(...arr), randomInt(min, max).
 * 5. DATES: Store/pass ISO-8601 UTC strings; remember months are 0-indexed (0 = Jan);
 *    watch out for Date mutability; Temporal is the modern replacement.
 * 6. INTL: Use Intl.NumberFormat, DateTimeFormat, RelativeTimeFormat, ListFormat.
 */
