"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PROJECT } from "@/data/project";

export default function ExploreWizard() {
  const router = useRouter();
  const steps = PROJECT.steps;

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>(
    Object.fromEntries(steps.map((s) => [s.id, s.prefill])),
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const step = steps[current];
  const isLast = current === steps.length - 1;
  const progress = Math.round(((current + 1) / steps.length) * 100);

  function handleChange(value: string) {
    setAnswers((prev) => ({ ...prev, [step.id]: value }));
  }

  function handleNext() {
    if (current < steps.length - 1) {
      setCurrent((c) => c + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleBack() {
    if (current > 0) {
      setCurrent((c) => c - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  async function handleSubmit() {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          project: PROJECT.projectTitle,
          client: PROJECT.clientName,
          answers,
        }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        router.push("/complete");
      } else {
        setError(data.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Progress bar */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <p
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: "var(--sw-muted)" }}
          >
            Step {current + 1} of {steps.length}
          </p>
          <p className="font-mono text-xs" style={{ color: "var(--sw-uni-ink)" }}>
            {step.label}
          </p>
        </div>
        <div
          className="h-0.5 w-full rounded-full"
          style={{ background: "var(--sw-line)" }}
        >
          <div
            className="h-0.5 rounded-full transition-all duration-500"
            style={{ width: `${progress}%`, background: "var(--sw-uni)" }}
          />
        </div>
      </div>

      {/* Question */}
      <h2
        className="text-2xl leading-snug"
        style={{ color: "var(--sw-text)" }}
      >
        {step.prompt}
      </h2>

      {/* Quote from intake call */}
      <blockquote
        className="rounded-xl px-5 py-4 border-l-2"
        style={{
          borderColor: "var(--sw-uni)",
          background: "var(--sw-surface-2)",
        }}
      >
        <p
          className="text-sm italic leading-relaxed"
          style={{ color: "var(--sw-muted)" }}
        >
          {step.callNote}
        </p>
        <p
          className="mt-2 font-mono text-xs opacity-60"
          style={{ color: "var(--sw-muted)" }}
        >
          from your intake call
        </p>
      </blockquote>

      {/* Answer field */}
      <div>
        <label
          className="mb-2 block text-sm"
          style={{ color: "var(--sw-muted)" }}
        >
          Your words, shaped since the call
        </label>
        <textarea
          rows={7}
          value={answers[step.id]}
          onChange={(e) => handleChange(e.target.value)}
          className="w-full rounded-xl px-4 py-3 text-base outline-none transition-colors resize-none"
          style={{
            background: "var(--sw-surface)",
            border: "1px solid var(--sw-line)",
            color: "var(--sw-text)",
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = "var(--sw-uni)";
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = "var(--sw-line)";
          }}
        />
      </div>

      {/* Error */}
      {error && (
        <p className="text-sm" style={{ color: "#ff6b6b" }}>
          {error}
        </p>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={handleBack}
          disabled={current === 0}
          className="rounded-full px-5 py-2.5 text-sm transition-colors disabled:opacity-30"
          style={{
            border: "1px solid var(--sw-line)",
            color: "var(--sw-muted)",
          }}
        >
          Back
        </button>

        {isLast ? (
          <button
            onClick={handleSubmit}
            disabled={busy}
            className="rounded-full px-7 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-50"
            style={{
              background: "var(--sw-uni)",
              color: "var(--sw-bg)",
            }}
          >
            {busy ? "Sending..." : "Shape the vision"}
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="rounded-full px-7 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
            style={{
              background: "var(--sw-uni)",
              color: "var(--sw-bg)",
            }}
          >
            Continue
          </button>
        )}
      </div>
    </div>
  );
}
