/**
 * 02 — Computer Science Fundamentals: Interview Prep (Basic, Q1–Q100)
 * Topics: Binary & Bitwise (1–20), Boolean Logic & Circuits (21–40),
 *         ASCII/Unicode/UTF-8 (41–60), IEEE 754 & Precision (61–80),
 *         Compilers, Interpreters, ASTs, Bytecode & JIT (81–100)
 */

const csFundamentalsBasic = [
  // === BINARY, HEXADECIMAL, TWO'S COMPLEMENT & BITWISE LOGIC (1–20) ===
  {
    id: 1,
    topic: "Binary & Number Systems",
    question: "What is a bit, a nibble, and a byte?",
    answer: "A bit (binary digit) holds a single 0 or 1. A nibble is 4 bits (0–15, matching one hex digit). A byte is 8 bits, capable of representing 2^8 = 256 distinct values (0–255 unsigned or -128 to +127 signed)."
  },
  {
    id: 2,
    topic: "Binary & Number Systems",
    question: "Why do software engineers use hexadecimal (base 16) so frequently?",
    answer: "Because 16 = 2^4, every single hexadecimal digit (0–9, A–F) maps cleanly to exactly 4 binary bits with zero remainder. That makes 8-bit bytes (2 hex chars), 24-bit RGB colors (#7c3aed), UTF-8 bytes, and 64-bit memory addresses 4x shorter and far easier to read than raw binary."
  },
  {
    id: 3,
    topic: "Binary & Number Systems",
    question: "Where is octal (base 8) still commonly encountered in modern software engineering?",
    answer: "In Unix/Linux POSIX file permissions (such as chmod 755 or chmod 644), because each octal digit represents exactly 3 bits corresponding to Read (4), Write (2), and Execute (1) for Owner, Group, and Others."
  },
  {
    id: 4,
    topic: "Two's Complement",
    question: "What is Two's Complement and why do all modern CPUs use it for signed integers?",
    answer: "Two's complement represents signed integers by giving the Most Significant Bit (MSB) a negative weight of -2^(N-1). It eliminates the duplicate -0 problem of sign-magnitude representation and allows the exact same hardware adder circuit to perform both addition and subtraction seamlessly."
  },
  {
    id: 5,
    topic: "Two's Complement",
    question: "How do you quickly negate a binary number in Two's Complement?",
    answer: "Invert every bit (bitwise NOT, also called one's complement) and add 1. For example, in 8-bit: +5 is 00000101 -> invert to 11111010 -> add 1 -> 11111011 (-5)."
  },
  {
    id: 6,
    topic: "Two's Complement",
    question: "What is the value of all 1-bits (e.g. 0xFF in int8 or 0xFFFFFFFF in int32) in Two's Complement?",
    answer: "All 1-bits always equals -1 in any bit width of Two's Complement. Adding 1 to all 1-bits overflows the carry bit out and leaves all 0-bits (0)."
  },
  {
    id: 7,
    topic: "Two's Complement",
    question: "Why is the signed integer range asymmetric (e.g., int8 goes from -128 to +127)?",
    answer: "Out of 256 patterns, 128 patterns have MSB = 1 (negative values -128 to -1) and 128 patterns have MSB = 0 (non-negative values 0 to +127). Because 0 takes one of the non-negative slots, the maximum positive value is one smaller in magnitude than the minimum negative value."
  },
  {
    id: 8,
    topic: "Integer Overflow",
    question: "What happens when an 8-bit signed integer at +127 has 1 added to it?",
    answer: "0b01111111 (+127) + 1 becomes 0b10000000, which wraps around to -128 in modular two's complement arithmetic. In C/C++, signed overflow is formally Undefined Behavior, meaning optimizing compilers may assume it never happens and eliminate safety checks."
  },
  {
    id: 9,
    topic: "Integer Overflow",
    question: "What is the Year 2038 Problem?",
    answer: "Legacy 32-bit Unix systems store time as a signed 32-bit integer counting seconds since January 1, 1970 UTC. On January 19, 2038 at 03:14:07 UTC, it reaches 2,147,483,647 and overflows to -2,147,483,648 (December 13, 1901). Modern systems solve this by using 64-bit timestamps."
  },
  {
    id: 10,
    topic: "Integer Overflow",
    question: "Why is `mid = (low + high) / 2` a classic bug in fixed-width languages like Java or C, and how do you fix it?",
    answer: "When low and high are both large positive int32 values, `low + high` can exceed 2,147,483,647 and wrap negative, causing an out-of-bounds array crash. Fix it with `low + ((high - low) >> 1)` (or `(low + high) >>> 1` in Java)."
  },
  {
    id: 11,
    topic: "Bitwise Operations",
    question: "How do you check whether an integer `n` is even or odd using bitwise logic?",
    answer: "Check `(n & 1) === 0` for even or `(n & 1) === 1` for odd. The least significant bit (weight 2^0 = 1) is 1 if and only if the integer is odd."
  },
  {
    id: 12,
    topic: "Bitwise Operations",
    question: "What is a bitmask, and how do you set, clear, toggle, and test bit `k`?",
    answer: "A bitmask is an integer with specific bits turned on (e.g. `mask = 1 << k`). Set bit k: `x |= (1 << k)`. Clear bit k: `x &= ~(1 << k)`. Toggle bit k: `x ^= (1 << k)`. Test bit k: `(x & (1 << k)) !== 0`."
  },
  {
    id: 13,
    topic: "Bitwise Operations",
    question: "What is the difference between arithmetic right shift (`>>`) and logical right shift (`>>>`)?",
    answer: "Arithmetic right shift (`>>`) fills newly vacated leftmost bits with copies of the original sign bit (sign extension), preserving the sign of negative numbers. Logical right shift (`>>>`) always fills the leftmost bits with 0, treating the value as unsigned."
  },
  {
    id: 14,
    topic: "Bitwise Operations",
    question: "Why is `x & (x - 1)` a famous bitwise trick?",
    answer: "For any positive integer x, `x & (x - 1)` clears the lowest set `1` bit. Therefore, a positive integer `x` is an exact power of 2 if and only if `(x > 0) && ((x & (x - 1)) === 0)` (and repeating it counts set bits, Brian Kernighan's algorithm)."
  },
  {
    id: 15,
    topic: "Bitwise Operations",
    question: "What are the key algebraic properties of XOR (`^`) that engineers exploit?",
    answer: "XOR is commutative and associative, `x ^ 0 = x`, `x ^ x = 0`, and `(x ^ k) ^ k = x`. This powers single-number deduplication, RAID-5 parity recovery, diffing/toggling bitflags, and stream cipher encryption."
  },
  {
    id: 16,
    topic: "Binary & Endianness",
    question: "What is the difference between Little-Endian and Big-Endian byte order?",
    answer: "Endianness defines the order in which multi-byte numbers are stored in memory. Little-endian (x86_64, modern ARM) stores the least significant byte at the lowest address. Big-endian (Network Byte Order in TCP/IP headers) stores the most significant byte first."
  },
  {
    id: 17,
    topic: "Bitwise Operations",
    question: "How does JavaScript handle bitwise operators even though JS Numbers are 64-bit floats?",
    answer: "Before applying bitwise operators (`&`, `|`, `^`, `~`, `<<`, `>>`), JavaScript converts operands to 32-bit signed integers (`ToInt32`), discarding bits above 32 (and fractional parts). For 64-bit+ bitwise math, JavaScript provides `BigInt`."
  },
  {
    id: 18,
    topic: "Bitwise Operations",
    question: "How are 24-bit RGB colors like `#7c3aed` packed into a single 32-bit integer?",
    answer: "Each color channel (Red, Green, Blue) uses 8 bits (0–255): `packed = (r << 16) | (g << 8) | b`. To unpack them back out: `r = (packed >> 16) & 0xFF`, `g = (packed >> 8) & 0xFF`, `b = packed & 0xFF`."
  },
  {
    id: 19,
    topic: "Binary & Number Systems",
    question: "What is the difference between KB (kilobyte, 1000) and KiB (kibibyte, 1024)?",
    answer: "SI decimal prefixes use powers of 10 (1 KB = 1,000 bytes, 1 GB = 10^9 bytes — used by SSD/HDD manufacturers and networking speeds). IEC binary prefixes use powers of 2 (1 KiB = 1,024 bytes, 1 GiB = 2^30 = 1,073,741,824 bytes — used by OS RAM reporting)."
  },
  {
    id: 20,
    topic: "Integer Overflow",
    question: "Why can unsigned integer overflow in `malloc(count * elemSize)` become a critical security vulnerability?",
    answer: "If an attacker controls `count` so that `count * elemSize` wraps around 32-bit or 64-bit space to a tiny number (say 16 bytes), `malloc` succeeds with a tiny buffer. When the program copies `count` items into that 16-byte buffer, it triggers a massive heap buffer overflow."
  },

  // === BOOLEAN ALGEBRA, LOGIC GATES & DIGITAL CIRCUITS (21–40) ===
  {
    id: 21,
    topic: "Boolean Algebra",
    question: "What is Boolean algebra and why is it foundational to computing?",
    answer: "Boolean algebra is a branch of mathematics operating solely on two truth values: True (1) and False (0) with operators AND, OR, and NOT. Claude Shannon showed in 1937 that electrical switching circuits directly implement Boolean algebra, making digital CPUs possible."
  },
  {
    id: 22,
    topic: "Logic Gates",
    question: "How do AND, OR, and XOR gates differ on input (1, 1)?",
    answer: "On input (1, 1): AND outputs 1, OR outputs 1, and XOR (Exclusive OR) outputs 0 because XOR is true only when its inputs differ."
  },
  {
    id: 23,
    topic: "Logic Gates",
    question: "What does it mean that NAND and NOR are 'universal' (functionally complete) gates?",
    answer: "Any Boolean function and any digital circuit—NOT, AND, OR, XOR, adders, multiplexers, and complete CPUs—can be constructed solely by wiring NAND gates together (or solely from NOR gates). For example, `NOT(A) = NAND(A, A)`."
  },
  {
    id: 24,
    topic: "De Morgan's Laws",
    question: "State De Morgan's two laws and give a real coding example.",
    answer: "Law 1: `!(A && B) === (!A || !B)`. Law 2: `!(A || B) === (!A && !B)`. Coding example: checking 'neither admin nor owner' is `!(isAdmin || isOwner)`, which safely simplifies to `!isAdmin && !isOwner` (flipping `||` to `&&`)."
  },
  {
    id: 25,
    topic: "Boolean Algebra",
    question: "What is short-circuit evaluation in programming languages?",
    answer: "In `A && B`, if `A` is false, the whole expression is guaranteed false so `B` is never evaluated. In `A || B`, if `A` is true, `B` is skipped. Engineers rely on this for null-guards like `user && user.email` and avoiding unnecessary expensive calls."
  },
  {
    id: 26,
    topic: "Boolean Algebra",
    question: "What is a truth table, and how many rows does an N-variable truth table have?",
    answer: "A truth table exhaustively lists every possible combination of 0/1 inputs alongside the resulting output. An N-variable truth table always has `2^N` rows (e.g., 3 variables -> 8 rows; 4 variables -> 16 rows)."
  },
  {
    id: 27,
    topic: "Digital Circuits",
    question: "How does a 1-bit Half-Adder work, and what is its limitation?",
    answer: "A Half-Adder adds two 1-bit inputs A and B using one XOR gate (`Sum = A ^ B`) and one AND gate (`Carry = A & B`). Its limitation is that it has no `CarryIn` input, so it cannot be chained directly to handle carries from lower bit positions."
  },
  {
    id: 28,
    topic: "Digital Circuits",
    question: "How does a Full-Adder extend a Half-Adder to enable 64-bit CPU addition?",
    answer: "A Full-Adder accepts three inputs (`A`, `B`, `CarryIn`) and outputs `Sum = (A ^ B) ^ CarryIn` and `CarryOut = (A & B) | (CarryIn & (A ^ B))`. Chaining 64 Full-Adders (with lookahead optimizations) builds a 64-bit binary adder."
  },
  {
    id: 29,
    topic: "Digital Circuits",
    question: "What is the difference between combinational logic and sequential logic?",
    answer: "Combinational logic (adders, multiplexers, decoders) has outputs that depend purely on current inputs—no memory. Sequential logic (latches, flip-flops, registers, state machines) uses feedback and clock signals so outputs depend on both current inputs and stored past state."
  },
  {
    id: 30,
    topic: "Digital Circuits",
    question: "What is a Multiplexer (MUX) and what software construct is it analogous to?",
    answer: "A Multiplexer selects one of several data input lines and forwards it to a single output line based on selector control bits. In software, it is the hardware equivalent of a ternary expression (`sel ? b : a`) or `switch` statement."
  },
  {
    id: 31,
    topic: "Digital Circuits",
    question: "What is a D Flip-Flop and why is it essential for CPUs?",
    answer: "A D Flip-Flop stores 1 bit of state and only updates its output `Q` to match input `D` on the rising (or falling) edge of the clock signal. Groups of flip-flops form CPU registers and synchronize data cleanly between pipeline stages."
  },
  {
    id: 32,
    topic: "CPU Architecture",
    question: "What is a CPU clock cycle, and how long is 1 cycle on a 4 GHz processor?",
    answer: "A clock cycle is one oscillation of the crystal clock synchronizing state transitions across the chip. At 4 GHz (4 billion cycles/sec), one cycle lasts just 0.25 nanoseconds (250 picoseconds)."
  },
  {
    id: 33,
    topic: "Digital Circuits",
    question: "What is propagation delay and how does it limit maximum CPU clock speed?",
    answer: "Propagation delay is the physical time electrical signals take to travel through transistors and settle to a stable 0 or 1. The longest combinational path between two flip-flops (the critical path) must settle faster than one clock period, or the CPU latches corrupted bits."
  },
  {
    id: 34,
    topic: "Digital Circuits",
    question: "What does a CPU's ALU (Arithmetic Logic Unit) do?",
    answer: "The ALU is the combinational heart of a CPU core that executes integer arithmetic (addition, subtraction via two's complement) and bitwise/logical operations (AND, OR, XOR, shifts, comparisons) while setting status flags like Zero, Carry, and Overflow."
  },
  {
    id: 35,
    topic: "Boolean Algebra",
    question: "What is the difference between bitwise `&` / `|` and logical `&&` / `||` in C/JS/Java?",
    answer: "Bitwise `&` and `|` operate bit-by-bit across all bits of integers and always evaluate both operands. Logical `&&` and `||` treat operands as booleans, return boolean/short-circuited values, and skip evaluating the right-hand side when the result is already determined."
  },
  {
    id: 36,
    topic: "Boolean Algebra",
    question: "What is a Karnaugh map (K-map) used for in digital design?",
    answer: "A Karnaugh map is a visual grid method for simplifying Boolean algebra expressions with 2–5 variables so engineers can build the same truth table with fewer physical logic gates, reducing chip area, power, and delay."
  },
  {
    id: 37,
    topic: "Digital Circuits",
    question: "What is a Ripple-Carry Adder's performance bottleneck, and how do modern CPUs beat it?",
    answer: "In a naive Ripple-Carry Adder, bit 63 must wait for the carry bit to ripple sequentially through bits 0..62 (O(N) gate delay). Modern CPUs use Carry-Lookahead or Kogge-Stone parallel prefix adders to compute carries in O(log N) gate depth."
  },
  {
    id: 38,
    topic: "Digital Circuits",
    question: "How is SRAM (CPU cache) physically different from DRAM (main system RAM)?",
    answer: "SRAM (Static RAM) uses 6 transistors per bit arranged as flip-flop latches—extremely fast and needs no refresh, but expensive and larger (used in L1/L2/L3 caches). DRAM (Dynamic RAM) uses 1 transistor + 1 tiny capacitor per bit—much denser and cheaper, but leaks charge and must be refreshed thousands of times per second."
  },
  {
    id: 39,
    topic: "Boolean Algebra",
    question: "Why do SQL `WHERE` clauses sometimes behave unexpectedly with `NULL` compared to standard 2-valued Boolean logic?",
    answer: "SQL uses Three-Valued Logic (TRUE, FALSE, UNKNOWN). Comparing `col = NULL` or `col != NULL` evaluates to UNKNOWN (not TRUE!), and `NOT (UNKNOWN)` is still UNKNOWN. That is why SQL requires `IS NULL` / `IS NOT NULL`."
  },
  {
    id: 40,
    topic: "Boolean Algebra",
    question: "What is boolean absorption (`A || (A && B) === A`) and why is it useful in refactoring?",
    answer: "If `A` is true, `A || (A && B)` is already true regardless of `B`; if `A` is false, both terms are false. Recognizing absorption lets you delete redundant nested conditions like `if (isAdmin || (isAdmin && isVerified))` -> `if (isAdmin)`."
  },

  // === CHARACTER ENCODING, ASCII, UNICODE & UTF-8 (41–60) ===
  {
    id: 41,
    topic: "Character Encoding",
    question: "What is ASCII and how many characters does it define?",
    answer: "ASCII (American Standard Code for Information Interchange) is a 7-bit character encoding defining 128 characters (codes 0–127): 33 non-printable control characters (like newline 10, tab 9, NUL 0) and 95 printable English letters, digits, and punctuation marks."
  },
  {
    id: 42,
    topic: "Character Encoding",
    question: "What is the exact distinction between a Unicode Code Point and a Character Encoding?",
    answer: "A Unicode Code Point is an abstract unique number assigned to a symbol (e.g., `U+20AC` for `€`, ranging from `U+0000` to `U+10FFFF`). A Character Encoding (UTF-8, UTF-16, UTF-32) is the concrete binary rule for serializing those code points into bytes in memory, files, or network packets."
  },
  {
    id: 43,
    topic: "UTF-8",
    question: "How many bytes does UTF-8 use per Unicode code point?",
    answer: "UTF-8 is variable-width, using 1 to 4 bytes: 1 byte for ASCII (`U+0000–U+007F`), 2 bytes for Latin/Greek/Cyrillic/Arabic (`U+0080–U+07FF`), 3 bytes for CJK & symbols like `€` (`U+0800–U+FFFF`), and 4 bytes for emoji and astral scripts (`U+10000–U+10FFFF`)."
  },
  {
    id: 44,
    topic: "UTF-8",
    question: "Why did UTF-8 win as the dominant encoding on the web and in modern APIs?",
    answer: "UTF-8 is 100% backward-compatible with ASCII, compact for HTML/JSON/code, has zero endianness ambiguity (no BOM required), never embeds stray 0x00 NUL bytes inside multi-byte sequences (safe for C strings), and is self-synchronizing."
  },
  {
    id: 45,
    topic: "UTF-8",
    question: "What makes UTF-8 'self-synchronizing'?",
    answer: "Leading bytes always start with bit patterns `0`, `110`, `1110`, or `11110`, while continuation bytes ALWAYS start with `10`. If you land at an arbitrary byte offset in a stream, you can immediately tell whether you are at a character boundary or skip at most 3 bytes to resync."
  },
  {
    id: 46,
    topic: "UTF-16 & Surrogate Pairs",
    question: "What is a UTF-16 surrogate pair, and why does `\"🚀\".length` return 2 in JavaScript?",
    answer: "UTF-16 stores characters in 16-bit code units. Code points above `U+FFFF` (like `🚀 = U+1F680`) cannot fit in 16 bits, so UTF-16 encodes them using TWO special 16-bit units (a high surrogate `0xD800–0xDBFF` + a low surrogate `0xDC00–0xDFFF`). JavaScript's `.length` counts UTF-16 code units, not characters."
  },
  {
    id: 47,
    topic: "Unicode Graphemes",
    question: "Why does `\"👨‍👩‍👧‍👦\"` have length 11 in JavaScript, 7 in Python, 25 in Go/UTF-8 bytes, yet looks like 1 character?",
    answer: "The family emoji is an Extended Grapheme Cluster built from 4 person emoji (each 1 code point / 2 UTF-16 units / 4 UTF-8 bytes) glued together by 3 Zero-Width Joiner (`U+200D`, 1 UTF-16 unit / 3 UTF-8 bytes) code points: 4*2+3 = 11 UTF-16 units, 4+3 = 7 code points, 4*4+3*3 = 25 UTF-8 bytes, and 1 visual grapheme."
  },
  {
    id: 48,
    topic: "Unicode Graphemes",
    question: "How should you accurately count or truncate user-visible characters (like tweet limits or avatar initials) in JavaScript?",
    answer: "Use `new Intl.Segmenter('en', { granularity: 'grapheme' }).segment(str)` to iterate over true visual grapheme clusters rather than `.length` or `.slice()`, which can corrupt surrogate pairs and split combining marks or ZWJ emoji."
  },
  {
    id: 49,
    topic: "Mojibake",
    question: "What is mojibake and what is the most common cause of seeing `Ã©` instead of `é`?",
    answer: "Mojibake is garbled text produced when bytes encoded in one character encoding are decoded with a different encoding. UTF-8 encodes `é` as two bytes `0xC3 0xA9`; if decoded as Latin-1/Windows-1252, those two bytes render individually as `Ã` and `©` (`Ã©`)."
  },
  {
    id: 50,
    topic: "Unicode Normalization",
    question: "Why can two visually identical strings like `\"café\"` fail `===` equality, and how do you fix it?",
    answer: "Because `é` can be encoded either as one precomposed code point `U+00E9` (NFC) or as `'e' (U+0065)` + combining acute accent `U+0301` (NFD). Always normalize both strings with `.normalize('NFC')` before equality checks, indexing, or hashing."
  },
  {
    id: 51,
    topic: "Unicode Normalization",
    question: "What is the difference between canonical normalization (NFC/NFD) and compatibility normalization (NFKC/NFKD)?",
    answer: "NFC/NFD preserve exact visual meaning (composing/decomposing accents). NFKC/NFKD also fold compatibility equivalents—like turning full-width `Ａ` into `A`, ligature `ﬁ` into `fi`, or superscript `²` into `2`—useful for search indexing and security homoglyph checks, though lossy for display formatting."
  },
  {
    id: 52,
    topic: "UTF-8 & Databases",
    question: "Why did legacy MySQL `utf8` databases crash when users posted emoji?",
    answer: "MySQL's historical `utf8` charset (now aliased `utf8mb3`) only supported up to 3-byte UTF-8 sequences (the Basic Multilingual Plane, up to `U+FFFF`). Emoji require 4-byte UTF-8, so MySQL requires `utf8mb4` for full Unicode support."
  },
  {
    id: 53,
    topic: "Character Encoding",
    question: "What is a Byte Order Mark (BOM) and should you put one in UTF-8 files?",
    answer: "A BOM (`U+FEFF`) is a leading marker used in UTF-16/UTF-32 to indicate big-endian (`FE FF`) vs little-endian (`FF FE`). UTF-8 has no endianness, so the Unicode standard recommends NOT adding a BOM (`EF BB BF`) to UTF-8 files—it frequently breaks Unix shebangs (`#!/bin/bash`), JSON parsers, and CSV header names."
  },
  {
    id: 54,
    topic: "Character Encoding",
    question: "What is the Replacement Character `` (`U+FFFD`)?",
    answer: "It is a special Unicode character emitted by decoders whenever they encounter invalid or truncated byte sequences (such as Latin-1 bytes fed into a UTF-8 decoder, or a sliced half of a multi-byte character)."
  },
  {
    id: 55,
    topic: "UTF-8 Security",
    question: "What is an 'overlong UTF-8 encoding' and why must strict decoders reject it?",
    answer: "An overlong encoding uses more bytes than necessary for a code point (e.g., encoding ASCII `'/'` `0x2F` in 2 bytes as `0xC0 0xAF`). Historically, attackers used overlong encodings to bypass path-traversal security filters checking for `../`. RFC 3629 strictly forbids overlong sequences."
  },
  {
    id: 56,
    topic: "Character Encoding",
    question: "How does UTF-32 differ from UTF-8 and UTF-16, and why is it rarely used on disk or over the network?",
    answer: "UTF-32 uses a fixed 4 bytes (32 bits) for every single Unicode code point, allowing O(1) indexing by code point. However, it wastes 4x memory/bandwidth on ASCII text and still doesn't give O(1) indexing by visual grapheme clusters."
  },
  {
    id: 57,
    topic: "ASCII",
    question: "Why do uppercase and lowercase ASCII letters (like `'A'` = 65 and `'a'` = 97) differ by 32?",
    answer: "ASCII was intentionally designed so `'A'` (`01000001`) and `'a'` (`01100001`) differ only in bit 5 (`0x20` = 32). That allowed early hardware and C code to toggle ASCII letter case with a single bitwise XOR (`ch ^ 0x20`)."
  },
  {
    id: 58,
    topic: "Character Encoding",
    question: "Why must HTTP responses and HTML pages explicitly declare `charset=utf-8`?",
    answer: "Without an explicit `Content-Type: text/html; charset=utf-8` header or `<meta charset=\"UTF-8\">` tag in the first 1024 bytes, browsers may fall back to locale-dependent legacy encodings (like Windows-1252), causing mojibake and even XSS vulnerabilities in older browsers."
  },
  {
    id: 59,
    topic: "Character Encoding",
    question: "What is Base64, and is Base64 an encryption algorithm or a character encoding?",
    answer: "Base64 is a binary-to-text encoding (NOT encryption—it provides zero secrecy!). It maps every 3 binary bytes (24 bits) into 4 safe printable ASCII characters (6 bits each), expanding payload size by ~33% so binary data can travel safely through JSON, URLs, or email."
  },
  {
    id: 60,
    topic: "Unicode",
    question: "What is a Unicode homoglyph / IDN spoofing attack?",
    answer: "Attackers register lookalike domains using characters from different scripts—like replacing Latin `'a'` (`U+0061`) with Cyrillic `'а'` (`U+0430`)—to impersonate trusted sites like `apple.com`. Browsers mitigate this by displaying Punycode (`xn--...`) for mixed-script domains."
  },

  // === FLOATING POINT, IEEE 754 & NUMERICAL PRECISION (61–80) ===
  {
    id: 61,
    topic: "IEEE 754 Floating Point",
    question: "What are the three fields inside an IEEE 754 floating-point number?",
    answer: "Every IEEE 754 float consists of: (1) Sign bit (1 bit: 0 positive, 1 negative), (2) Biased Exponent (8 bits in float32, 11 bits in float64), and (3) Mantissa/Significand fraction (23 bits in float32, 52 bits in float64, plus an implicit leading 1 for normalized numbers)."
  },
  {
    id: 62,
    topic: "IEEE 754 Floating Point",
    question: "Why does `0.1 + 0.2 === 0.3` evaluate to `false` in JavaScript, Python, Java, C, and Rust?",
    answer: "Because 0.1 (1/10) and 0.2 (1/5) have prime factor 5 in their denominator, so they are infinite repeating fractions in base 2 (just like 1/3 = 0.333... in base 10). Rounding them to 53 bits of precision produces a tiny sum error (`0.30000000000000004`)."
  },
  {
    id: 63,
    topic: "IEEE 754 Floating Point",
    question: "Which decimal fractions CAN be represented 100% exactly in binary floating-point?",
    answer: "Only dyadic fractions—fractions whose denominator is a power of 2, such as `0.5` (1/2), `0.25` (1/4), `0.75` (3/4), `0.125` (1/8), and `0.0625` (1/16). That is why `0.5 + 0.25 === 0.75` is always exact."
  },
  {
    id: 64,
    topic: "IEEE 754 Floating Point",
    question: "Why should financial applications NEVER store currency as `float` or `double`?",
    answer: "Binary floats introduce subtle rounding drift across additions, tax percentages, and currency conversions that break accounting invariants (debits must equal credits to the exact cent). Use integer minor units (e.g., cents as `int64`/`BigInt`) or base-10 decimal types (`Decimal`, `BigDecimal`, SQL `NUMERIC`)."
  },
  {
    id: 65,
    topic: "IEEE 754 Floating Point",
    question: "What is `Number.MAX_SAFE_INTEGER` in JavaScript (`float64`), and why is it `2^53 - 1`?",
    answer: "An IEEE 754 `float64` has 52 stored mantissa bits plus 1 implicit leading bit = 53 bits of integer precision, so every integer up to `2^53 - 1 = 9,007,199,254,740,991` is uniquely representable. Above `2^53`, the spacing between adjacent floats jumps to 2, so `2^53 === 2^53 + 1` becomes `true`!"
  },
  {
    id: 66,
    topic: "IEEE 754 Floating Point",
    question: "Why do APIs like Twitter/X and Stripe serialize 64-bit database IDs as strings in JSON?",
    answer: "A signed 64-bit integer goes up to `9.22 × 10^18`, far exceeding JSON/JavaScript's safe `float64` integer ceiling (`9.007 × 10^15`). Sending raw 64-bit numeric IDs in JSON causes browsers to silently round the last digits and request the wrong record."
  },
  {
    id: 67,
    topic: "IEEE 754 Special Values",
    question: "Why does `NaN === NaN` return `false`, and how should you properly test for `NaN`?",
    answer: "IEEE 754 mandates that `NaN` (Not a Number) is unordered and never equals anything, including itself, so two independent invalid calculations (`0/0` and `Math.sqrt(-1)`) don't accidentally compare equal. Always test with `Number.isNaN(x)` (not global `isNaN()`, which coerces strings!)."
  },
  {
    id: 68,
    topic: "IEEE 754 Special Values",
    question: "How is `Infinity` represented in IEEE 754, and when does it arise?",
    answer: "Infinity is encoded with all exponent bits set to `1` and all mantissa bits set to `0` (sign bit determines `+Infinity` vs `-Infinity`). It arises from floating-point division by zero (`1.0 / 0.0`) or arithmetic overflow beyond ~`1.797 × 10^308`."
  },
  {
    id: 69,
    topic: "IEEE 754 Special Values",
    question: "Why does IEEE 754 have both `+0` and `-0`, and how can you distinguish them in JavaScript?",
    answer: "Because the sign bit is stored separately, `-0` preserves the sign of tiny underflowing negative values (useful in branch-cut calculus and physics). Although `-0 === +0` is `true`, you can distinguish them via `Object.is(x, -0)` or `1 / -0 === -Infinity`."
  },
  {
    id: 70,
    topic: "Numerical Precision",
    question: "How should you compare two floating-point results in unit tests or physics engines?",
    answer: "Compare with a tolerance (epsilon): `Math.abs(a - b) <= eps` (for values near 1, or a relative tolerance `Math.abs(a - b) <= relTol * Math.max(Math.abs(a), Math.abs(b))` when values can be very large or very small)."
  },
  {
    id: 71,
    topic: "Numerical Precision",
    question: "What is `Number.EPSILON` (~`2.22 × 10^-16`)?",
    answer: "`Number.EPSILON` is `2^-52`—the exact gap between `1.0` and the next smallest representable `float64` greater than `1.0`. Note that the gap scales with magnitude: around `10^12`, adjacent `float64` values are much further apart than `Number.EPSILON`!"
  },
  {
    id: 72,
    topic: "Numerical Precision",
    question: "Is floating-point addition associative (`(a + b) + c === a + (b + c)`)?",
    answer: "No! Because each step rounds to 53 bits, `(1e16 + 1) - 1e16` evaluates to `0` (the `+ 1` is lost in rounding), whereas `1e16 + (1 - 1e16)` evaluates to `1`. This matters hugely in parallel map-reduce sums and GPU training."
  },
  {
    id: 73,
    topic: "Numerical Precision",
    question: "What is 'catastrophic cancellation' in floating-point arithmetic?",
    answer: "Subtracting two nearly equal rounded numbers cancels out their accurate leading digits and leaves mostly rounding noise—drastically amplifying relative error. Rearranging formulas algebraically avoids it."
  },
  {
    id: 74,
    topic: "IEEE 754 Floating Point",
    question: "What are Subnormal (denormalized) numbers in IEEE 754?",
    answer: "When the exponent field is all 0s and the mantissa is non-zero, IEEE 754 drops the implicit leading 1 to represent ultra-tiny numbers near zero smoothly ('gradual underflow') rather than abruptly snapping to zero."
  },
  {
    id: 75,
    topic: "Numerical Precision",
    question: "Why is `float16` or `bfloat16` widely used in AI/ML models instead of `float64`?",
    answer: "Neural networks tolerate lower precision well, and cutting weights from 64 bits to 16 bits shrinks GPU VRAM usage by 4x and boosts matrix-multiply throughput dramatically. `bfloat16` keeps `float32`'s wide 8-bit exponent range to prevent gradient overflow while trimming mantissa bits."
  },
  {
    id: 76,
    topic: "IEEE 754 Floating Point",
    question: "What is the 'exponent bias' (127 in float32, 1023 in float64) and why does IEEE 754 use it?",
    answer: "Instead of two's complement, IEEE 754 adds a bias to the exponent so stored exponents are always unsigned integers. This clever layout means comparing two positive floats as raw unsigned bit patterns preserves their exact numerical order!"
  },
  {
    id: 77,
    topic: "Numerical Precision",
    question: "What is Banker's Rounding (Round-Half-to-Even), the default IEEE 754 rounding mode?",
    answer: "When a value lies exactly halfway between two representable numbers (e.g. `2.5` or `3.5`), it rounds to the nearest EVEN digit (`2.5 -> 2`, `3.5 -> 4`). This eliminates systematic upward bias across millions of rounded financial or statistical calculations."
  },
  {
    id: 78,
    topic: "Numerical Precision",
    question: "What is Fixed-Point arithmetic and where is it used?",
    answer: "Fixed-point stores numbers as integers with an implicit constant decimal/binary scaling factor (e.g., storing dollars as integer hundredths = cents, or audio samples on embedded DSP chips without an FPU). It guarantees exact, uniform precision across the entire range."
  },
  {
    id: 79,
    topic: "Numerical Precision",
    question: "What happens if you accumulate a small timestamp delta `dt = 0.016` into a `float32` game clock for several days?",
    answer: "As the total elapsed seconds grow large, `float32`'s ~7-digit precision spacing widens until adding `0.016` rounds completely back to the old value—causing physics, animations, and timers to jitter or freeze! Always use `float64` or integer nanoseconds for monotonic clocks."
  },
  {
    id: 80,
    topic: "Numerical Precision",
    question: "What is Kahan Summation?",
    answer: "Kahan summation is an algorithm that maintains a running compensation variable tracking tiny low-order rounding errors lost during each floating-point addition, dramatically improving accuracy when summing millions of floats."
  },

  // === COMPILERS, INTERPRETERS, ASTs, BYTECODE & JIT (81–100) ===
  {
    id: 81,
    topic: "Compilers & Interpreters",
    question: "What are the main stages of a classic compiler pipeline?",
    answer: "1) Lexing/Tokenizing (text -> tokens), 2) Parsing (tokens -> AST), 3) Semantic Analysis & Type Checking, 4) Intermediate Representation (IR) generation, 5) Optimization passes, and 6) Code Generation (emitting native machine code or VM bytecode)."
  },
  {
    id: 82,
    topic: "Compilers & Interpreters",
    question: "What is the difference between a Lexer (Tokenizer) and a Parser?",
    answer: "The Lexer scans raw characters and groups them into flat tokens (keywords, identifiers, numbers, operators) while stripping whitespace/comments. The Parser checks grammatical syntax and operator precedence, turning the flat token stream into a nested Abstract Syntax Tree (AST)."
  },
  {
    id: 83,
    topic: "ASTs",
    question: "What is an Abstract Syntax Tree (AST), and why is it called 'abstract'?",
    answer: "An AST is a tree representation of a program's hierarchical meaning (e.g., `Multiply(Add(3, 5), 2)`). It is 'abstract' because it omits concrete formatting syntax like spaces, semicolons, and grouping parentheses once precedence is captured by tree structure."
  },
  {
    id: 84,
    topic: "ASTs",
    question: "Name four everyday developer tools outside compilers that rely on ASTs.",
    answer: "1) Linters (ESLint, Ruff, Biome), 2) Code formatters (Prettier, rustfmt), 3) Transpilers & Bundlers (TypeScript `tsc`, Babel, SWC, esbuild), and 4) Automated refactoring codemods & SAST security scanners."
  },
  {
    id: 85,
    topic: "Compilers & Interpreters",
    question: "What is the difference between AOT (Ahead-of-Time) compilation and an Interpreter?",
    answer: "An AOT compiler (C, Rust, Go) translates the entire source program into native CPU machine code before execution—giving instant startup and peak speed per platform. An interpreter reads and executes source/AST/bytecode at runtime—trading peak loop speed for portability and instant edit-run cycles."
  },
  {
    id: 86,
    topic: "Bytecode & VMs",
    question: "What is Bytecode and why do CPython, JVM, and V8 all compile source code to bytecode first?",
    answer: "Bytecode is a compact, hardware-independent binary instruction set designed for a software Virtual Machine (stack-based or register-based). Compiling source to bytecode once avoids repeatedly reparsing text and gives a fast, portable intermediate target that a VM or JIT can optimize."
  },
  {
    id: 87,
    topic: "JIT Compilation",
    question: "How does Just-In-Time (JIT) compilation work?",
    answer: "A JIT runtime starts executing bytecode immediately so startup stays fast, profiles which functions run frequently ('hot paths') and what data types flow through them, and then compiles those hot functions directly into optimized native CPU machine code while the program is running."
  },
  {
    id: 88,
    topic: "JIT Compilation",
    question: "What is 'deoptimization' (bailout) in a JIT engine like V8 (Node.js/Chrome)?",
    answer: "V8 optimizes a hot function based on observed runtime assumptions (e.g., 'argument `x` is always an integer' or 'object always has shape `{a, b}`'). If a later call violates that assumption (e.g., passing a string or changing object shape), V8 safely bails out ('deoptimizes') back to unoptimized bytecode."
  },
  {
    id: 89,
    topic: "JIT Compilation",
    question: "What are Hidden Classes (Maps/Shapes) and Inline Caches in JavaScript engines?",
    answer: "Because JS objects are dynamic, engines assign each consistent property layout an internal 'Hidden Class' (like a C struct layout) so property lookups become fast fixed-offset memory reads instead of slow hash-table lookups. Initializing all object properties in the same order keeps lookups monomorphic and blazing fast."
  },
  {
    id: 90,
    topic: "Compilers",
    question: "What is an Intermediate Representation (IR) like LLVM IR, and why does it save massive engineering effort?",
    answer: "An IR decouples language front-ends (Rust, C++, Swift, Zig) from hardware back-ends (x86_64, ARM64, WebAssembly, RISC-V). Instead of writing `M × N` compilers, M languages compile to 1 shared LLVM IR, which runs shared optimizers and targets N CPUs (`M + N` effort)."
  },
  {
    id: 91,
    topic: "Compilers",
    question: "Give three common compiler optimizations.",
    answer: "1) Constant Folding (`2 * 60 * 60` replaced with `7200` at compile time), 2) Dead Code Elimination (removing unreachable branches or unused computations), and 3) Function Inlining (pasting a tiny function's body directly at the call site to eliminate call overhead)."
  },
  {
    id: 92,
    topic: "Compilers",
    question: "What is the difference between a Compiler and a Transpiler?",
    answer: "A compiler typically translates from a higher-level language down to lower-level machine code or bytecode. A transpiler (source-to-source compiler, like TypeScript -> JavaScript or Babel JSX -> JS) translates between two languages at a similar level of abstraction."
  },
  {
    id: 93,
    topic: "Compilers",
    question: "What is the difference between a Syntax Error, a Static Type Error, and a Runtime Error?",
    answer: "A Syntax Error violates grammar rules during Parsing (`if (x {`). A Static Type/Semantic Error violates type/scope contracts before execution (`const n: number = 'hi'`). A Runtime Error happens only while executing valid syntax (e.g., null dereference, division by zero, network timeout)."
  },
  {
    id: 94,
    topic: "Compilers & Linking",
    question: "What does a Linker do when building C/C++/Rust executables?",
    answer: "After the compiler turns individual source files into object files (`.o`), the Linker resolves cross-file symbol references (connecting calls like `printf` to their compiled bodies) and combines object files plus static/shared libraries into one runnable binary."
  },
  {
    id: 95,
    topic: "Compilers & Linking",
    question: "What is the trade-off between Static Linking and Dynamic Linking?",
    answer: "Static linking bakes library code directly into your binary—producing a larger file, but zero 'missing shared library' dependency nightmares (popular in Go/Rust containers). Dynamic linking (`.so`/`.dll`/`.dylib`) shares one library copy in RAM across processes and allows OS security patching without recompiling apps."
  },
  {
    id: 96,
    topic: "Bytecode & VMs",
    question: "What is the difference between a Stack-Based VM and a Register-Based VM?",
    answer: "A Stack-Based VM (JVM, CPython, WebAssembly) pushes operands onto an implicit evaluation stack (`PUSH 3; PUSH 5; ADD`), yielding compact bytecode. A Register-Based VM (Lua, Dalvik/ART, V8 Ignition) passes explicit virtual register indices (`ADD R1, R2, R3`), needing fewer instructions per operation."
  },
  {
    id: 97,
    topic: "Compilers & Runtimes",
    question: "Why is WebAssembly (Wasm) so fast and safe in browsers and edge workers?",
    answer: "WebAssembly is a compact binary bytecode format designed as a portable compilation target for C, Rust, and Go. Browsers validate its strict types in a single linear pass, compile it swiftly to near-native machine code, and run it inside a memory-safe sandboxed linear memory."
  },
  {
    id: 98,
    topic: "Compilers",
    question: "What is Tree Shaking in modern JavaScript bundlers?",
    answer: "Tree shaking is dead-code elimination performed at module-bundle time using static ES Module (`import`/`export`) AST analysis—removing exported library functions your app never imports so browsers download smaller bundles."
  },
  {
    id: 99,
    topic: "Compilers",
    question: "Why do ahead-of-time serverless runtimes sometimes prefer Go/Rust or GraalVM Native Image over warm JVM?",
    answer: "Classic JIT runtimes incur cold-start warmup overhead (loading bytecode, profiling, and JIT-compiling hot paths) and consume extra RAM for JIT caches. AOT native binaries start in single-digit milliseconds with minimal memory—ideal for scale-to-zero serverless functions."
  },
  {
    id: 100,
    topic: "Compilers & Interpreters",
    question: "Why is calling Python 'purely interpreted' technically inaccurate today?",
    answer: "CPython first lexes and parses `.py` files into an AST, compiles the AST into portable bytecode (cached in `__pycache__/*.pyc`), and executes that bytecode inside a C virtual machine—and Python 3.13+ even includes an experimental copy-and-patch JIT compiler!"
  }
];

module.exports = csFundamentalsBasic;
