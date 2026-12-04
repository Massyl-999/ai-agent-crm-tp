import { NextResponse } from "next/server";

const FASTAPI_URL = process.env.FASTAPI_URL ?? "http://127.0.0.1:8001";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ action: string }> }
) {
  const { action } = await params;

  if (action !== "increment" && action !== "decrement") {
    return NextResponse.json(
      { error: "Action inconnue." },
      { status: 400 }
    );
  }

  try {
    const response = await fetch(`${FASTAPI_URL}/counter/${action}`, {
      method: "POST",
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "FastAPI a retourné une erreur." },
        { status: 502 }
      );
    }

    const data = await response.json();

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { error: "Impossible de joindre FastAPI." },
      { status: 503 }
    );
  }
}