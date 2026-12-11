import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { password?: string };
    const input = (body.password ?? "").trim();
    const expected = (process.env.ADMIN_PASSWORD || "warungmakanbetawi").trim();

    if (!input || input !== expected) {
      return NextResponse.json(
        { ok: false, error: "Password salah. Silakan coba lagi." },
        { status: 401 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Permintaan tidak valid." },
      { status: 400 }
    );
  }
}
