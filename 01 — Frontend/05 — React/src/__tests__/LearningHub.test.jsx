import { describe, it, expect, vi } from "vitest";
import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App.jsx";
import PhaseNineNotes from "../lessons/9. PhaseNine.jsx";
import PhaseTenNotes from "../lessons/10. PhaseTen.jsx";
import PhaseElevenNotes, { DemoErrorBoundary } from "../lessons/11. PhaseEleven.jsx";
import ReactChallenges from "../challenges/ReactChallenges.jsx";
import InterviewPrepViewer from "../interview/InterviewPrepViewer.jsx";
import { REACT_INTERVIEW_BASIC } from "../interview/1. ReactInterviewQuestionsBasic.js";
import { REACT_INTERVIEW_ADVANCED } from "../interview/2. ReactInterviewQuestionsAdvanced.js";

describe("React 19 Complete Learning Hub", () => {
  it("renders navigation for all 12 phases, challenges, and interview prep", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByText(/React 19 Complete Learning Hub/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Phase 1: React Fundamentals/i })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Phase 9: Mental Model/i }));
    expect(screen.getByRole("heading", { name: /Phase 9: React Mental Model/i })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /12 Interactive Challenges/i }));
    expect(screen.getByRole("heading", { name: /12 Hands-On React Challenges/i })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /200 Interview Q&As/i }));
    expect(screen.getByRole("heading", { name: /200 React Interview Questions/i })).toBeInTheDocument();
  });

  it("Phase 9 demonstrates snapshot vs functional updater and key-based state reset", async () => {
    const user = userEvent.setup();
    render(<PhaseNineNotes />);

    await user.click(screen.getByRole("button", { name: /Broken \+3/i }));
    expect(screen.getByText("1")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Fixed \+3/i }));
    expect(screen.getByText("4")).toBeInTheDocument();

    const input = screen.getByPlaceholderText(/Write message to Alice/i);
    await user.type(input, "Hi Alice!");
    expect(input).toHaveValue("Hi Alice!");

    await user.click(screen.getByRole("button", { name: "Bob" }));
    expect(screen.getByPlaceholderText(/Write message to Bob/i)).toHaveValue("");
  });

  it("Phase 10 demonstrates useSyncExternalStore, useImperativeHandle, useDeferredValue, and use()", async () => {
    const user = userEvent.setup();
    await act(async () => {
      render(<PhaseTenNotes />);
    });

    expect(screen.getByText(/^Online$/)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Trigger Handle/i }));
    expect(screen.getByLabelText(/Accessible Field/i)).toHaveValue("Filled via imperative handle!");

    expect(await screen.findByText(/React 19's use\(\) unwraps Promises/i)).toBeInTheDocument();
  });

  it("Phase 11 demonstrates real createPortal modal and real ErrorBoundary recovery", async () => {
    const user = userEvent.setup();
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    render(<PhaseElevenNotes />);

    await user.click(screen.getByRole("button", { name: /Open Portal Modal/i }));
    expect(screen.getByRole("dialog", { name: /Portal Modal Demo/i })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Close Modal/i }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Trigger Render Crash/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(/Simulated component crash/i);

    spy.mockRestore();
  });

  it("DemoErrorBoundary catches errors cleanly and recovers", async () => {
    const user = userEvent.setup();
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    let shouldThrow = true;
    function Bomb() {
      if (shouldThrow) throw new Error("Boom!");
      return <p>Recovered OK</p>;
    }

    render(
      <DemoErrorBoundary>
        <Bomb />
      </DemoErrorBoundary>
    );

    expect(screen.getByRole("alert")).toHaveTextContent("Boom!");
    shouldThrow = false;
    await user.click(screen.getByRole("button", { name: /Recover Component/i }));
    expect(screen.getByText("Recovered OK")).toBeInTheDocument();
    spy.mockRestore();
  });

  it("ReactChallenges reveals live solutions and runs the 15-question Quiz & Bug-Hunt game", async () => {
    const user = userEvent.setup();
    render(<ReactChallenges />);

    const revealButtons = screen.getAllByRole("button", { name: /Reveal Live Solution/i });
    expect(revealButtons).toHaveLength(12);

    await user.click(revealButtons[0]);
    await user.click(screen.getByRole("button", { name: /Add \+5 Safely/i }));
    expect(screen.getByText(/Count: 5/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /15-Question Quiz & Bug-Hunt/i }));
    expect(screen.getByText(/Question 1 of 15/i)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /same render snapshot/i }));
    expect(screen.getByText(/Correct!/i)).toBeInTheDocument();
  });

  it("Interview Prep contains all 200 uniquely numbered Q&As and filters accurately", async () => {
    const user = userEvent.setup();
    expect(REACT_INTERVIEW_BASIC).toHaveLength(100);
    expect(REACT_INTERVIEW_ADVANCED).toHaveLength(100);

    const allIds = new Set([...REACT_INTERVIEW_BASIC, ...REACT_INTERVIEW_ADVANCED].map((q) => q.id));
    expect(allIds.size).toBe(200);

    render(<InterviewPrepViewer />);
    expect(screen.getByText(/Showing/i)).toHaveTextContent("Showing 200 of 200 questions");

    await user.type(screen.getByPlaceholderText(/Search 200 questions/i), "useEffectEvent");
    expect(screen.getByText(/Q129\./i)).toBeInTheDocument();
  });
});
