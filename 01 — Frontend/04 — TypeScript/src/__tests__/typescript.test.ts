import { describe, expect, it } from "vitest";

import {
  APP_CONFIG,
  basicsSummary,
  describeUnknown,
  fail,
  firstScoreOrZero,
  formatUserId,
  getThemeBackground,
  parseSafeNumberFromAssertionDemo,
} from "../../01 — Core Lessons/1. basicsAndEverydayTypes.ts";
import {
  formatErrorMessage,
  getArea,
  greetValidated,
  listAdminPermissions,
  moveAnimal,
  multiplyIfPresent,
  padLeft,
  printAll,
  removeNullish,
  renderAsyncSummary,
} from "../../01 — Core Lessons/2. narrowingAndControlFlow.ts";
import {
  asDollars,
  counterBox,
  createAdder,
  fetchSimulatedUser,
  formatList,
  getLength,
  parseDate,
  repeatMessage,
  sumAll,
} from "../../01 — Core Lessons/3. functionsAndOverloads.ts";
import {
  activePlugins,
  describeButton,
  fetchOrderForUser,
  makeOrderId,
  makeUserId,
  ROLE_LEVEL,
  translate,
} from "../../01 — Core Lessons/4. objectsInterfacesAndTypes.ts";
import {
  appRoutes,
  createPalette,
  getProperty,
  identity,
  longest,
  mapItems,
  wrapInArray,
} from "../../01 — Core Lessons/5. genericsMastery.ts";
import { createProductGetters } from "../../01 — Core Lessons/6. typeManipulation.ts";
import {
  applyTodoPatch,
  chooseOption,
  fiveToHex,
  toPublicTodo,
} from "../../01 — Core Lessons/7. builtInUtilityTypes.ts";
import {
  BankAccount,
  EmailChannel,
  HttpStatus,
  isSuccessStatus,
  SavingsAccount,
  Stack,
} from "../../01 — Core Lessons/8. classesAndEnums.ts";
import {
  explainTsConfigFlag,
  TSCONFIG_ESSENTIAL_FLAGS,
} from "../../01 — Core Lessons/9. modulesDeclarationsAndTsconfig.ts";
import {
  parseEnv,
  parseUser,
  parseUserFromJson,
  safeJsonParse,
} from "../../01 — Core Lessons/10. runtimeValidationAndBoundaries.ts";
import {
  fetchValidated,
  findSelectedLabel,
  normalizeUnknownError,
} from "../../01 — Core Lessons/11. typescriptWithReactDomAndNode.ts";
import {
  JS_TO_TS_MIGRATION_STEPS,
  runWithManagedResource,
  TOP_ANTI_PATTERNS,
} from "../../01 — Core Lessons/12. modernTSAndMigration.ts";
import {
  addMoney,
  cents,
  formatPaymentMethod,
  groupBy,
  parseOrder,
  pickKeys,
  safeFirst,
  selectFromList,
  tryCatchResult,
  TypedEventEmitter,
} from "../../02 — Practice & Challenges/tsChallenges.ts";
import { basicInterviewQuestions } from "../../03 — Interview Prep/1. TypeScriptInterviewBasic.ts";
import { advancedInterviewQuestions } from "../../03 — Interview Prep/2. TypeScriptInterviewAdvanced.ts";

