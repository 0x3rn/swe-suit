/* ============================================================================
   TYPESCRIPT LESSON 10: RUNTIME VALIDATION AT TRUST BOUNDARIES

   Scope: treating external input as unknown, the Result union, safe object
   inspection, boundary parsers, safe JSON parsing, environment validation, and
   schema libraries.
   ============================================================================ */

// ============================================================================
// 1. Runtime trust boundaries and the Result union
// ============================================================================
// Static types describe the code, not the data that arrives at runtime. JSON
// responses, form values, URL parameters, storage contents, and environment
// variables must be treated as unknown and validated once at the boundary.
//
// A Result union makes the failure case explicit and forces the caller to check
// it before reading a value.

export type Result<T, E = string> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };

export function ok<T>(value: T): Result<T, never> {
  return { ok: true, value };
}

export function err<E>(error: E): Result<never, E> {
  return { ok: false, error };
}

// ============================================================================
// 2. Safe object inspection
// ============================================================================
// isPlainRecord rejects null and arrays and accepts other objects. A read of an
// untrusted object must use own properties: inherited properties such as
// toString and __proto__ are not part of the input data.

export function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getOwn(obj: Record<string, unknown>, key: string): unknown {
  return Object.prototype.hasOwnProperty.call(obj, key) ? obj[key] : undefined;
}

// ============================================================================
// 3. A boundary parser
// ============================================================================
// The parser validates each field, rejects prototype-pollution keys, and returns
// a new object containing only the accepted fields. Extra properties in the
// input are discarded.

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

  return ok({
    id: id.trim(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    age,
    role,
  });
}

// The email check above is a structural check only. Address validity requires a
// normalization step and, for deliverability, a verification service.

// ============================================================================
// 4. Safe JSON parsing
// ============================================================================
// JSON.parse is typed as returning any in the standard library. Annotate the
// result as unknown, then validate it. A parse failure is a distinct case from a
// validation failure.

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

// ============================================================================
// 5. Environment validation at startup
// ============================================================================
// Environment variables are strings or undefined. Parse and validate them once
// at startup so the rest of the program can use typed values. Fail fast rather
// than letting an invalid value propagate.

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

// ============================================================================
// 6. Schema libraries
// ============================================================================
// A schema library derives the static type from the runtime schema, so the two
// cannot diverge. Zod and Valibot are common choices. The schema is the single
// source of truth, and safeParse returns a discriminated result.
//
//   import { z } from "zod";
//   const UserSchema = z.object({
//     id: z.string().min(1),
//     email: z.string().email(),
//     role: z.enum(["admin", "member", "guest"]),
//   });
//   type User = z.infer<typeof UserSchema>;
//   const result = UserSchema.safeParse(untrustedData);
//
// Hand-written parsers remain appropriate for small boundaries or to avoid a
// dependency. Both approaches must validate at runtime; neither replaces the
// other with static types.

// ============================================================================
// 7. References
// ============================================================================
// TypeScript Handbook — Narrowing
// https://www.typescriptlang.org/docs/handbook/2/narrowing.html
//
// MDN: JSON.parse
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse
//
// OWASP: Prototype pollution
// https://owasp.org/www-community/vulnerabilities/Prototype_Pollution
//
// Zod documentation
// https://zod.dev/
//
// Valibot documentation
// https://valibot.dev/

// ============================================================================
// 8. Review questions
// ============================================================================
// 1. Why is a type assertion on parsed JSON unsafe?
// 2. What does the Result union make explicit?
// 3. Why must reads from an untrusted object use own properties?
// 4. Which input keys are rejected to reduce prototype-pollution risk?
// 5. Why does the parser construct a new object instead of returning the input?
// 6. What is the difference between a JSON parse failure and a validation
//    failure?
// 7. Why should environment variables be validated at startup?
// 8. What does a schema library derive, and why does that prevent type drift?
// 9. What does isPlainRecord not check, and what does that imply?
