/**
 * JAVASCRIPT LESSON 22: BINARY DATA AND TYPED ARRAYS
 *
 * This lesson explains how JavaScript works with raw bytes for files, images,
 * audio, and network packets—covering `ArrayBuffer`, typed arrays, `DataView`,
 * text encoding (`UTF-8`), `Blob`/Base64, and shared memory with `Atomics`.
 */

// ============================================================================
// 1. ArrayBuffer and views
// ============================================================================

/*
 * An `ArrayBuffer` is a fixed-size chunk of raw bytes in memory. You cannot
 * read or write it directly—you wrap it in a view (like `Uint8Array` or
 * `DataView`) that interprets those bytes as numbers. Multiple views can share
 * the same buffer, so writing through one updates what the others see.
 */

const buffer = new ArrayBuffer(8);
console.log(buffer.byteLength); // Output: 8

const bytes = new Uint8Array(buffer);
bytes[0] = 72; // H
bytes[1] = 105; // i
console.log(bytes[0], bytes[1]); // Output: 72 105

// Another view over the same buffer reads the exact same bytes:
const ints = new Int32Array(buffer);
console.log(ints.length); // Output: 2 (8 bytes, 4 bytes per element)

// Use `buffer.slice()` to copy bytes and `ArrayBuffer.isView()` to detect a
// view. `structuredClone()` copies a buffer, while `postMessage()` can transfer
// ownership with zero copying (detaching the original).

// ============================================================================
// 2. Typed arrays
// ============================================================================

/*
 * Typed arrays store a fixed number of same-type numbers inside an
 * `ArrayBuffer` (unlike regular arrays, they cannot hold mixed types or grow).
 * When a number is too large or negative, regular integer arrays wrap around,
 * while `Uint8ClampedArray` pins it to `0–255` (handy for RGB color values).
 */

// ---------------------------------------------------------
// 2.1 Element types
// ---------------------------------------------------------
// Int8Array, Uint8Array, Uint8ClampedArray
// Int16Array, Uint16Array
// Int32Array, Uint32Array
// Float32Array, Float64Array
// BigInt64Array, BigUint64Array

const clamped = new Uint8ClampedArray([300, -20, 128]);
console.log([...clamped]); // Output: [ 255, 0, 128 ]

const wrapped = new Uint8Array([300]);
console.log(wrapped[0]); // Output: 44 (300 modulo 256)

// ---------------------------------------------------------
// 2.2 Construction and views
// ---------------------------------------------------------

const fromLength = new Uint8Array(4); // four zero bytes
const fromArray = new Uint8Array([1, 2, 3]);
const fromBuffer = new Uint8Array(buffer, 2, 4); // offset 2, length 4

// `subarray()` shares the same underlying bytes; `slice()` makes a separate copy.
const partial = fromArray.subarray(1); // shares the buffer
const copied = fromArray.slice(1); // new buffer

console.log(partial[0], copied[0]); // Output: 2 2

// Typed arrays are iterable and expose `length`, `byteLength`, `byteOffset`,
// and `buffer`, but `Array.isArray()` returns `false` for them.

// ============================================================================
// 3. DataView
// ============================================================================

/*
 * Different CPUs store multi-byte numbers in different orders (endianness:
 * big-endian vs. little-endian). `DataView` lets you read and write any number
 * type at any byte offset while choosing the byte order explicitly—essential
 * for file formats (PNG, WAV) and network protocols.
 */

const packet = new ArrayBuffer(6);
const view = new DataView(packet);

// setUint16(byteOffset, value, littleEndian)
view.setUint16(0, 1024, false); // big-endian
view.setFloat32(2, 3.5, true); // little-endian

console.log(view.getUint16(0, false)); // Output: 1024
console.log(view.getFloat32(2, true)); // Output: 3.5

// The third argument picks byte order: `false` (or omitted) is big-endian
// (the standard network order); `true` is little-endian.

// ============================================================================
// 4. TextEncoder and TextDecoder
// ============================================================================

/*
 * `TextEncoder` turns a JavaScript string into UTF-8 bytes, and `TextDecoder`
 * turns raw bytes back into a string. `TextEncoder` always outputs UTF-8,
 * while `TextDecoder` can also read several older text encodings.
 */

const encoder = new TextEncoder();
const decoder = new TextDecoder("utf-8");

const utf8Bytes = encoder.encode("Hello 🌍!");
console.log(utf8Bytes.byteLength); // Output: 11 (the emoji is four bytes)
console.log(decoder.decode(utf8Bytes)); // Output: Hello 🌍!

// Pass `fatal: true` to throw on invalid UTF-8 bytes instead of replacing
// them with the replacement character (U+FFFD).
const strictDecoder = new TextDecoder("utf-8", { fatal: true });

// ============================================================================
// 5. Blob, files, and Base64
// ============================================================================

