# PROJECT — Representation and Integrity Toolkit

## 1. Context

The ten lessons present integer representation, character encoding, and integrity primitives as separate topics. This project asks the learner to combine them in one browser tool. The tool is deliberately small: it is a correctness exercise, not a product.

The project is optional for reading the lessons and required for the module's guided practice. It has no server component and no network dependency at run time.

## 2. Functional requirements

The tool accepts two kinds of input: an integer and a text string. It produces the following outputs.

### 2.1 Integer representation

- Parse a decimal, hexadecimal (`0x`), binary (`0b`), or octal (`0o`) integer.
- Treat the value as an 8-bit register for the bit-pattern output.
- Report the 8-bit binary pattern, the 8-bit hexadecimal pattern, and the unsigned interpretation.
- Report the 8-bit two's-complement signed interpretation.
- Reject values outside the 8-bit range with a specific error that states the accepted range.
- Reject malformed input with a specific error that names the offending character or prefix.
- Show the result of `A &amp; 0xFF`, and explain that this operation selects the low 8 bits.

### 2.2 Text representation

- Accept any Unicode text that the browser's text input can hold.
- Report the UTF-8 bytes in hexadecimal.
- Report the Unicode code points as `U+XXXX` values.
- Report the UTF-16 code unit count and the Unicode code point count.
- Report the grapheme cluster count using `Intl.Segmenter` when available, with a documented fallback.
- Report the NFC and NFD forms and state whether they are equal as raw strings.
- Reject empty input with a specific message rather than displaying misleading zero counts.

### 2.3 Integrity values

- Compute the CRC-32 (IEEE 802.3, reflected polynomial `0xEDB88320`) of the UTF-8 bytes.
- Compute the SHA-256 digest of the same bytes using `crypto.subtle` or an equivalent local implementation.
- Display both as uppercase hexadecimal.
- State in the interface that CRC-32 detects accidental corruption and is not a security control.
- Label SHA-256 as a cryptographic digest, and do not imply that it authenticates the input without a key or signature.

### 2.4 Interface and safety

- Every input has a visible `<label>`.
- Errors are announced through an `aria-live` region and are not communicated by color alone.
- The tool renders user input as text, never as HTML. Do not use `innerHTML` with untrusted values.
- The tool must not use `eval`, `new Function`, or a network request.
- Keyboard-only operation must be possible.
- A copy button is optional but, if present, must copy the exact displayed value.

## 3. Acceptance criteria

Each row is a test case. "Input" means the value entered in the tool; "Expected" means the displayed value. All hexadecimal byte values are uppercase and space-separated.

### 3.1 Integer cases

| ID | Input | Expected binary | Expected hex | Unsigned | Signed (int8) |
| :-- | :--- | :--- | :--- | :--- | :--- |
| I1 | `42` | `00101010` | `2A` | `42` | `42` |
| I2 | `-5` | `11111011` | `FB` | `251` | `-5` |
| I3 | `255` | `11111111` | `FF` | `255` | `-1` |
| I4 | `-128` | `10000000` | `80` | `128` | `-128` |
| I5 | `127` | `01111111` | `7F` | `127` | `127` |
| I6 | `0x2A` | `00101010` | `2A` | `42` | `42` |
| I7 | `0b11111011` | `11111011` | `FB` | `251` | `-5` |
| I8 | `0o52` | `00101010` | `2A` | `42` | `42` |
| I9 | `256` | error | error | error | error |
| I10 | `-129` | error | error | error | error |
| I11 | `12x` | error | error | error | error |
| I12 | empty | error | error | error | error |

For I1 through I8, the tool must also show `A &amp; 0xFF` equal to the unsigned value.

### 3.2 Text cases

| ID | Input | UTF-8 bytes | Code points | UTF-16 units | Graphemes | NFC/NFD |
| :-- | :--- | :--- | :--- | :--- | :--- | :--- |
| T1 | `A` | `41` | 1 (`U+0041`) | 1 | 1 | equal |
| T2 | `é` (U+00E9) | `C3 A9` | 1 (`U+00E9`) | 1 | 1 | not equal to its NFD form before normalization; equal after NFC |
| T3 | `e` + U+0301 | `65 CC 81` | 2 (`U+0065`, `U+0301`) | 2 | 1 | not equal to its NFC form before normalization; equal after NFC |
| T4 | `🚀` | `F0 9F 9A 80` | 1 (`U+1F680`) | 2 (`D83D`, `DE80`) | 1 | equal |
| T5 | `👨‍👩‍👧‍👦` | 25 bytes | 7 | 11 | 1 | equal |
| T6 | `café` | `63 61 66 C3 A9` | 5 | 5 | 5 | equal |
| T7 | empty | error | error | error | error | error |

For T5, the 25 bytes are `F0 9F 91 A8 E2 80 8D F0 9F 91 A9 E2 80 8D F0 9F 91 A7 E2 80 8D F0 9F 91 A6`: four four-byte emoji (16 bytes) plus three three-byte ZWJ separators (9 bytes). The exact bytes must be computed from the input; the expected count is 25. The code point count is 7, the UTF-16 code unit count is 11, and the grapheme count is 1.

