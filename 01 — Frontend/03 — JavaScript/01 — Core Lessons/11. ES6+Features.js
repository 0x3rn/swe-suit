/**
 * JAVASCRIPT LESSON 11: ES2015+ LANGUAGE FEATURES
 *
 * Scope: template literals, destructuring, spread and rest, default
 * parameters, optional chaining, nullish coalescing, logical assignment, and
 * the Map and Set collections. Edition years are those of the specifications
 * that introduced each feature.
 */

// ============================================================================
// 1. Template literals
// ============================================================================

/*
 * A template literal is delimited by backticks. It supports multiline text,
 * embedded expressions with ${expression}, and tagged templates.
 */

let hero = "Batman";
let city = "Gotham";

const greeting = `I am ${hero}, protector of ${city}.`;
console.log(greeting); // Output: I am Batman, protector of Gotham.

// Multiline text preserves line breaks and indentation.
const note = `Line one
Line two`;
console.log(note);

// Any expression may appear inside ${}; the result is converted to a string.
const price = 10;
const taxRate = 0.05;
console.log(`Total: ${price + price * taxRate}`); // Output: Total: 10.5

// ---------------------------------------------------------
// 1.1 Tagged templates
// ---------------------------------------------------------
// A tag function receives the literal strings and the evaluated expressions.
// It can process or escape the interpolated values.

function tag(strings, ...values) {
    return strings.reduce((out, part, index) => {
        return out + part + (index < values.length ? `[${values[index]}]` : "");
    }, "");
}

console.log(tag`Name: ${hero}, City: ${city}`); // Output: Name: [Batman], City: [Gotham]

// ============================================================================
// 2. Destructuring
// ============================================================================

/*
 * Destructuring assigns values from objects or iterables to bindings. Object
 * destructuring matches by property name; array destructuring matches by
 * position and uses the iterator protocol. Defaults apply only when the
 * source value is undefined.
 */

// ---------------------------------------------------------
// 2.1 Object destructuring
// ---------------------------------------------------------

const laptop = { brand: "Apple", model: "MacBook Pro", year: 2024, color: "Space Gray" };

const { brand, model } = laptop;
console.log(brand, model); // Output: Apple MacBook Pro

// Renaming: property: binding
const { color: laptopColor } = laptop;
console.log(laptopColor); // Output: Space Gray

// Defaults: applies when the property is undefined
const { storage = "512GB", year } = laptop;
console.log(storage, year); // Output: 512GB 2024

// Nested destructuring: the parent must exist unless a default is provided
const employee = { name: "John", contact: { email: "john@work.com" } };
const { contact: { email } } = employee;
console.log(email); // Output: john@work.com

const { contact: { phone = "unknown" } = {} } = { name: "Empty" };
console.log(phone); // Output: unknown

// ---------------------------------------------------------
// 2.2 Array destructuring
// ---------------------------------------------------------

const podium = ["Gold", "Silver", "Bronze"];
const [firstPlace, secondPlace] = podium;
console.log(firstPlace, secondPlace); // Output: Gold Silver

// Skips use consecutive commas.
const [gold, , bronze] = podium;
console.log(gold, bronze); // Output: Gold Bronze

// Swapping uses array destructuring.
let a = 10;
let b = 20;
[a, b] = [b, a];
console.log(a, b); // Output: 20 10

// Array destructuring works with any iterable, including strings and Sets.

// ============================================================================
// 3. Spread syntax
// ============================================================================

/*
 * Spread expands an iterable or the own enumerable properties of an object
 * into a list. In an array literal or object literal it creates a new value;
 * in a call it expands arguments. The copy is shallow.
 */

// ---------------------------------------------------------
// 3.1 Array spread
// ---------------------------------------------------------

const fruits = ["Apple", "Banana"];
const vegetables = ["Carrot", "Broccoli"];
const foods = [...fruits, ...vegetables, "Spinach"];
console.log(foods); // Output: [ 'Apple', 'Banana', 'Carrot', 'Broccoli', 'Spinach' ]

// Spread into function arguments:
console.log(Math.max(...[3, 9, 4])); // Output: 9

// ---------------------------------------------------------
// 3.2 Object spread
// ---------------------------------------------------------
// Later properties overwrite earlier ones with the same key.

const defaultSettings = { theme: "light", notifications: true };
const userSettings = { theme: "dark" };
const settings = { ...defaultSettings, ...userSettings };
console.log(settings); // Output: { theme: 'dark', notifications: true }

// ---------------------------------------------------------
// 3.3 Shallow copies
// ---------------------------------------------------------
// Spread copies property values. Nested objects remain shared references.

const user1 = { name: "Alice", stats: { level: 5 } };
const user2 = { ...user1 };

user2.name = "Bob";
console.log(user1.name); // Output: Alice
user2.stats.level = 99;
console.log(user1.stats.level); // Output: 99

// structuredClone creates a deep copy of supported values.
const user3 = structuredClone(user1);
user3.stats.level = 1;
console.log(user1.stats.level); // Output: 99

// ============================================================================
// 4. Rest parameters
// ============================================================================

/*
 * A rest parameter appears in a function parameter list and collects the
 * remaining arguments into an array. It must be the last parameter. It is the
 * inverse of spread: spread expands values, rest collects them.
 */

function calculateTotal(currency, ...prices) {
    const total = prices.reduce((sum, value) => sum + value, 0);
    return `${currency} ${total}`;
}

console.log(calculateTotal("USD", 10, 20, 30, 40)); // Output: USD 100

// Rest elements also work in destructuring:
const [head, ...tail] = [1, 2, 3, 4];
console.log(head, tail); // Output: 1 [ 2, 3, 4 ]

