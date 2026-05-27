import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "");

export async function GET() {
  try {
    const prices = await stripe.prices.list({
      active: true,
      expand: ["data.product"],
    });

    const products = prices.data
      .filter((price) => {
        const product = price.product as Stripe.Product;
        return product.active === true;
      })
      .map((price) => {
        const product = price.product as Stripe.Product;

        return {
          id: price.id,
          product_id: product.id,
          name: product.name,
          description: product.description || "",
          metadata: product.metadata || {},
          images: product.images || [],
          unit_amount: price.unit_amount || 0,
          currency: price.currency || "pln",
          recurring: price.recurring,
          product,
        };
      });

    return NextResponse.json(products);
  } catch (error: any) {
    console.error("Błąd pobierania produktów ze Stripe:", error);
    return NextResponse.json([], { status: 500 });
  }
}