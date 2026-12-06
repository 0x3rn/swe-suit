"use client";

import { useState } from "react";
import { nextBugChallenges, nextQuizQuestions } from "@/content/challenges";

export function ChallengesClient() {
  const [tab, setTab] = useState<"quiz" | "bugs">("quiz");

  // Quiz state
  const [qIdx, setQIdx] = useState(0);
  const [qSelected, setQSelected] = useState<number | null>(null);
  const [qScore, setQScore] = useState(0);
  const [qFinished, setQFinished] = useState(false);

  // Bug-hunt state
  const [bIdx, setBIdx] = useState(0);
  const [bSelected, setBSelected] = useState<number | null>(null);
  const [bScore, setBScore] = useState(0);
  const [bFinished, setBFinished] = useState(false);

  const currentQ = nextQuizQuestions[qIdx];
  const currentB = nextBugChallenges[bIdx];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setTab("quiz")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${
              tab === "quiz"
                ? "bg-blue-600 text-white"
                : "border border-zinc-800 bg-zinc-900 text-zinc-300"
            }`}
          >
            Mastery Quiz ({nextQuizQuestions.length} Qs)
          </button>
          <button
            type="button"
            onClick={() => setTab("bugs")}
            className={`rounded-lg px-4 py-2 text-sm font-semibold ${
              tab === "bugs"
                ? "bg-blue-600 text-white"
                : "border border-zinc-800 bg-zinc-900 text-zinc-300"
            }`}
          >
            Production Bug-Hunt ({nextBugChallenges.length} Levels)
          </button>
        </div>

        <div className="flex gap-3 text-sm text-zinc-400">
          <span className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1">
            Quiz: <strong className="text-white">{qScore}/{nextQuizQuestions.length}</strong>
          </span>
          <span className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1">
            Bugs Fixed: <strong className="text-white">{bScore}/{nextBugChallenges.length}</strong>
          </span>
        </div>
      </div>

      {tab === "quiz" && currentQ && (
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6">
          {qFinished ? (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">
                Quiz Complete! Score: {qScore} / {nextQuizQuestions.length}
              </h2>
              <p className="text-sm text-zinc-300">
                Try the Production Bug-Hunt tab next to practice spotting real security, caching,
                and App Router bugs.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQIdx(0);
                  setQSelected(null);
                  setQScore(0);
                  setQFinished(false);
                }}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
              >
                Restart Quiz
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span className="rounded-full bg-blue-950 px-2.5 py-0.5 font-semibold text-blue-300">
                  {currentQ.topic}
                </span>
                <span>
                  Question {qIdx + 1} of {nextQuizQuestions.length}
                </span>
              </div>
              <h2 className="text-lg font-bold text-white">{currentQ.prompt}</h2>
              {currentQ.code && (
                <pre className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 font-mono text-xs text-blue-200">
                  <code>{currentQ.code}</code>
                </pre>
              )}
              <div className="grid gap-2.5">
                {currentQ.options.map((opt, idx) => {
                  const isCorrect = idx === currentQ.answerIndex;
                  const isChosen = idx === qSelected;
                  let cls = "border-zinc-800 bg-zinc-950/70 text-zinc-200 hover:border-blue-500";
                  if (qSelected !== null) {
                    if (isCorrect) cls = "border-emerald-500 bg-emerald-950/40 text-emerald-100";
                    else if (isChosen) cls = "border-red-500 bg-red-950/40 text-red-100";
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={qSelected !== null}
                      onClick={() => {
                        setQSelected(idx);
                        if (idx === currentQ.answerIndex) setQScore((s) => s + 1);
                      }}
                      className={`rounded-xl border px-4 py-3 text-left text-sm transition ${cls}`}
                    >
                      {String.fromCharCode(65 + idx)}. {opt}
                    </button>
                  );
                })}
              </div>
              {qSelected !== null && (
                <div className="rounded-xl border border-zinc-700 bg-zinc-950 p-4 text-sm text-zinc-200">
                  <strong>
                    {qSelected === currentQ.answerIndex ? "Correct! " : "Not quite. "}
                  </strong>
                  {currentQ.explanation}
                </div>
              )}
              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={qSelected === null}
                  onClick={() => {
                    if (qIdx + 1 < nextQuizQuestions.length) {
                      setQIdx((i) => i + 1);
                      setQSelected(null);
                    } else {
                      setQFinished(true);
                    }
                  }}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-40"
                >
                  {qIdx + 1 === nextQuizQuestions.length ? "Finish Quiz ✓" : "Next Question →"}
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {tab === "bugs" && currentB && (
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6">
          {bFinished ? (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-white">
                Bug-Hunt Complete! Fixed {bScore} / {nextBugChallenges.length} production bugs.
              </h2>
              <button
                type="button"
                onClick={() => {
                  setBIdx(0);
                  setBSelected(null);
                  setBScore(0);
                  setBFinished(false);
                }}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
              >
                Replay Bug-Hunt
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span className="rounded-full bg-amber-950 px-2.5 py-0.5 font-semibold text-amber-300">
                  {currentB.level}
                </span>
                <span>
                  Level {bIdx + 1} of {nextBugChallenges.length}
                </span>
              </div>
              <h2 className="text-lg font-bold text-white">{currentB.title}</h2>
              <pre className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-4 font-mono text-xs text-blue-200">
                <code>{currentB.code}</code>
              </pre>
              <div className="grid gap-2.5">
                {currentB.options.map((opt, idx) => {
                  const isCorrect = idx === currentB.answerIndex;
                  const isChosen = idx === bSelected;
                  let cls = "border-zinc-800 bg-zinc-950/70 text-zinc-200 hover:border-blue-500";
                  if (bSelected !== null) {
                    if (isCorrect) cls = "border-emerald-500 bg-emerald-950/40 text-emerald-100";
                    else if (isChosen) cls = "border-red-500 bg-red-950/40 text-red-100";
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={bSelected !== null}
                      onClick={() => {
                        setBSelected(idx);
                        if (idx === currentB.answerIndex) setBScore((s) => s + 1);
                      }}
                      className={`rounded-xl border px-4 py-3 text-left text-sm transition ${cls}`}
                    >
                      {String.fromCharCode(65 + idx)}. {opt}
                    </button>
                  );
                })}
              </div>
              {bSelected !== null && (
                <div className="rounded-xl border border-zinc-700 bg-zinc-950 p-4 text-sm text-zinc-200">
                  <strong>
                    {bSelected === currentB.answerIndex ? "Bug squashed! " : "Still buggy! "}
                  </strong>
                  {currentB.explanation}
                </div>
              )}
              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={bSelected === null}
                  onClick={() => {
                    if (bIdx + 1 < nextBugChallenges.length) {
                      setBIdx((i) => i + 1);
                      setBSelected(null);
                    } else {
                      setBFinished(true);
                    }
                  }}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-40"
                >
                  {bIdx + 1 === nextBugChallenges.length ? "Finish Arena ✓" : "Next Bug →"}
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