/*
 * A `Blob` holds read-only raw data along with a MIME type (like
 * `"application/json"`). Read it asynchronously with `.text()` or
 * `.arrayBuffer()`, send it with `FormData`, or make a temporary URL with
 * `URL.createObjectURL()` (remember to revoke that URL when you are done).
 */

const jsonBlob = new Blob([JSON.stringify({ ok: true })], { type: "application/json" });
console.log(jsonBlob.size); // Output: 11
console.log(jsonBlob.type); // Output: application/json

// ---------------------------------------------------------
// 5.1 Base64
// ---------------------------------------------------------
// `btoa()` and `atob()` convert between single-byte binary strings and Base64.
// They throw on emojis or non-ASCII text, so convert to UTF-8 bytes first.

const asciiBase64 = btoa("JavaScript");
console.log(asciiBase64); // Output: SmF2YVNjcmlwdA==
console.log(atob(asciiBase64)); // Output: JavaScript

// UTF-8 safe Base64 of arbitrary text:
function encodeBase64(text) {
    const data = new TextEncoder().encode(text);
    let binary = "";
    for (const byte of data) binary += String.fromCharCode(byte);
    return btoa(binary);
}

function decodeBase64(base64) {
    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return new TextDecoder().decode(bytes);
}

console.log(decodeBase64(encodeBase64("Hello 🌍!"))); // Output: Hello 🌍!

// Newer `Uint8Array.toBase64()` and `fromBase64()` methods simplify this;
// check runtime support before relying on them.

// ============================================================================
// 6. SharedArrayBuffer and Atomics
// ============================================================================

/*
 * A `SharedArrayBuffer` lets the main thread and Web Workers share the same
 * bytes simultaneously. Because two threads editing the same slot can overwrite
 * each other (a race condition), `Atomics` provides indivisible read/write
 * operations on shared integer arrays.
 *
 * Browsers require cross-origin isolation headers (`COOP: same-origin` and
 * `COEP: require-corp`) before enabling `SharedArrayBuffer`. Never call
 * `Atomics.wait()` on the browser's main thread—it throws because blocking
 * would freeze the UI.
 */

const shared = new SharedArrayBuffer(4);
const sharedInt = new Int32Array(shared);

Atomics.store(sharedInt, 0, 10);
Atomics.add(sharedInt, 0, 5);
console.log(Atomics.load(sharedInt, 0)); // Output: 15

// Use `Atomics.compareExchange` and `wait`/`notify` (in workers) to build
// locks or coordinate queues safely.

// ============================================================================
// 7. Common errors and edge cases
// ============================================================================

/*
 * 1. Trying to index an `ArrayBuffer` directly; wrap it in a typed array or `DataView`.
 * 2. Reading network bytes with `Int32Array` without checking byte order; use `DataView`.
 * 3. Writing out-of-range numbers to a typed array without realizing integers wrap or clamp.
 * 4. Passing emojis or accented text straight to `btoa()`; encode to UTF-8 bytes first.
 * 5. Forgetting `URL.revokeObjectURL()` after creating a Blob URL (causes a memory leak).
 * 6. Assuming two views over the same `ArrayBuffer` hold separate copies of the data.
 * 7. Calling `Atomics.wait()` on the main thread in a browser (it throws).
 * 8. Using `SharedArrayBuffer` without the required COOP/COEP headers.
 * 9. Expecting all regular `Array` methods (like `push`/`pop`) to exist on typed arrays.
 * 10. Passing regular numbers into a `BigInt64Array`; it requires `BigInt` values.
 */

// ============================================================================
// 8. References
// ============================================================================

/*
 * MDN: ArrayBuffer
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer
 *
 * MDN: TypedArray
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray
 *
 * MDN: DataView
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView
 *
 * MDN: TextEncoder
 * https://developer.mozilla.org/en-US/docs/Web/API/TextEncoder
 *
 * MDN: TextDecoder
 * https://developer.mozilla.org/en-US/docs/Web/API/TextDecoder
 *
 * MDN: Blob
 * https://developer.mozilla.org/en-US/docs/Web/API/Blob
 *
 * MDN: SharedArrayBuffer
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer
 *
 * MDN: Atomics
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Atomics
 *
 * ECMA-262: ArrayBuffer and typed arrays
 * https://tc39.es/ecma262/#sec-arraybuffer-objects
 */

// ============================================================================
// 9. Review questions
// ============================================================================

/*
 * 1. What is the relationship between an ArrayBuffer and a typed array?
 * 2. Why does Uint8ClampedArray behave differently from Uint8Array for
 *    out-of-range values?
 * 3. When is DataView required instead of a typed array?
 * 4. What is the difference between subarray and slice for a typed array?
 * 5. Why does TextEncoder produce four bytes for an emoji?
 * 6. Why does btoa fail on Unicode text, and what is the correct sequence?
 * 7. What synchronization problem does Atomics solve?
 * 8. Why is SharedArrayBuffer unavailable in many browser contexts?
 */
