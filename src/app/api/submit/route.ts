import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const project = String(data?.project ?? "").trim();
    const client = String(data?.client ?? "").trim();
    const answers = data?.answers;

    if (!project || !client || !answers || typeof answers !== "object") {
      return NextResponse.json(
        { ok: false, error: "Missing required fields." },
        { status: 400 },
      );
    }

    const payload = {
      project,
      client,
      answers,
      source: "intelligencelab/ideation-explorer",
      at: new Date().toISOString(),
    };

    const webhook = process.env.SUBMIT_WEBHOOK_URL;
    if (webhook) {
      await fetch(webhook, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      }).catch(() => {});
    } else {
      console.log("[ideation-submit]", JSON.stringify(payload, null, 2));
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
