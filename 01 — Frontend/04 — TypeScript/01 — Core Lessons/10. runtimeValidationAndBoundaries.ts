/* ============================================================================
   LESSON 10: RUNTIME VALIDATION & TRUST BOUNDARIES
   ============================================================================
   THE MOST IMPORTANT REAL-WORLD TYPESCRIPT LESSON:
   TypeScript ONLY checks your code BEFORE it runs.
   When data arrives from the OUTSIDE WORLD:
     - `fetch()` API JSON responses
     - `JSON.parse(...)`
     - User form inputs / URL query params
     - `localStorage`
     - `process.env` environment variables
   TypeScript HAS NO IDEA whether the real runtime data actually matches your type!

   WRONG:
     const user = JSON.parse(raw) as User; // LIES! Crashes if JSON is malformed!

   RIGHT:
     Treat every external input as `unknown`, validate it ONCE at the boundary,
     and return a typed Discriminated Union `Result<T, E>` (or use Zod / Valibot)!

   TOPICS COVERED:
   1. The `Result<T, E>` pattern (`{ ok: true; value: T } | { ok: false; error: E }`)
   2. Safe `unknown` object narrowing (avoiding `null`, arrays, and prototype pollution!)
   3. Complete strict `parseUser(input: unknown)` boundary validator
   4. Safe `parseJson(raw: string): Result<unknown, string>`
   5. Validating Environment Variables safely at startup
   6. How schema libraries (Zod / Valibot) automate this exact pattern
   ============================================================================ */

// ----------------------------------------------------------------------------
// 1. THE `Result<T, E>` DISCRIMINATED UNION
// ----------------------------------------------------------------------------
// Instead of throwing untyped exceptions for expected invalid input, return a Result
// so the caller is FORCED by TypeScript to check `result.ok` before reading `result.value`!
export type Result<T, E = string> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };

export function ok<T>(value: T): Result<T, never> {
  return { ok: true, value };
}

export function err<E>(error: E): Result<never, E> {
  return { ok: false, error };
}

// ----------------------------------------------------------------------------
// 2. SAFE `isPlainRecord` HELPER
// ----------------------------------------------------------------------------
// Checks that an `unknown` value is a real non-null, non-array object.
export function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// Safe own-property read (ignores inherited prototype properties like `toString` or `__proto__`!)
function getOwn(obj: Record<string, unknown>, key: string): unknown {
  return Object.prototype.hasOwnProperty.call(obj, key) ? obj[key] : undefined;
}

// ----------------------------------------------------------------------------
// 3. STRICT BOUNDARY PARSER: `parseUser(input: unknown)`
// ----------------------------------------------------------------------------
export type ValidatedRole = "admin" | "member" | "guest";

export interface ValidatedUser {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly age: number;
  readonly role: ValidatedRole;
}

const ALLOWED_ROLES = new Set<string>(["admin", "member", "guest"]);

function isValidRole(value: unknown): value is ValidatedRole {
  return typeof value === "string" && ALLOWED_ROLES.has(value);
}

export function parseUser(input: unknown): Result<ValidatedUser, string> {
  if (!isPlainRecord(input)) {
    return err("Expected a JSON object for User");
  }

  // Reject dangerous prototype-pollution keys if present as own properties
  if (
    Object.prototype.hasOwnProperty.call(input, "__proto__") ||
    Object.prototype.hasOwnProperty.call(input, "constructor")
  ) {
    return err("Disallowed prototype key in input");
  }

  const id = getOwn(input, "id");
  if (typeof id !== "string" || id.trim().length === 0) {
    return err("Field 'id' must be a non-empty string");
  }

  const name = getOwn(input, "name");
  if (typeof name !== "string" || name.trim().length === 0) {
    return err("Field 'name' must be a non-empty string");
  }

  const email = getOwn(input, "email");
  if (typeof email !== "string" || !email.includes("@") || email.trim().length < 5) {
    return err("Field 'email' must be a valid email string");
  }

  const age = getOwn(input, "age");
  if (typeof age !== "number" || !Number.isInteger(age) || age < 0 || age > 150) {
    return err("Field 'age' must be an integer between 0 and 150");
  }

  const role = getOwn(input, "role");
  if (!isValidRole(role)) {
    return err("Field 'role' must be 'admin', 'member', or 'guest'");
  }

  // Return a clean, freshly constructed object (drops any unexpected extra keys!)
  return ok({
    id: id.trim(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    age,
    role,
  });
}

// ----------------------------------------------------------------------------
// 4. SAFE JSON PARSING (`JSON.parse` returns `any` by default!)
// ----------------------------------------------------------------------------
export function safeJsonParse(raw: string): Result<unknown, string> {
  try {
    const parsed: unknown = JSON.parse(raw);
    return ok(parsed);
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Invalid JSON";
    return err(msg);
  }
}

export function parseUserFromJson(rawJson: string): Result<ValidatedUser, string> {
  const jsonResult = safeJsonParse(rawJson);
  if (!jsonResult.ok) {
    return err(`Malformed JSON: ${jsonResult.error}`);
  }
  return parseUser(jsonResult.value);
}

// ----------------------------------------------------------------------------
// 5. VALIDATING ENVIRONMENT VARIABLES AT STARTUP (FAIL FAST!)
// ----------------------------------------------------------------------------
export interface AppEnv {
  readonly NODE_ENV: "development" | "test" | "production";
  readonly PORT: number;
  readonly API_URL: string;
}

export function parseEnv(rawEnv: Record<string, string | undefined>): Result<AppEnv, string> {
  const nodeEnv = rawEnv["NODE_ENV"] ?? "development";
  if (nodeEnv !== "development" && nodeEnv !== "test" && nodeEnv !== "production") {
    return err(`Invalid NODE_ENV: ${nodeEnv}`);
  }

  const portRaw = rawEnv["PORT"] ?? "3000";
  const port = Number(portRaw);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    return err(`Invalid PORT: ${portRaw}`);
  }

  const apiUrl = rawEnv["API_URL"];
  if (!apiUrl || (!apiUrl.startsWith("https://") && !apiUrl.startsWith("http://"))) {
    return err("API_URL must start with http:// or https://");
  }

  return ok({ NODE_ENV: nodeEnv, PORT: port, API_URL: apiUrl });
}

// ----------------------------------------------------------------------------
// 6. SCHEMA LIBRARIES IN PRODUCTION (ZOD / VALIBOT)
// ----------------------------------------------------------------------------
// In real production apps with 50+ endpoints, writing manual `parseX` functions
// gets repetitive. Libraries like Zod or Valibot let you write ONE schema and
// derive the TypeScript type automatically:
//
//   import { z } from "zod";
//   const UserSchema = z.object({
//     id: z.string().min(1),
//     email: z.string().email(),
//     role: z.enum(["admin", "member", "guest"]),
//   });
//   type User = z.infer<typeof UserSchema>; // Single source of truth!
//   const result = UserSchema.safeParse(untrustedData);