### 3.3 Integrity cases

| ID | Input | UTF-8 bytes | CRC-32 | SHA-256 |
| :-- | :--- | :--- | :--- | :--- |
| H1 | `123456789` | `31 32 33 34 35 36 37 38 39` | `CBF43926` | `15E2B0D3C33891EBB0F1EF609EC419420C20E320CE94C65FBC8C3312448EB225` |
| H2 | `café` | `63 61 66 C3 A9` | `98AD42B5` | `850F7DC43910FF890F8879C0ED26FE697C93A067AD93A7D50F466A7028A9BF4E` |
| H3 | `A` | `41` | `D3D99E8B` | `559AEAD08264D5795D3909718CDD05ABD49572E84FE55590EEF31A88A08FDFFD` |
| H4 | `🚀` | `F0 9F 9A 80` | `377BD7C6` | `EBBC0B2870EB323F2B6CFFA5C493CEEF81AE7EB36AFC73D4E0367301631DAEC5` |

### 3.4 Error and boundary cases

- Input `0x` with no digits must produce a specific error.
- Input with leading or trailing whitespace may be trimmed, but the interface must state that it trims.
- Input `-0` must display `00000000` and signed `0`; the sign bit is not part of an integer's stored value.
- Input `0xFF` must be accepted as `255` and displayed as `11111111`.
- Input `0b00000000` must be accepted as `0`.
- A text string containing a lone surrogate must be rejected or explicitly replaced with U+FFFD; the interface must state which behavior it uses.
- A text string with a combining mark must show the mark as a separate code point but count the grapheme cluster correctly.
- A string of 1,000 `A` characters must not freeze the interface, and the byte count must be `1000`.

## 4. Reference oracle

The integrity values in section 3.3 can be checked independently with Node.js from the module directory. The following command computes the CRC-32 and SHA-256 values for the four inputs:

```powershell
node -e "const c=require('crypto');const t=new Uint32Array(256);for(let i=0;i<256;i++){let x=i;for(let k=0;k<8;k++)x=(x&1)?(0xEDB88320^(x>>>1)):(x>>>1);t[i]=x>>>0;}const crc=s=>{let x=0xFFFFFFFF;for(const b of Buffer.from(s,'utf8'))x=t[(x^b)&255]^(x>>>8);return ((x^0xFFFFFFFF)>>>0).toString(16).toUpperCase().padStart(8,'0');};for(const s of ['123456789','café','A','🚀'])console.log(JSON.stringify(s),crc(s),c.createHash('sha256').update(s,'utf8').digest('hex').toUpperCase());"
```

The expected output is:

```text
"123456789" CBF43926 15E2B0D3C33891EBB0F1EF609EC419420C20E320CE94C65FBC8C3312448EB225
"café" 98AD42B5 850F7DC43910FF890F8879C0ED26FE697C93A067AD93A7D50F466A7028A9BF4E
"A" D3D99E8B 559AEAD08264D5795D3909718CDD05ABD49572E84FE55590EEF31A88A08FDFFD
"🚀" 377BD7C6 EBBC0B2870EB323F2B6CFFA5C493CEEF81AE7EB36AFC73D4E0367301631DAEC5
```

This command tests the reference values, not the learner's interface. The interface must be checked against the same inputs in the browser.

## 5. Rubric

| Criterion | Weight | Lesson that teaches it |
| :--- | :-- | :--- |
| Integer parsing accepts decimal, `0x`, `0b`, and `0o`, and rejects malformed input with a specific error. | 15% | Lesson 1 |
| 8-bit binary, hexadecimal, unsigned, and two's-complement outputs are correct for all integer cases. | 20% | Lesson 1 |
| Overflow and out-of-range behavior is explicit and does not silently wrap. | 10% | Lesson 1 |
| UTF-8 bytes, code points, UTF-16 units, and grapheme counts are correct for all text cases. | 20% | Lesson 3 |
| NFC and NFD behavior is shown correctly and is not confused with security normalization. | 10% | Lesson 3 |
| CRC-32 and SHA-256 values match the reference vectors for the same bytes. | 15% | Lesson 10 |
| The interface states the limits of CRC-32 and SHA-256 instead of treating either as authentication. | 5% | Lesson 10 |
| Errors are accessible, labels are present, and no untrusted input is rendered as HTML. | 5% | Lessons 3 and 10 |

A passing implementation meets every criterion. A partial implementation may earn partial credit, but the rubric is not a substitute for the acceptance cases.

## 6. Constraints and non-goals

- No network access at run time.
- No third-party library is required. The browser's `TextEncoder`, `Intl.Segmenter`, and `crypto.subtle` are sufficient, with a documented fallback for environments that lack `Intl.Segmenter`.
- The tool is not a password manager, a file-integrity service, or a cryptographic library. It must not be presented as one.
- The tool does not need to support integers wider than 8 bits, although it may offer a wider view as an extension.
- The tool does not need to parse or generate compressed data. Compression is covered conceptually in Lesson 10 and is not part of this project.
