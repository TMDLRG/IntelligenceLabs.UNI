import type { Metadata } from "next";
import Link from "next/link";
import { PROJECT } from "@/data/project";

export const metadata: Metadata = {
  title: `Vision Shaped | ${PROJECT.projectTitle}`,
};

export default function CompletePage() {
  return (
    <main
      className="min-h-screen px-6 py-20"
      style={{ background: "var(--sw-bg)" }}
    >
      <div className="mx-auto max-w-xl space-y-10 text-center">
        {/* Status */}
        <div>
          <p
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: "var(--sw-uni-ink)" }}
          >
            Vision shaped
          </p>
          <h1
            className="mt-4 text-4xl sm:text-5xl"
            style={{ color: "var(--sw-text)" }}
          >
            We are listening.
          </h1>
          <p className="mt-4 text-lg leading-relaxed" style={{ color: "var(--sw-muted)" }}>
            Your two Statements of Work for{" "}
            <span style={{ color: "var(--sw-text)" }}>{PROJECT.projectTitle}</span>{" "}
            are being prepared. You will hear from us within three business days.
          </p>
        </div>

        {/* Next steps card */}
        <div
          className="rounded-2xl p-8 text-left space-y-4"
          style={{
            background: "var(--sw-surface)",
            border: "1px solid var(--sw-line)",
          }}
        >
          <p
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: "var(--sw-muted)" }}
          >
            What happens next
          </p>
          <ol className="space-y-3">
            {[
              "We review your shaped vision alongside your intake transcript.",
              "Two fixed-price Statements of Work arrive within three business days.",
              "You sign the first. Work on " +
                PROJECT.projectTitle +
                " begins inside thirty days.",
            ].map((item, i) => (
              <li key={i} className="flex gap-4">
                <span
                  className="shrink-0 font-mono"
                  style={{ color: "var(--sw-uni-ink)" }}
                >
                  {i + 1}.
                </span>
                <span style={{ color: "var(--sw-muted)" }}>{item}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Footer link */}
        <Link
          href="/"
          className="inline-block text-sm underline underline-offset-4 transition-colors"
          style={{ color: "var(--sw-muted)" }}
        >
          Back to start
        </Link>
      </div>
    </main>
  );
}