// ============================================================================
// 5. Default parameters
// ============================================================================

/*
 * A default parameter expression is evaluated at call time when the argument
 * is undefined. It may reference earlier parameters. It is not applied for
 * null.
 */

function createProfile(username = "guest", role = "user") {
    return { username, role };
}

console.log(createProfile("AdminSteve", "admin")); // Output: { username: 'AdminSteve', role: 'admin' }
console.log(createProfile()); // Output: { username: 'guest', role: 'user' }
console.log(createProfile(undefined, "admin")); // Output: { username: 'guest', role: 'admin' }
console.log(createProfile(null)); // Output: { username: null, role: 'user' }

// ============================================================================
// 6. Optional chaining
// ============================================================================

/*
 * Optional chaining returns undefined when the value before ?. is null or
 * undefined. The form ?.prop reads a property, ?.[expr] reads a computed
 * property, and ?.(args) calls a function. The whole chain short-circuits.
 */

const gameCharacter = {
    name: "Zelda",
    inventory: {
        sword: "Master Sword",
    },
};

console.log(gameCharacter.inventory?.shield?.durability); // Output: undefined
console.log(gameCharacter.attack?.()); // Output: undefined

const dataList = null;
console.log(dataList?.[0]); // Output: undefined

// Optional chaining does not suppress errors in other expressions:
// dataList[0] // TypeError

// ============================================================================
// 7. Nullish coalescing and logical assignment
// ============================================================================

/*
 * The nullish coalescing operator returns the right operand only when the left
 * operand is null or undefined. Unlike ||, it preserves 0, "", and false.
 */

const score = 0;
console.log(score || 100); // Output: 100
console.log(score ?? 100); // Output: 0

// ?? cannot be mixed with || or && without parentheses.
// console.log(null ?? false || true); // SyntaxError
console.log((null ?? false) || true); // Output: true

// ---------------------------------------------------------
// 7.1 Logical assignment operators
// ---------------------------------------------------------
// ??= assigns when the left operand is null or undefined.
// ||= assigns when the left operand is falsy.
// &&= assigns when the left operand is truthy.

const playerConfig = { volume: 0, difficulty: null };
playerConfig.difficulty ??= "normal";
playerConfig.volume ||= 50;
console.log(playerConfig); // Output: { volume: 50, difficulty: 'normal' }

// ============================================================================
// 8. Map and Set
// ============================================================================

/*
 * A Set stores unique values. A Map stores key-value pairs and accepts any
 * value as a key. Both preserve insertion order. Object keys are compared by
 * reference; primitive keys by value with SameValueZero.
 */

// ---------------------------------------------------------
// 8.1 Set
// ---------------------------------------------------------

const rawData = [1, 1, 2, 2, 3, 4, 4, 5];
const uniqueData = [...new Set(rawData)];
console.log(uniqueData); // Output: [ 1, 2, 3, 4, 5 ]

const tags = new Set(["js", "css"]);
tags.add("js"); // ignored: already present
console.log(tags.size, tags.has("css")); // Output: 2 true

// Set iteration order is insertion order.

// ---------------------------------------------------------
// 8.2 Map
// ---------------------------------------------------------

const scores = new Map();
scores.set("name", "John");
scores.set(100, "numeric key");
console.log(scores.get(100)); // Output: numeric key
console.log(scores.size); // Output: 2

for (const [key, value] of scores) {
    console.log(key, value);
}
// Output:
// name John
// 100 numeric key

// Object keys are compared by reference:
const keyA = {};
scores.set(keyA, "value for object key");
console.log(scores.get({})); // Output: undefined

// WeakMap and WeakSet hold keys weakly, allowing entry collection when the key
// object is otherwise unreachable. Their keys must be objects and they are not
// enumerable.

// ============================================================================
// 9. Common errors and edge cases
// ============================================================================

/*
 * 1. Destructuring an undefined source throws unless a default is provided.
 * 2. Object defaults apply only to undefined; null is kept.
 * 3. Spread and object spread create shallow copies; nested values are shared.
 * 4. Rest must be the last parameter.
 * 5. Optional chaining does not make later operations safe; it short-circuits
 *    the chain only.
 * 6. ?? cannot be mixed with || or && without parentheses.
 * 7. Map and Set use SameValueZero; NaN is a valid key, and objects compare by
 *    identity.
 * 8. A Set of objects does not deduplicate by content; construct a string key
 *    when deduplication by value is required.
 * 9. Mutating an object used as a Map key does not change its identity.
 */

// ============================================================================
// 10. References
// ============================================================================

/*
 * MDN: Template literals
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals
 *
 * MDN: Destructuring assignment
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment
 *
 * MDN: Spread syntax
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax
 *
 * MDN: Rest parameters
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/rest_parameters
 *
 * MDN: Optional chaining
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining
 *
 * MDN: Nullish coalescing operator
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing
 *
 * MDN: Map
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map
 *
 * MDN: Set
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set
 */

// ============================================================================
// 11. Review questions
// ============================================================================

/*
 * 1. What two capabilities does a template literal provide that string
 *    concatenation does not?
 * 2. When does a destructuring default apply, and why does it not apply to
 *    null?
 * 3. Explain the difference between spread and rest, including their syntax
 *    positions.
 * 4. Why does a shallow copy not isolate nested objects? Which operation
 *    creates a deep copy?
 * 5. What does optional chaining short-circuit, and what does it not protect?
 * 6. Why can ?? not be mixed with || without parentheses?
 * 7. When are Map keys compared by reference rather than by value?
 * 8. How does a Set determine whether two values are the same?
 */