describe("01 — Core Lessons (1–12)", () => {
  it("Lesson 1: basics, everyday types, satisfies, and safe unknown handling", () => {
    expect(firstScoreOrZero([95, 80])).toBe(95);
    expect(firstScoreOrZero([])).toBe(0);
    expect(describeUnknown("ts")).toBe("Text (2 chars): TS");
    expect(describeUnknown(3.14159)).toBe("Number: 3.14");
    expect(describeUnknown(false)).toBe("Boolean: no");
    expect(describeUnknown(null)).toBe("Other value");
    expect(formatUserId("  abc ")).toBe("ABC");
    expect(formatUserId(42)).toBe("USER-42");
    expect(getThemeBackground("dark")).toBe("#0f172a");
    expect(parseSafeNumberFromAssertionDemo(10)).toBe(10);
    expect(parseSafeNumberFromAssertionDemo("bad")).toBe(0);
    expect(basicsSummary.greenUpper).toBe("#00FF00");
    expect(APP_CONFIG.retries).toBe(3);
    expect(() => fail("boom")).toThrow("boom");
  });

  it("Lesson 2: narrowing, discriminated unions, TS 5.5 filter, and assertions", () => {
    expect(padLeft(3, "hi")).toBe("   hi");
    expect(padLeft(">>", "hi")).toBe(">>hi");
    expect(printAll(["a", "b"])).toBe("a, b");
    expect(printAll(null)).toBe("(empty)");
    expect(multiplyIfPresent(0, 5)).toBe(0);
    expect(multiplyIfPresent(null, 5)).toBeNull();
    expect(moveAnimal({ name: "Nemo", swim: () => "swims" })).toBe("swims");
    expect(formatErrorMessage(new Error("broken"))).toBe("broken");
    expect(getArea({ kind: "rectangle", width: 4, height: 5 })).toBe(20);
    expect(renderAsyncSummary({ status: "success", data: 7 }, (n) => `#${n}`)).toBe("#7");
    expect(listAdminPermissions({ id: "1", role: "admin", permissions: ["write"] })).toEqual([
      "write",
    ]);
    expect(listAdminPermissions({ id: "2", role: "guest" })).toEqual([]);
    expect(removeNullish([1, null, 2, undefined, 3])).toEqual([1, 2, 3]);
    expect(greetValidated(" Ada ")).toBe("Hello, Ada!");
    expect(() => greetValidated("")).toThrow("name must be a non-empty string");
  });

  it("Lesson 3: functions, signatures, overloads, this, and async", async () => {
    expect(formatList([10, 2.5], asDollars)).toEqual(["$10.00", "$2.50"]);
    const adder = createAdder();
    expect(adder.description).toBe("Adds two numbers");
    expect(adder(3, 4)).toBe(7);
    expect(repeatMessage("go", 2, "!")).toBe("go go!");
    expect(sumAll(1, 2, 3, 4)).toBe(10);
    expect(parseDate(2026, 1, 15).toISOString().startsWith("2026-01-15")).toBe(true);
    expect(getLength("hello")).toBe(5);
    expect(getLength([1, 2])).toBe(2);
    expect(counterBox.increment(3)).toBe(3);
    expect(await fetchSimulatedUser(9)).toEqual({ id: 9, name: "User #9" });
  });

  it("Lesson 4: objects, interfaces, index signatures, and branded IDs", () => {
    expect(describeButton({ label: "Save", disabled: true })).toBe("[DISABLED] Save");
    expect(translate({ en: "Hi" }, "fr", "Bonjour")).toBe("Bonjour");
    expect(ROLE_LEVEL.owner).toBe(3);
    expect(activePlugins.auth).toBe(true);
    const uid = makeUserId("usr_123");
    const oid = makeOrderId("ord_999");
    expect(fetchOrderForUser(uid, oid)).toBe("Order ord_999 belongs to usr_123");
    expect(() => makeUserId("bad_123")).toThrow();
  });

  it("Lesson 5 & 6: generics, NoInfer, const params, and type manipulation", () => {
    expect(identity("ok")).toBe("ok");
    expect(wrapInArray(7)).toEqual([7]);
    expect(mapItems([1, 2], (n) => n * 10)).toEqual([10, 20]);
    expect(longest("hi", "hello")).toBe("hello");
    expect(getProperty({ a: 1, b: "two" }, "b")).toBe("two");
    expect(appRoutes).toEqual(["/", "/dashboard", "/settings"]);
    expect(createPalette(["red", "blue"], "blue").defaultColor).toBe("blue");

    const getters = createProductGetters({ id: "p1", price: 25, inStock: true });
    expect(getters.getId()).toBe("p1");
    expect(getters.getPrice()).toBe(25);
    expect(getters.getInStock()).toBe(true);
  });

  it("Lesson 7, 8 & 9: utility types, classes, as const enums, and tsconfig guide", () => {
    const baseTodo = {
      id: "t1",
      title: "Learn TS",
      completed: false,
      secretInternalNote: "internal",
    };
    expect(applyTodoPatch(baseTodo, { completed: true }).completed).toBe(true);
    expect("secretInternalNote" in toPublicTodo(baseTodo)).toBe(false);
    expect(chooseOption(["a", "b"], "b")).toBe("a");
    expect(fiveToHex()).toBe("ff");

    const acct = new SavingsAccount("SA-1", "Ada", 10_000, 0.05);
    acct.deposit(2_000);
    expect(acct.balanceCents).toBe(12_000);
    expect(acct.applyInterest()).toBe(12_600);
    expect(acct.summary()).toContain("[Savings 5.0%]");
    expect(() => acct.withdraw(99_999)).toThrow("Insufficient funds");

    const plainAcct = new BankAccount("BA-1", "Grace", 500);
    expect(plainAcct.withdraw(200)).toBe(300);

    const email = new EmailChannel();
    expect(email.send("Deploy done")).toContain("[email]");

    const stack = new Stack<string>();
    stack.push("first");
    stack.push("second");
    expect(stack.peek()).toBe("second");
    expect(stack.pop()).toBe("second");
    expect(stack.size).toBe(1);

    expect(isSuccessStatus(HttpStatus.OK)).toBe(true);
    expect(isSuccessStatus(HttpStatus.NOT_FOUND)).toBe(false);

    expect(TSCONFIG_ESSENTIAL_FLAGS.length).toBeGreaterThanOrEqual(10);
    expect(explainTsConfigFlag("strict")).toContain("strictNullChecks");
  });

  it("Lesson 10: runtime trust boundaries (`parseUser`, `safeJsonParse`, `parseEnv`)", () => {
    const valid = parseUser({
      id: " u1 ",
      name: " Ada ",
      email: "ADA@EXAMPLE.COM",
      age: 36,
      role: "admin",
      extraIgnoredField: "should not leak",
    });
    expect(valid).toEqual({
      ok: true,
      value: { id: "u1", name: "Ada", email: "ada@example.com", age: 36, role: "admin" },
    });

    // Edge cases & malicious inputs
    expect(parseUser(null).ok).toBe(false);
    expect(parseUser([]).ok).toBe(false);
    expect(parseUser({ id: "", name: "A", email: "a@b.c", age: 20, role: "guest" }).ok).toBe(false);
    expect(parseUser({ id: "1", name: "A", email: "bad", age: 20, role: "guest" }).ok).toBe(false);
    expect(parseUser({ id: "1", name: "A", email: "a@b.c", age: -1, role: "guest" }).ok).toBe(false);
    expect(parseUser({ id: "1", name: "A", email: "a@b.c", age: 20, role: "root" }).ok).toBe(false);

    // Prototype pollution check
    const malicious = JSON.parse('{"__proto__":{"isAdmin":true},"id":"1","name":"A","email":"a@b.c","age":20,"role":"guest"}');
    expect(parseUser(malicious).ok).toBe(false);

    expect(safeJsonParse('{"ok":1}').ok).toBe(true);
    expect(safeJsonParse("{broken json").ok).toBe(false);
    expect(parseUserFromJson("{broken").ok).toBe(false);

    expect(parseEnv({ NODE_ENV: "production", PORT: "8080", API_URL: "https://api.example.com" })).toEqual({
      ok: true,
      value: { NODE_ENV: "production", PORT: 8080, API_URL: "https://api.example.com" },
    });
    expect(parseEnv({ PORT: "not-a-port", API_URL: "https://api.example.com" }).ok).toBe(false);
    expect(parseEnv({ API_URL: "ftp://bad" }).ok).toBe(false);
  });

  it("Lesson 11 & 12: React/Node helpers, fetchValidated, and `using` resource disposal", async () => {
    expect(
      findSelectedLabel({
        options: [
          { label: "Dark", value: "dark" },
          { label: "Light", value: "light" },
        ],
        selected: "dark",
        onSelect: () => {},
      }),
    ).toBe("Dark");

    const okFetcher = (async () =>
      ({
        ok: true,
        status: 200,
        statusText: "OK",
        json: async () => ({ id: "u1", name: "Ada", email: "a@b.io", age: 30, role: "member" }),
      }) as Response) as typeof fetch;

    const okRes = await fetchValidated("https://example.test/user", parseUser, okFetcher);
    expect(okRes.ok).toBe(true);

    const failFetcher = (async () =>
      ({
        ok: false,
        status: 503,
        statusText: "Service Unavailable",
        json: async () => ({}),
      }) as Response) as typeof fetch;

    const failRes = await fetchValidated("https://example.test/user", parseUser, failFetcher);
    expect(failRes).toEqual({ ok: false, error: "HTTP 503 Service Unavailable" });
    expect(normalizeUnknownError(new Error("boom"))).toBe("boom");
    expect(normalizeUnknownError("plain")).toBe("plain");
    expect(normalizeUnknownError(123)).toBe("An unexpected error occurred");

    // Verify `using` automatically invoked `[Symbol.dispose]()`!
    expect(runWithManagedResource("db-lock")).toEqual({
      used: "db-lock",
      closedAutomatically: true,
    });
    expect(JS_TO_TS_MIGRATION_STEPS.length).toBe(6);
    expect(TOP_ANTI_PATTERNS.length).toBe(6);
  });
});

