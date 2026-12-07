/**
 * JAVASCRIPT LESSON 22: BINARY DATA AND TYPED ARRAYS
 *
 * Scope: ArrayBuffer, typed arrays, DataView and endianness, TextEncoder and
 * TextDecoder, Blob and Base64, and shared memory with Atomics.
 */

// ============================================================================
// 1. ArrayBuffer and views
// ============================================================================

/*
 * An ArrayBuffer is a fixed-size block of raw bytes. Its contents cannot be read
 * or written directly; a view such as a typed array or a DataView provides typed
 * access. Several views may share one buffer, so writes through one view are
 * visible through the others.
 */

const buffer = new ArrayBuffer(8);
console.log(buffer.byteLength); // Output: 8

const bytes = new Uint8Array(buffer);
bytes[0] = 72; // H
bytes[1] = 105; // i
console.log(bytes[0], bytes[1]); // Output: 72 105

// A second view over the same buffer sees the same memory.
const ints = new Int32Array(buffer);
console.log(ints.length); // Output: 2 (8 bytes, 4 bytes per element)

// ArrayBuffer.prototype.slice copies a range. ArrayBuffer.isView reports whether
// a value is a view. structuredClone can copy a buffer; postMessage can transfer
// it without copying, detaching the original.

// ============================================================================
// 2. Typed arrays
// ============================================================================

/*
 * Typed arrays provide fixed-type, fixed-length numeric storage over a buffer.
 * Out-of-range writes are converted with the type's rules: integer types wrap
 * modulo 2^width, while Uint8ClampedArray clamps to 0-255. Typed arrays use the
 * platform byte order; DataView is required when byte order must be explicit.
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

// subarray shares memory; slice copies it.
const partial = fromArray.subarray(1); // shares the buffer
const copied = fromArray.slice(1); // new buffer

console.log(partial[0], copied[0]); // Output: 2 2

// Typed arrays are iterable and have length, byteLength, byteOffset, and buffer
// properties. They are not arrays: Array.isArray returns false.

// ============================================================================
// 3. DataView
// ============================================================================

/*
 * DataView reads and writes any numeric type at any byte offset with an
 * explicit endianness flag. It is the correct tool for binary formats such as
 * PNG chunks, WAV headers, and network packets.
 */

const packet = new ArrayBuffer(6);
const view = new DataView(packet);

// setUint16(byteOffset, value, littleEndian)
view.setUint16(0, 1024, false); // big-endian
view.setFloat32(2, 3.5, true); // little-endian

console.log(view.getUint16(0, false)); // Output: 1024
console.log(view.getFloat32(2, true)); // Output: 3.5

// The third argument is a boolean: false for big-endian, true for little-endian.
// Omitting it defaults to big-endian. Network byte order is big-endian.

// ============================================================================
// 4. TextEncoder and TextDecoder
// ============================================================================

/*
 * TextEncoder converts a string to UTF-8 bytes. TextDecoder converts bytes back
 * to a string. Neither handles other encodings on the encoding side; TextDecoder
 * can decode several legacy encodings, and invalid UTF-8 raises an error unless
 * the ignoreBOM or fatal options are configured.
 */

const encoder = new TextEncoder();
const decoder = new TextDecoder("utf-8");

const utf8Bytes = encoder.encode("Hello 🌍!");
console.log(utf8Bytes.byteLength); // Output: 11 (the emoji is four bytes)
console.log(decoder.decode(utf8Bytes)); // Output: Hello 🌍!

// fatal: true makes decoding throw on invalid sequences instead of replacing
// them with U+FFFD.
const strictDecoder = new TextDecoder("utf-8", { fatal: true });

// ============================================================================
// 5. Blob, files, and Base64
// ============================================================================

/*
 * A Blob is immutable binary data with a MIME type. Blob.text() and
 * Blob.arrayBuffer() read the contents asynchronously. URL.createObjectURL
 * creates a URL for a Blob; revoke it when finished. FormData can send Blobs to
 * a server.
 */

const jsonBlob = new Blob([JSON.stringify({ ok: true })], { type: "application/json" });
console.log(jsonBlob.size); // Output: 11
console.log(jsonBlob.type); // Output: application/json

// ---------------------------------------------------------
// 5.1 Base64
// ---------------------------------------------------------
// btoa and atob convert between binary strings and Base64. They throw on code
// points above U+00FF, so strings must be encoded to bytes first.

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

// Native Uint8Array.toBase64 and Uint8Array.fromBase64 are recent additions;
// check runtime support before using them.

// ============================================================================
// 6. SharedArrayBuffer and Atomics
// ============================================================================

/*
 * A SharedArrayBuffer can be accessed by the main thread and Web Workers at the
 * same time. Without synchronization, concurrent reads and writes are subject to
 * race conditions. Atomics provides indivisible operations on integer typed
 * arrays backed by shared memory.
 *
 * In browsers, SharedArrayBuffer requires cross-origin isolation: the document
 * must be served with COOP: same-origin and COEP: require-corp. Atomics.wait
 * cannot block the main thread in browsers; it is intended for workers.
 */

const shared = new SharedArrayBuffer(4);
const sharedInt = new Int32Array(shared);

Atomics.store(sharedInt, 0, 10);
Atomics.add(sharedInt, 0, 5);
console.log(Atomics.load(sharedInt, 0)); // Output: 15

// Atomics.compareExchange and Atomics.wait/notify support locks and queues.
// Do not run blocking waits on the main thread.

// ============================================================================
// 7. Common errors and edge cases
// ============================================================================

/*
 * 1. Reading or writing an ArrayBuffer directly; use a view.
 * 2. Expecting Int32Array to match a network structure without checking byte
 *    order; typed arrays use platform order.
 * 3. Writing out-of-range values into a typed array; integers wrap or clamp.
 * 4. Using btoa on Unicode text; encode to UTF-8 bytes first.
 * 5. Forgetting to revoke object URLs created with URL.createObjectURL.
 * 6. Sharing an ArrayBuffer between views and assuming isolation; views share
 *    memory.
 * 7. Calling Atomics.wait on the main thread; it throws.
 * 8. Using SharedArrayBuffer without cross-origin isolation; it is unavailable.
 * 9. Treating typed arrays as arrays; Array methods other than the typed array
 *    methods are not available.
 * 10. Using BigInt64Array with Number values; its elements are BigInt.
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
