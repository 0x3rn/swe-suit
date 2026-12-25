/* ============================================================================
   TYPESCRIPT LESSON 11: DOM, REACT, AND NODE TYPING

   This lesson applies TypeScript to everyday environments: browser DOM
   queries, React components and hooks, and `fetch()` calls with runtime
   validation. React snippets stay in comments so this file runs standalone.
   ============================================================================ */


// ============================================================================
// 1. Typing the DOM
// ============================================================================
import type { Result } from "./10. runtimeValidationAndBoundaries.ts";
import { err, ok } from "./10. runtimeValidationAndBoundaries.ts";
// `querySelector` returns `Element | null` because TypeScript cannot read
// your HTML. Narrow with `instanceof` instead of casting with `as`, so a
// mismatch fails safely instead of crashing later.

export function readInputValue(element: Element | null): string | null {
  if (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement) {
    return element.value;
  }
  return null;
}

// `event.target` is whatever element was clicked (`EventTarget | null`);
// `event.currentTarget` is the element holding the listener. Narrow `target`
// before reading properties like `dataset`.

export function extractClickedDataId(target: EventTarget | null): string | null {
  if (target instanceof HTMLElement) {
    return target.dataset["id"] ?? null;
  }
  return null;
}

// ============================================================================
// 2. React typing patterns
// ============================================================================
// These are the everyday React 19 + TypeScript patterns (kept in comments so
// this lesson compiles without installing React):

// Props and children:
//   interface CardProps {
//     title: string;
//     children: React.ReactNode;
//     onClose?: () => void;
//   }
//   function Card({ title, children, onClose }: CardProps) { ... }
//
// Use `React.ReactNode` for `children`. Prefer plain typed functions over
// `React.FC` because plain functions work cleanly with generic props.

// Extending native element props:
//   type ButtonProps = React.ComponentPropsWithoutRef<"button"> & {
//     variant?: "primary" | "ghost";
//   };
//
// `ComponentPropsWithoutRef<"button">` inherits all native `<button>` attributes.

// State:
//   const [count, setCount] = useState(0);          // inferred number
//   const [user, setUser] = useState<User | null>(null); // explicit union

// Refs:
//   const inputRef = useRef<HTMLInputElement>(null); // DOM ref
//   const timerRef = useRef<number | null>(null);    // mutable value

// Events:
//   <input onChange={(event) => setText(event.target.value)} />
//   function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
//     event.preventDefault();
//   }
//   function handleClick(event: React.MouseEvent<HTMLButtonElement>) {}
//
// Inline handlers get their event type inferred; separate handler functions need an explicit type.

// Context with a guarded hook:
//   const AuthContext = createContext<AuthValue | null>(null);
//   export function useAuth(): AuthValue {
//     const context = useContext(AuthContext);
//     if (!context) throw new Error("useAuth requires an AuthProvider");
//     return context;
//   }

// Generic components are just normal functions with `<T>`:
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

// ============================================================================
// 3. Node and fetch typing
// ============================================================================
// Never cast `await response.json() as MyType`—validate the `unknown` JSON
// body before trusting it. In strict mode, `catch (error)` is typed as
// `unknown`, so narrow it before reading `error.message`.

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
    return err(normalizeUnknownError(error));
  }
}

export function normalizeUnknownError(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === "string") {
    return error;
  }
  return "An unexpected error occurred";
}

// ============================================================================
// 4. References
// ============================================================================
// React TypeScript Cheatsheets — Component Props and Hooks
// https://react-typescript-cheatsheet.netlify.app/
//
// React documentation — TypeScript
// https://react.dev/learn/typescript
//
// TypeScript Handbook — DOM lib definitions
// https://www.typescriptlang.org/docs/handbook/dom-manipulation.html
//
// MDN: Element.querySelector
// https://developer.mozilla.org/en-US/docs/Web/API/Element/querySelector

// ============================================================================
// 5. Review questions
// ============================================================================
// 1. Why does querySelector return Element | null instead of a specific element
//    interface?
// 2. Why is instanceof preferred over a type assertion for a queried element?
// 3. What is the difference between event.target and event.currentTarget?
// 4. Why is React.ReactNode the type for children?
// 5. Why is a plain typed function preferred over React.FC?
// 6. When must useState be given an explicit type argument?
// 7. Why is response.json() not a substitute for runtime validation?
// 8. Why is a catch parameter of type unknown safer than any?
