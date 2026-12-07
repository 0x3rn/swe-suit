# Module project — Accessible account and checkout flow

**Module:** 09 — Accessibility (A11y)
**Project type:** Build-from-scratch capstone
**Deliverable:** One runnable web flow, a short test record, and the completed rubric.

## 1. Context

A small online store needs an account and checkout flow that works for keyboard users, screen-reader users, low-vision users, and people who use touch, speech, or switch input. The current prototype is a set of unstyled HTML pages with a sign-in form, an address form, a payment form, an order review, a confirmation page, a settings dialog, and a table of recent orders.

The task is to make the flow accessible without replacing the product's visual identity. The flow is the unit of evaluation: a conformant page inside an inaccessible process does not pass.

## 2. Functional requirements

1. **Sign in.** Email and password fields; a password-visibility control; a forgotten-password route; support for pasting and password managers.
2. **Address.** Name, street address, postal code, country, and a delivery-speed radio group. Previously entered values are available when the user returns to the step.
3. **Payment.** Card number, expiry, security code, and a billing-address option; validation errors are specific and correctable.
4. **Review and confirm.** A summary of the order, the delivery address, and the payment method; a final confirmation action; the ability to go back without losing data.
5. **Confirmation.** A status message that identifies the order; a link to the order table.
6. **Settings dialog.** A modal dialog with a heading, at least two controls, a close control, Escape to close, and focus returned to the opener.
7. **Orders table.** A data table with a caption and header cells; a responsive presentation that does not destroy the table semantics.
8. **Status messages.** A polite status region for non-critical updates and an assertive message for a blocking failure; neither moves focus unless the workflow requires it.
9. **Error recovery.** A summary after a failed submission, links to the invalid fields, field-level messages, and preserved input.
10. **Reduced motion.** Non-essential animation is removed or reduced when the user requests reduced motion; state feedback remains.

## 3. Constraints

- Use semantic HTML first. Add ARIA only where the required semantics are not available.
- No accessibility overlay, no automatic “compliance” widget, and no third-party script that hides or rewrites the page semantics.
- The flow must run from the local file system or one static server. A framework is optional; if React or Next.js is used, lesson 9 applies.
- No external network dependency is required for the core flow. Placeholder images must have a documented alt decision.
- Do not store real payment data. Use test values only.
- The flow must work at a 320 CSS pixel viewport, at 200% zoom, with the WCAG 1.4.12 text-spacing values, and in forced-colours mode.
- The flow must be usable without a pointer and with at least one screen reader.
- A conformance claim must name the WCAG version, level, scope, and date. Do not claim conformance for pages or processes that were not tested.

## 4. Acceptance criteria

Every criterion has a procedure and a pass condition. Criteria marked **A** are automated or partly automated; **M** are manual. The automated examples in section 5 are a specification for a candidate implementation, not a suite that runs against a supplied starter.

| ID | Criterion | Method | Pass condition | Lesson |
|---|---|---|---|---|
| AC1 | Valid, structured HTML | A | W3C Nu validator reports 0 errors on every page. One `h1` per page; landmarks are present; headings do not skip levels in a misleading way. | 1, 2 |
| AC2 | Complete keyboard operation | M | The sign-in, address, payment, review, and confirmation flow can be completed with Tab, Shift+Tab, Enter, Space, Escape, and the arrow keys only. No keyboard trap. | 3 |
| AC3 | Visible, unobscured focus | M | Every control shows a visible focus indicator; no sticky header, footer, banner, or chat control completely hides the focused element at any tested width. | 3, 5 |
| AC4 | Dialog behavior | M | Opening Settings moves focus inside; Tab moves through the dialog without reaching page content; Escape closes it; focus returns to the opener. | 3, 8 |
| AC5 | Form names and purposes | A/M | Every control has a programmatically associated visible label; `autocomplete` tokens are present for name, email, address, postal code, and payment fields; the accessibility tree exposes the expected name. | 2, 6 |
| AC6 | Error identification and recovery | A/M | Submitting an empty form reveals a focused summary; each invalid field has `aria-invalid="true"` and a described error; fixing a field clears its invalid state; input is preserved. | 6 |
| AC7 | Accessible authentication | M | Password and one-time-code fields allow paste; password managers can fill them; the password-visibility control is keyboard operable and named; no cognitive puzzle is required without an alternative. | 6 |
| AC8 | Contrast and use of colour | A/M | Normal text meets 4.5:1; large text meets 3:1; UI boundaries and focus indicators meet 3:1; no error, required, or chart state is conveyed by colour alone. | 5 |
| AC9 | Zoom and reflow | M | At 200% zoom, no content or control is lost. At 320 CSS pixels wide, the page reflows to a single column without horizontal scrolling, except content that genuinely requires two-dimensional presentation. | 5 |
| AC10 | Text spacing | M | Applying line-height 1.5, paragraph spacing 2×, letter spacing 0.12×, and word spacing 0.16× causes no clipping or overlap. | 5 |
| AC11 | Target size | M | Pointer targets meet 24 × 24 CSS pixels or the spacing exception; primary actions are at least 44 × 44 where practical. Inline links are exempt. | 7 |
| AC12 | Images and icons | A/M | Every informative image has an equivalent alternative; decorative images use `alt=""`; functional images describe the destination or action; icon-only buttons have accessible names. | 2, 7 |
| AC13 | Media and motion | M | Any video has reviewed captions; audio has a transcript or equivalent; automatic motion longer than five seconds can be paused; reduced-motion preference removes non-essential movement without removing feedback. | 7 |
| AC14 | Status messages | A/M | Saving, searching, adding an item, and blocking failures are announced without moving focus; the live region exists before the update; no duplicate announcement. | 4, 9 |
| AC15 | Automated regression test | A | The Playwright + axe test in section 5 passes for the default state, the open dialog, the invalid form, and the confirmation state, with 0 violations for `wcag2a`, `wcag2aa`, `wcag21aa`, and `wcag22aa`. This is a regression guard, not a conformance claim. | 10 |

