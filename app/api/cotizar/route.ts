import { NextResponse } from "next/server";
import { estimateQuote, type QuoteFormData } from "@/lib/estimate";

export async function POST(request: Request) {
  const body = (await request.json()) as QuoteFormData;

  if (!body.name || !body.phone || !body.city || !body.monthlyBill) {
    return NextResponse.json(
      { ok: false, error: "Faltan datos obligatorios." },
      { status: 400 },
    );
  }

  const estimate = estimateQuote(Number(body.monthlyBill), body.projectType ?? "hogar");

  return NextResponse.json({
    ok: true,
    message: "Cotización recibida. Un asesor de WIQUIA te contactará pronto.",
    estimate,
  });
}
