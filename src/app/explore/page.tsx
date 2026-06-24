import type { Metadata } from "next";
import Link from "next/link";
import ExploreWizard from "@/components/ExploreWizard";
import { PROJECT } from "@/data/project";

export const metadata: Metadata = {
  title: `Explore | ${PROJECT.projectTitle}`,
};

export default function ExplorePage() {
  return (
    <main
      className="min-h-screen px-6 py-16"
      style={{ background: "var(--sw-bg)" }}
    >
      <div className="mx-auto max-w-2xl space-y-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="font-mono text-xs uppercase tracking-widest transition-colors"
            style={{ color: "var(--sw-muted)" }}
          >
            {PROJECT.projectTitle}
          </Link>
          <span className="font-mono text-xs" style={{ color: "var(--sw-line)" }}>
            /
          </span>
          <span
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: "var(--sw-uni-ink)" }}
          >
            Explorer
          </span>
        </div>

        {/* Title */}
        <div>
          <h1
            className="text-3xl sm:text-4xl"
            style={{ color: "var(--sw-text)" }}
          >
            Shape the vision
          </h1>
          <p className="mt-2 text-sm" style={{ color: "var(--sw-muted)" }}>
            Six prompts. Each one starts from what you said on the call. Edit freely.
          </p>
        </div>

        {/* Wizard */}
        <ExploreWizard />
      </div>
    </main>
  );
}