### Critical failures

A submission fails regardless of the rubric total if any of the following is present:

- a keyboard trap or a flow that cannot be completed by keyboard;
- a control with no accessible name;
- an authentication step that blocks paste or password managers without an alternative;
- content that is completely hidden at 200% zoom or 320 CSS pixels;
- a modal dialog that cannot be closed with the keyboard or that does not return focus;
- an error that is reported only by colour, with no text;
- an automatic audio or motion element that cannot be paused when required.

## 5. Executable checks

### 5.1 Automated page scan

Run this against each page and each listed state. The selectors are semantic and do not depend on implementation class names.

```js
// tests/a11y.spec.js
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const states = [
  { name: "sign-in", path: "/sign-in" },
  { name: "address", path: "/checkout/address" },
  { name: "payment", path: "/checkout/payment" },
  { name: "review", path: "/checkout/review" },
  { name: "confirmation", path: "/checkout/confirmation" },
];

for (const state of states) {
  test(`${state.name} has no automated WCAG A/AA violations`, async ({ page }) => {
    await page.goto(state.path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}

test("settings dialog and invalid form state have no automated violations", async ({ page }) => {
  await page.goto("/checkout/address");
  await page.getByRole("button", { name: "Open settings" }).click();
  let results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(results.violations).toEqual([]);

  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Continue to payment" }).click();
  await page.getByRole("button", { name: "Place order" }).click();
  results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(results.violations).toEqual([]);
});
```

A zero-violation result confirms only that the enabled rules found nothing in those states.

### 5.2 Keyboard script

Record the result of this procedure in the test record:

1. Reload the page and press Tab once. The skip link must appear.
2. Activate the skip link. Focus must move to the main content, not only the scroll position.
3. Complete sign-in, address, payment, review, and confirmation with the keyboard only.
4. At each step, confirm the focus indicator is visible and the focused control is not covered by a sticky element.
5. Open Settings, press Tab repeatedly, and confirm focus does not reach background page content.
6. Press Escape. Confirm the dialog closes and focus returns to the opener.
7. Submit an empty form. Confirm focus moves to the summary and that each summary link reaches its field.
8. Confirm every error is described in text, not only with a red border.

### 5.3 Zoom, reflow, and text spacing

1. Set browser zoom to 200%. Confirm no content or control is clipped.
2. Set the viewport to 320 CSS pixels wide. Confirm there is no horizontal scrolling except for a data table or other content that genuinely requires two dimensions.
3. Override the page with the WCAG 1.4.12 values and confirm no overlap or clipping.
4. Enable the operating system's forced-colours mode. Confirm controls, states, and focus indicators remain visible.

### 5.4 Contrast measurements

Record the foreground, background, computed ratio, and threshold for each text style and each UI boundary. Use the WCAG formula, not a subjective comparison. The lesson 5 calculator is suitable for opaque sRGB pairs; text over images or gradients requires a worst-case sample or a solid backing.

### 5.5 Assistive-technology pass

Run at least one of the target combinations: NVDA with Firefox or Chrome; JAWS with Chrome or Edge; VoiceOver with Safari; TalkBack with Chrome. Confirm the reading order, form labels and errors, dialog name and modal behavior, table headers, and status announcements. Record the browser, screen reader, and version.

## 6. Rubric

| Area | Points | Criteria | Lesson |
|---|---:|---|---|
| Semantics and structure | 15 | AC1, AC5 (names), AC12 | 1, 2, 7 |
| Keyboard and focus | 20 | AC2, AC3, AC4 | 3, 8 |
| Forms, errors, and authentication | 20 | AC5, AC6, AC7 | 6 |
| Visual accessibility | 15 | AC8, AC9, AC10 | 5 |
| Media, motion, and targets | 10 | AC11, AC13 | 7 |
| Status messages and dialog | 10 | AC4, AC14 | 4, 8, 9 |
| Testing evidence | 10 | AC15, test record, screen-reader pass | 10 |
| **Total** | **100** | | |

A score of 80 or more passes, provided no critical failure in section 4 is present. A criterion that was not tested is recorded as not tested, not as passed.

## 7. Submission

Submit:

1. The runnable flow, with no secrets or real payment data.
2. The test record: browser and versions, screen reader and version, the keyboard script result, zoom and reflow result, contrast measurements, and the axe output.
3. A short note stating what was tested, what was not tested, and the WCAG version and level used for any conformance statement.
4. The completed rubric with evidence links or file references.

## 8. Out of scope

- Real payment processing, authentication security review, and server-side fraud controls.
- A legal compliance determination or a VPAT/ACR.
- Every browser and assistive-technology combination; the project requires at least one documented screen-reader pass.
- Native mobile applications, PDF documents, and office documents.
- A complete design system; the project evaluates the flow, not a component library.
