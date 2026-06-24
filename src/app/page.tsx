import type { Metadata } from "next";
import Link from "next/link";
import { PROJECT } from "@/data/project";

export const metadata: Metadata = {
  title: `${PROJECT.projectTitle} | Ideation Explorer`,
  description: `The Ideation Explorer for ${PROJECT.projectTitle}. Shape your vision before your two Statements of Work.`,
};

export default function WelcomePage() {
  return (
    <main
      className="min-h-screen px-6 py-20"
      style={{ background: "var(--sw-bg)" }}
    >
      <div className="mx-auto max-w-2xl space-y-12">
        {/* Header */}
        <div>
          <p
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: "var(--sw-uni-ink)" }}
          >
            SolutionWright Universal
          </p>
          <h1
            className="mt-3 text-5xl sm:text-6xl"
            style={{ color: "var(--sw-text)" }}
          >
            Ideation Explorer
          </h1>
          <p className="mt-4 text-lg" style={{ color: "var(--sw-muted)" }}>
            A quiet workbench. Your vision, in your own words. Under an hour.
          </p>
        </div>

        {/* Project card */}
        <div
          className="rounded-2xl p-8 space-y-5"
          style={{
            background: "var(--sw-surface)",
            border: "1px solid var(--sw-line)",
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p
                className="font-mono text-xs uppercase tracking-widest"
                style={{ color: "var(--sw-muted)" }}
              >
                Project
              </p>
              <h2
                className="mt-1 text-2xl"
                style={{ color: "var(--sw-text)" }}
              >
                {PROJECT.projectTitle}
              </h2>
              <p className="mt-1 text-sm" style={{ color: "var(--sw-muted)" }}>
                {PROJECT.tagline}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p
                className="font-mono text-xs"
                style={{ color: "var(--sw-muted)" }}
              >
                {PROJECT.engagementTier}
              </p>
              <p
                className="mt-0.5 font-mono text-sm"
                style={{ color: "var(--sw-uni-ink)" }}
              >
                {PROJECT.engagementValue}
              </p>
            </div>
          </div>

          <div
            className="border-t pt-5"
            style={{ borderColor: "var(--sw-line)" }}
          >
            <p
              className="mb-2 font-mono text-xs uppercase tracking-widest"
              style={{ color: "var(--sw-muted)" }}
            >
              Intake summary
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "var(--sw-muted)" }}>
              {PROJECT.intakeSummary}
            </p>
          </div>

          <div
            className="border-t pt-4 flex items-center justify-between text-sm"
            style={{ borderColor: "var(--sw-line)" }}
          >
            <span style={{ color: "var(--sw-muted)" }}>
              Client:{" "}
              <span style={{ color: "var(--sw-text)" }}>
                {PROJECT.clientName}
              </span>
            </span>
            <span
              className="font-mono text-xs"
              style={{ color: "var(--sw-muted)" }}
            >
              {PROJECT.intakeDate}
            </span>
          </div>
        </div>

        {/* How this works */}
        <div className="space-y-4">
          <h3
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: "var(--sw-muted)" }}
          >
            How this works
          </h3>
          <ol className="space-y-3">
            {[
              `Six short prompts, one at a time. Each starts from what you said on the call on ${PROJECT.intakeDate}.`,
              "Refine or expand in your own words. There are no wrong answers.",
              "When you finish, your two Statements of Work are prepared within three business days.",
            ].map((text, i) => (
              <li key={i} className="flex gap-4">
                <span
                  className="shrink-0 font-mono"
                  style={{ color: "var(--sw-uni-ink)" }}
                >
                  {i + 1}.
                </span>
                <span style={{ color: "var(--sw-muted)" }}>{text}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* CTA */}
        <div className="flex items-center gap-6">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-semibold text-base transition-opacity hover:opacity-90"
            style={{
              background: "var(--sw-uni)",
              color: "var(--sw-bg)",
            }}
          >
            Begin the Explorer
          </Link>
          <span className="text-sm" style={{ color: "var(--sw-muted)" }}>
            Usually under an hour
          </span>
        </div>
      </div>
    </main>
  );
}
