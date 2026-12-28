import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "Der OpenAI-API-Schlüssel ist auf dem Server noch nicht verfügbar. Bitte den Codespace nach dem Speichern des Secrets neu starten." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const message = typeof body.message === "string" ? body.message.trim() : "";
    if (!message) {
      return NextResponse.json({ error: "Bitte gib eine Nachricht ein." }, { status: 400 });
    }
    if (message.length > 8000) {
      return NextResponse.json({ error: "Deine Nachricht ist zu lang. Bitte kürze sie auf maximal 8.000 Zeichen." }, { status: 400 });
    }

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        instructions: "Du bist MindPilot, ein freundlicher, klarer und pragmatischer persönlicher Produktivitätsassistent. Antworte auf Deutsch, sofern der Nutzer nicht anders schreibt. Hilf beim Planen, Priorisieren, Strukturieren und Reflektieren. Erfinde keine Informationen. Gib konkrete, umsetzbare Vorschläge und halte Antworten angenehm kompakt.",
        input: message,
        max_output_tokens: 700,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      const detail = data?.error?.message || "Die Anfrage an OpenAI ist fehlgeschlagen.";
      return NextResponse.json({ error: detail }, { status: response.status });
    }

    const answer = (data?.output ?? [])
      .flatMap((item: { content?: Array<{ type?: string; text?: string }> }) => item.content ?? [])
      .filter((item: { type?: string }) => item.type === "output_text")
      .map((item: { text?: string }) => item.text ?? "")
      .join("\n")
      .trim();

    if (!answer) {
      return NextResponse.json({ error: "MindPilot hat leider keine Textantwort erhalten. Bitte versuche es erneut." }, { status: 502 });
    }

    return NextResponse.json({ answer });
  } catch {
    return NextResponse.json({ error: "Es gab einen technischen Fehler. Bitte versuche es gleich noch einmal." }, { status: 500 });
  }
}
