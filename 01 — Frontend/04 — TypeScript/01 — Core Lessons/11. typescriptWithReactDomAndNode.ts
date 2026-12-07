/* ============================================================================
   TYPESCRIPT LESSON 11: DOM, REACT, AND NODE TYPING

   Scope: typing DOM elements and events, the idiomatic React typing patterns,
   and typed fetch wrappers with runtime validation. The React patterns are
   shown as reference code in comments so the lesson compiles without React.
   ============================================================================ */


// ============================================================================
// 1. Typing the DOM
// ============================================================================
import type { Result } from "./10. runtimeValidationAndBoundaries.ts";
import { err, ok } from "./10. runtimeValidationAndBoundaries.ts";
// querySelector returns Element | null, not the specific element interface.
// Narrow with instanceof rather than asserting the type, because a wrong
// assertion fails at runtime.

export function readInputValue(element: Element | null): string | null {
  if (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement) {
    return element.value;
  }
  return null;
}

// event.target is EventTarget | null; event.currentTarget is the element the
// listener was attached to. Narrow the target before reading element-specific
// properties.

export function extractClickedDataId(target: EventTarget | null): string | null {
  if (target instanceof HTMLElement) {
    return target.dataset["id"] ?? null;
  }
  return null;
}

// ============================================================================
// 2. React typing patterns
// ============================================================================
// The patterns below are the standard React 19 + TypeScript approach. They are
// documented as comments so this lesson compiles without installing React.

// Props and children:
//   interface CardProps {
//     title: string;
//     children: React.ReactNode;
//     onClose?: () => void;
//   }
//   function Card({ title, children, onClose }: CardProps) { ... }
//
// children is typed as React.ReactNode. Plain functions with typed props are
// preferred over React.FC because they preserve generic parameters.

// Extending native element props:
//   type ButtonProps = React.ComponentPropsWithoutRef<"button"> & {
//     variant?: "primary" | "ghost";
//   };
//
// ComponentPropsWithoutRef<"button"> supplies the standard button attributes.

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
// Inline handlers infer the event type; extracted handlers need an annotation.

// Context with a guarded hook:
//   const AuthContext = createContext<AuthValue | null>(null);
//   export function useAuth(): AuthValue {
//     const context = useContext(AuthContext);
//     if (!context) throw new Error("useAuth requires an AuthProvider");
//     return context;
//   }

// Generic components use ordinary functions with a type parameter:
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
// A typed fetch wrapper must validate the parsed body; a type assertion on
// response.json() is not a runtime check. Under strict mode,
// useUnknownInCatchVariables types catch parameters as unknown.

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
