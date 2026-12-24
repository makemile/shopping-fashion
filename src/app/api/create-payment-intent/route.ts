import { CheckoutItem } from "@app-types/dataTypes";
import { NextResponse } from "next/server";
import Stripe from "stripe";

export async function POST(request: Request) {
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
    const { items }: { items?: CheckoutItem[] } = await request.json();

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: "El carrito está vacío" },
        { status: 400 },
      );
    }

    const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] =
      items.map((product) => {
        const validImages: string[] =
          product.images &&
          product.images.startsWith("http") &&
          product.images !== "https://picsum.photos" &&
          product.images !== "https://picsum.photos"
            ? [product.images]
            : [];

        return {
          price_data: {
            currency: "usd",
            product_data: {
              name: product.title,
              images: validImages,
            },
            unit_amount: Math.round(product.price * 100),
          },
          quantity: product.quantity || 1,
        };
      });

    const origin = request.headers.get("origin") || "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      line_items,
      mode: "payment",
      success_url: `${origin}/my-orders/last?success=true`,
      cancel_url: `${origin}/my-orders`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Error interno en Stripe";
    console.error("Error en Stripe:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
