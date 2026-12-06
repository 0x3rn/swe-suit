import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App.jsx";
import TailwindChallenges from "../challenges/TailwindChallenges.jsx";
import TailwindInterviewViewer from "../interview/TailwindInterviewViewer.jsx";
import { TAILWIND_INTERVIEW_BASIC } from "../interview/1. TailwindInterviewBasic.js";
import { TAILWIND_INTERVIEW_ADVANCED } from "../interview/2. TailwindInterviewAdvanced.js";

describe("Tailwind CSS v4 Complete Learning Hub", () => {
  it("navigates across lessons, interactive games, and 200 interview Q&As", async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getByText(/Tailwind CSS v4 Complete Learning Hub/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /1\. Setup, Oxide Engine/i })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /7\. Responsive & Dark/i }));
    expect(screen.getByRole("heading", { name: /7\. Mobile-First Breakpoints/i })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Interactive Games/i }));
    expect(screen.getByRole("heading", { name: /Tailwind CSS v4 Interactive Games/i })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /200 Interview Q&As/i }));
    expect(screen.getByRole("heading", { name: /200 Tailwind CSS v4 Interview Questions/i })).toBeInTheDocument();
  });

  it("Style Builder Game checks missing classes and rewards exact matches", async () => {
    const user = userEvent.setup();
    render(<TailwindChallenges />);

    await user.click(screen.getByRole("button", { name: /Check Solution/i }));
    expect(screen.getByRole("status")).toHaveTextContent(/Still missing 6 required utility classes/i);

    await user.click(screen.getByRole("button", { name: /Fill Answer/i }));
    await user.click(screen.getByRole("button", { name: /Check Solution/i }));
    expect(screen.getByRole("status")).toHaveTextContent(/Perfect match/i);
  });

  it("Quiz Game scores right answers and advances through questions", async () => {
    const user = userEvent.setup();
    render(<TailwindChallenges />);

    await user.click(screen.getByRole("button", { name: /20-Question Quiz Game/i }));
    expect(screen.getByText(/Question 1 of 20/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: '@import "tailwindcss";' }));
    expect(screen.getByText(/Correct!/i)).toBeInTheDocument();
    expect(screen.getByText(/Score: 1 \| Streak: 1/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Next Question/i }));
    expect(screen.getByText(/Question 2 of 20/i)).toBeInTheDocument();
  });

  it("Interview Viewer contains all 200 uniquely numbered Tailwind Q&As and filters accurately", async () => {
    const user = userEvent.setup();
    expect(TAILWIND_INTERVIEW_BASIC).toHaveLength(100);
    expect(TAILWIND_INTERVIEW_ADVANCED).toHaveLength(100);

    const uniqueIds = new Set([...TAILWIND_INTERVIEW_BASIC, ...TAILWIND_INTERVIEW_ADVANCED].map((q) => q.id));
    expect(uniqueIds.size).toBe(200);

    render(<TailwindInterviewViewer />);
    expect(screen.getByText(/Showing/i)).toHaveTextContent("Showing 200 of 200 questions");

    await user.type(screen.getByPlaceholderText(/Search 200 questions/i), "@utility");
    expect(screen.getByText(/Q111\./i)).toBeInTheDocument();
  });
});
