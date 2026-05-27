import { NextResponse } from "next/server";
import Stripe from "stripe";
import nodemailer from "nodemailer";

const stripeKey = process.env.STRIPE_SECRET_KEY || "";

const stripe = new Stripe(stripeKey, {
  apiVersion: "2023-10-16" as any,
});

export const dynamic = "force-dynamic";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 465),
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export async function POST(request: Request) {
  try {
    const { items, fluxCarePriceId, customerData } = await request.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Koszyk jest pusty" }, { status: 400 });
    }

    const dataWpisu = new Date().toLocaleString("pl-PL", {
      timeZone: "Europe/Warsaw",
    });

    const listaProduktowHtml = items
      .map(
        (item: any) =>
          `<li><strong>${item.name}</strong> - ${item.price} PLN (Ilość: ${item.quantity})</li>`
      )
      .join("");

    await transporter.sendMail({
      from: `"FLUXBASE SYSTEM" <${process.env.SMTP_USER}>`,
      to: process.env.RECEIVER_EMAIL || process.env.SMTP_USER,
      replyTo: customerData?.email || process.env.SMTP_USER,
      subject: `[NOWE ZAMÓWIENIE] Inicjalizacja płatności - ${
        customerData?.name || "Klient"
      }`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; border: 1px solid #000; padding: 30px;">
          <h2 style="margin-top: 0; border-bottom: 2px solid #000; padding-bottom: 10px;">
            NOWA PRÓBA ZAKUPU - FLUXBASE
          </h2>

          <p><strong>Data inicjalizacji:</strong> ${dataWpisu}</p>

          <h3 style="background: #F5F5F5; padding: 10px;">DANE KONTAKTOWE:</h3>
          <p><strong>Imię:</strong> ${customerData?.name || "Nie podano"}</p>
          <p><strong>E-mail:</strong> ${customerData?.email || "Nie podano"}</p>
          <p><strong>Telefon:</strong> ${customerData?.phone || "Nie podano"}</p>

          <h3 style="background: #F5F5F5; padding: 10px;">ZAMÓWIONE MODUŁY:</h3>
          <ul>${listaProduktowHtml}</ul>

          <p><strong>FLUXCARE:</strong> ${
            fluxCarePriceId ? "TAK - produkt subskrypcyjny Stripe" : "BRAK / BŁĄD ID"
          }</p>
        </div>
      `,
    });

    if (
      !fluxCarePriceId ||
      typeof fluxCarePriceId !== "string" ||
      !fluxCarePriceId.startsWith("price_")
    ) {
      return NextResponse.json(
        { error: "Brakuje poprawnego produktu FLUXCARE ze Stripe." },
        { status: 400 }
      );
    }

    const lineItems: any[] = items.map((item: any) => ({
      price_data: {
        currency: "pln",
        product_data: {
          name: item.name,
          description: item.description || "Produkt cyfrowy FLUXBASE",
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));

    lineItems.push({
      price: fluxCarePriceId,
      quantity: 1,
    });

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      line_items: lineItems,
      mode: "subscription",
      customer_email: customerData?.email || undefined,
      phone_number_collection: { enabled: true },
      success_url: `${baseUrl}/sukces?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/sklep?canceled=true`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    console.error("Koszyk API Error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}