describe("02 — Practice & Challenges (tsChallenges.ts)", () => {
  it("runs all strict runtime challenges cleanly", async () => {
    expect(safeFirst(["a", "b"], "fallback")).toBe("a");
    expect(safeFirst([], "fallback")).toBe("fallback");

    expect(formatPaymentMethod({ kind: "card", last4: "4242", brand: "visa" })).toBe(
      "VISA ending in 4242",
    );
    expect(formatPaymentMethod({ kind: "wallet", provider: "apple_pay" })).toBe("Apple Pay");

    expect(pickKeys({ id: 1, name: "Ada", secret: "x" }, ["id", "name"])).toEqual({
      id: 1,
      name: "Ada",
    });

    const grouped = groupBy(
      [
        { name: "Ada", team: "core" },
        { name: "Grace", team: "core" },
        { name: "Linus", team: "ops" },
      ],
      (u) => u.team,
    );
    expect(grouped.core?.length).toBe(2);
    expect(grouped.ops?.length).toBe(1);

    const priceA = cents(500, "USD");
    const priceB = cents(250, "USD");
    expect(addMoney(priceA, priceB)).toBe(750);
    expect(() => cents(12.5, "USD")).toThrow();

    const emitter = new TypedEventEmitter<{ login: { userId: string }; count: number }>();
    const seen: string[] = [];
    const unsubscribe = emitter.on("login", (payload) => seen.push(payload.userId));
    emitter.emit("login", { userId: "u1" });
    unsubscribe();
    emitter.emit("login", { userId: "u2" });
    expect(seen).toEqual(["u1"]);

    expect(
      parseOrder({ orderId: "ord_1", totalCents: 1500, items: [{ sku: "BOOK", qty: 1 }] }).ok,
    ).toBe(true);
    expect(parseOrder({ orderId: "ord_1", totalCents: -5, items: [] }).ok).toBe(false);
    expect(parseOrder({ orderId: "ord_1", totalCents: 100, items: [{ sku: "A", qty: 0 }] }).ok).toBe(
      false,
    );

    expect(selectFromList(["sm", "md", "lg"], "md")).toBe("md");

    expect(await tryCatchResult(async () => 42)).toEqual({ ok: true, value: 42 });
    expect(
      await tryCatchResult(async () => {
        throw new Error("network down");
      }),
    ).toEqual({ ok: false, error: "network down" });
  });
});

describe("03 — Interview Prep (200 Q&As)", () => {
  it("contains 200 unique, sequential, non-empty TypeScript interview questions (1–200)", () => {
    expect(basicInterviewQuestions.length).toBe(100);
    expect(advancedInterviewQuestions.length).toBe(100);

    const all = [...basicInterviewQuestions, ...advancedInterviewQuestions];
    expect(all.length).toBe(200);

    const ids = new Set<number>();
    all.forEach((item, index) => {
      expect(item.id).toBe(index + 1);
      expect(ids.has(item.id)).toBe(false);
      ids.add(item.id);
      expect(item.category.trim().length).toBeGreaterThan(0);
      expect(item.question.trim().length).toBeGreaterThan(5);
      expect(item.answer.trim().length).toBeGreaterThan(15);
    });
  });
});
