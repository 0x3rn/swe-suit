/**
 * ============================================================================
 * JAVASCRIPT MASTERCLASS: TOPIC 22 - BINARY DATA & TYPED ARRAYS
 * (ArrayBuffer, TypedArrays, DataView, TextEncoder, SharedArrayBuffer & Atomics)
 * ============================================================================
 * Standard JS Arrays (`[1, "hi", true]`) are super flexible, but slow and heavy
 * for raw binary data like images, audio waveforms, video streams, file uploads,
 * cryptography, WebGL 3D graphics, or binary WebSocket packets.
 *
 * JavaScript splits raw binary handling into TWO simple pieces:
 *   1. ArrayBuffer: A raw, fixed-size block of bytes in memory (like a blank tape).
 *                   You CANNOT read or write an ArrayBuffer directly!
 *   2. A VIEW:      A lens placed over the buffer so you can read/write bytes:
 *                   - TypedArrays (`Uint8Array`, `Int32Array`, `Float64Array`, etc.)
 *                   - `DataView` (for mixed data types & byte-order control)
 *
 * No external tutorials needed. Let's master binary data in JavaScript.
 */


// ============================================================================
// PART 1: ArrayBuffer & TypedArrays
// ============================================================================

// Allocate 8 raw bytes (initialized to all 0s)
const buffer = new ArrayBuffer(8);
console.log("1A. Buffer byteLength:", buffer.byteLength); // 8

// Place a Uint8Array view over it (8 slots of unsigned integers 0..255):
const bytes = new Uint8Array(buffer);
bytes[0] = 72;  // 'H' in ASCII
bytes[1] = 105; // 'i' in ASCII
bytes[2] = 33;  // '!' in ASCII
console.log("1B. Uint8Array view:", bytes);

// Multiple views can look at the EXACT SAME underlying memory!
// Int32Array reads 4 bytes at a time -> our 8-byte buffer holds 2 32-bit ints!
const ints = new Int32Array(buffer);
console.log("1C. Same buffer as Int32Array (length 2):", ints.length);

// Common TypedArray types:
// - Uint8Array:        0 to 255 (raw bytes, files, UTF-8)
// - Uint8ClampedArray: 0 to 255, clamps overflow instead of wrapping (Canvas RGBA pixels!)
// - Int16Array / Uint16Array: 16-bit integers
// - Int32Array / Uint32Array: 32-bit integers
// - Float32Array / Float64Array: decimals (WebGL coordinates, audio samples)
// - BigInt64Array / BigUint64Array: 64-bit BigInts

// Quick clamping demo (why Canvas uses Uint8ClampedArray for RGB colors 0-255):
const pixel = new Uint8ClampedArray([300, -20, 128]);
console.log("1D. Uint8ClampedArray clamps safely:", pixel); // [255, 0, 128]


// ============================================================================
// PART 2: DataView (Reading Mixed Binary Formats & Endianness)
// ============================================================================
/*
 * Network packets and binary file headers (like PNG or WAV) mix different sizes
 * in one buffer (e.g., a 2-byte header followed by a 4-byte float).
 * `DataView` lets you read/write ANY numeric type at ANY byte offset and specify
 * byte order (little-endian vs big-endian)!
 */

const packet = new ArrayBuffer(6);
const view = new DataView(packet);

// Write a 16-bit unsigned int at byte 0 (big-endian = false -> network order)
view.setUint16(0, 1024, false);
// Write a 32-bit float at byte 2 (little-endian = true)
view.setFloat32(2, 3.5, true);

console.log("2A. Read Uint16 (offset 0):", view.getUint16(0, false)); // 1024
console.log("2B. Read Float32 (offset 2):", view.getFloat32(2, true)); // 3.5


// ============================================================================
// PART 3: TextEncoder & TextDecoder (Strings <-> UTF-8 Bytes)
// ============================================================================
/*
 * The standard, modern way to convert JavaScript strings into raw UTF-8 bytes
 * (for hashing, encryption, streams, or files) and back again!
 */

const encoder = new TextEncoder(); // Always encodes to UTF-8
const decoder = new TextDecoder("utf-8");

const utf8Bytes = encoder.encode("Hello 🌍!");
console.log("3A. UTF-8 byte length (emoji = 4 bytes!):", utf8Bytes.byteLength); // 11
console.log("3B. Decoded back to string:", decoder.decode(utf8Bytes));          // "Hello 🌍!"


// ============================================================================
// PART 4: Blob & Base64 Encoding
// ============================================================================
/*
 * - `Blob` (Binary Large Object): Represents immutable file-like binary data
 *   with a MIME type (e.g., "application/json", "image/png"). Used for file
 *   downloads, uploads (`FormData`), and `URL.createObjectURL(blob)`.
 * - Base64: Encodes binary bytes into safe ASCII text (e.g., data URLs).
 */

const jsonBlob = new Blob([JSON.stringify({ ok: true })], { type: "application/json" });
console.log("4A. Blob size:", jsonBlob.size, "| type:", jsonBlob.type);

// Classic btoa/atob (ASCII only — crashes on emojis unless you UTF-8 encode first!)
const asciiBase64 = btoa("JavaScript");
console.log("4B. Base64 encode/decode:", asciiBase64, "->", atob(asciiBase64));

// Modern ES2025/2026 Uint8Array Base64/Hex helpers (when supported by runtime):
if (typeof utf8Bytes.toBase64 === "function") {
    const b64 = utf8Bytes.toBase64();
    const restored = Uint8Array.fromBase64(b64);
    console.log("4C. Native Uint8Array.toBase64 (UTF-8 safe!):", b64, "->", decoder.decode(restored));
}


// ============================================================================
// PART 5: SharedArrayBuffer & Atomics (Multi-Threaded Memory)
// ============================================================================
/*
 * Normally, Web Workers do NOT share memory — they copy/transfer messages.
 * `SharedArrayBuffer` lets the main thread and Web Workers share the EXACT same
 * raw byte buffer simultaneously for ultra-fast parallel computation!
 *
 * THE DANGER: Race conditions (two threads reading & writing at the same instant).
 * THE FIX: `Atomics` performs indivisible (atomic) thread-safe operations!
 * (Note: In browsers, SharedArrayBuffer requires Cross-Origin Isolation headers:
 *  COOP: same-origin + COEP: require-corp.)
 */

const shared = new SharedArrayBuffer(4);
const sharedInt = new Int32Array(shared);

Atomics.store(sharedInt, 0, 10);    // Thread-safe write
Atomics.add(sharedInt, 0, 5);       // Thread-safe atomic increment (10 -> 15)
console.log("5. Atomics.load result:", Atomics.load(sharedInt, 0)); // 15


/**
 * ============================================================================
 * SUMMARY OF TOPIC 22
 * ============================================================================
 * 1. ArrayBuffer: Fixed-size block of raw bytes; accessed via views.
 * 2. TypedArrays: Fast, fixed-type numeric arrays (Uint8Array, Uint8ClampedArray,
 *    Int32Array, Float64Array, BigInt64Array).
 * 3. DataView: Read/write mixed numeric types with explicit endianness.
 * 4. TextEncoder / TextDecoder: Convert Strings <-> UTF-8 Uint8Arrays cleanly.
 * 5. Blob & Base64: Package file data with MIME types and encode bytes to text.
 * 6. SharedArrayBuffer + Atomics: Thread-safe shared memory across Workers.
 */
