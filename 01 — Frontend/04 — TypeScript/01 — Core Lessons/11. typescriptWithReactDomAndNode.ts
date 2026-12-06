/* ============================================================================
   LESSON 11: TYPESCRIPT WITH THE DOM, REACT & NODE.JS
   ============================================================================
   PLAIN-ENGLISH MENTAL MODEL:
   Once you know core TypeScript, 90% of your daily work is typing THREE places:
   1. The Browser DOM (elements, events, forms)
   2. React (props, state, refs, events, context, generic components)
   3. Node.js / APIs (fetch wrappers, catch blocks, process.env, streams)

   This lesson teaches the exact everyday patterns used in production codebases
   — without needing external frameworks installed to type-check and understand them!
   ============================================================================ */

import type { Result } from "./10. runtimeValidationAndBoundaries.ts";
import { err, ok } from "./10. runtimeValidationAndBoundaries.ts";

// ----------------------------------------------------------------------------
// 1. TYPING THE BROWSER DOM SAFELY
// ----------------------------------------------------------------------------
// `document.querySelector("#email")` returns `Element | null` (NOT `HTMLInputElement`!).
// Always narrow with `instanceof` instead of blindly using `as HTMLInputElement` or `!`!
export function readInputValue(element: Element | null): string | null {
  if (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement) {
    return element.value;
  }
  return null;
}

// DOM Event target narrowing:
// `event.target` is `EventTarget | null` (because an event could come from a child node).
// `event.currentTarget` is the element the listener was attached to.
export function extractClickedDataId(target: EventTarget | null): string | null {
  if (target instanceof HTMLElement) {
    return target.dataset["id"] ?? null;
  }
  return null;
}

// ----------------------------------------------------------------------------
// 2. REACT TYPESCRIPT PATTERNS (REFERENCE CHEAT SHEET)
// ----------------------------------------------------------------------------
// Below are the exact idiomatic React 19 + TypeScript patterns (written with pure
// TS structural equivalents here so this lesson compiles with zero React dependency):

// A) Props & Children:
//    In React, type children as `React.ReactNode` (accepts strings, numbers, JSX, arrays, null).
//    DO NOT use `React.FC` anymore — plain functions with typed props are cleaner & support generics!
//
//    interface CardProps {
//      title: string;
//      children: React.ReactNode;
//      onClose?: () => void;
//    }
//    function Card({ title, children, onClose }: CardProps) { ... }

// B) Extending Native HTML Element Props:
//    Use `React.ComponentPropsWithoutRef<"button">` so your custom <Button> accepts
//    all standard button attributes (`disabled`, `type`, `aria-label`, `onClick`) automatically!
//
//    type ButtonProps = React.ComponentPropsWithoutRef<"button"> & {
//      variant?: "primary" | "ghost";
//    };

// C) `useState` with initial `null` or union state:
//    - Primitive? Let TS infer: `const [count, setCount] = useState(0);`
//    - Starts null or union? Pass a generic: `const [user, setUser] = useState<User | null>(null);`

// D) `useRef` (React 19 simplified!):
//    - DOM ref: `const inputRef = useRef<HTMLInputElement>(null);`
//    - Mutable value ref: `const timerRef = useRef<number | null>(null);`

// E) Events in React:
//    - Inline handlers infer the event type automatically!
//      `<input onChange={(e) => setText(e.target.value)} />` (no annotation needed!)
//    - Extracted handlers:
//      `function handleChange(e: React.ChangeEvent<HTMLInputElement>) { ... }`
//      `function handleSubmit(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); }`
//      `function handleClick(e: React.MouseEvent<HTMLButtonElement>) { ... }`

// F) Typed Context + Safe Custom Hook (eliminates `null` checks in every consumer!):
//    const AuthContext = createContext<AuthValue | null>(null);
//    export function useAuth(): AuthValue {
//      const ctx = useContext(AuthContext);
//      if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
//      return ctx;
//    }

// G) Generic Component Pattern (works cleanly with regular functions, NOT `React.FC`):
export interface SelectOption<T> {
  readonly label: string;
  readonly value: T;
}

export interface GenericSelectProps<T> {
  readonly options: readonly SelectOption<T>[];
  readonly selected: T;
  readonly onSelect: (value: T) => void;
}

export function findSelectedLabel<T>(props: GenericSelectProps<T>): string {
  const match = props.options.find((opt) => Object.is(opt.value, props.selected));
  return match?.label ?? "(none)";
}

// ----------------------------------------------------------------------------
// 3. NODE.JS & TYPED `fetch` WRAPPER WITH RUNTIME VALIDATOR
// ----------------------------------------------------------------------------
// Notice how `fetchValidated` NEVER lies with `return (await res.json()) as T`!
// Instead, it requires a `validate` function that proves the JSON is actually `T`.
export async function fetchValidated<T>(
  url: string,
  validate: (raw: unknown) => Result<T, string>,
  fetcher: typeof fetch = fetch,
): Promise<Result<T, string>> {
  try {
    const response = await fetcher(url);
    if (!response.ok) {
      return err(`HTTP ${response.status} ${response.statusText}`);
    }
    const raw: unknown = await response.json();
    return validate(raw);
  } catch (error: unknown) {
    // Under `"strict": true` (`useUnknownInCatchVariables`), `error` is `unknown` — NEVER `any`!
    return err(normalizeUnknownError(error));
  }
}

// Always narrow `catch (error: unknown)` cleanly:
export function normalizeUnknownError(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === "string") {
    return error;
  }
  return "An unexpected error occurred";
}
