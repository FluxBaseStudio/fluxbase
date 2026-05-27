import React from "react";
import Stripe from "stripe";
import Link from "next/link";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
  apiVersion: "2023-10-16" as any,
});

interface SuccessPageProps {
  searchParams: Promise<{ session_id?: string }>;
}

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const { session_id } = await searchParams;

  let customerName = "Klient";
  let productNames: string[] = [];

  if (session_id) {
    try {
      const session = await stripe.checkout.sessions.retrieve(session_id, {
        expand: ["line_items.data.price.product", "customer_details"],
      });

      if (session.customer_details?.name) {
        customerName = session.customer_details.name;
      }

      if (session.line_items?.data) {
        productNames = session.line_items.data.map((item: any) => {
          const product = item.price?.product as Stripe.Product;
          return product?.name || "Produkt premium";
        });
      }
    } catch (err) {
      console.error("Błąd pobierania danych sesji ze Stripe:", err);
    }
  }

  return (
    <div className="success-page">
      <style>{`
        .success-page {
          min-height: 100dvh;
          width: 100%;
          background-color: #FDFDFB;
          font-family: Inter, sans-serif;
          color: #000;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 32px 20px;
          box-sizing: border-box;
          overflow-x: hidden;
        }

        .success-card {
          max-width: 650px;
          width: 100%;
          border: 2px solid #000;
          background-color: #FFF;
          padding: 50px;
          box-sizing: border-box;
          position: relative;
        }

        .success-eyebrow {
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 2px;
          color: #3A86FF;
          text-transform: uppercase;
          margin-bottom: 15px;
        }

        .success-title {
          font-size: 32px;
          font-weight: 900;
          letter-spacing: -1px;
          text-transform: uppercase;
          margin: 0 0 25px;
          line-height: 1.1;
          word-break: break-word;
        }

        .success-products {
          border-bottom: 1px solid rgba(0,0,0,0.1);
          border-top: 1px solid rgba(0,0,0,0.1);
          padding: 20px 0;
          margin-bottom: 30px;
        }

        .success-products-label {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1px;
          color: #666;
          display: block;
          margin-bottom: 10px;
        }

        .success-products-list {
          margin: 0;
          padding-left: 20px;
          font-size: 14px;
          font-weight: 700;
          text-transform: uppercase;
          line-height: 1.6;
        }

        .success-products-list li {
          margin-bottom: 5px;
          word-break: break-word;
        }

        .success-next {
          margin-bottom: 40px;
        }

        .success-next-title {
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin: 0 0 15px;
        }

        .success-steps {
          display: flex;
          flex-direction: column;
          gap: 20px;
          font-size: 13px;
          line-height: 1.6;
          color: #222;
        }

        .success-step {
          display: flex;
          gap: 15px;
        }

        .success-step-num {
          font-weight: 900;
          color: #3A86FF;
          flex-shrink: 0;
        }

        .success-button {
          display: block;
          width: 100%;
          background-color: #000;
          color: #FFF;
          text-decoration: none;
          text-align: center;
          padding: 18px;
          font-weight: 800;
          font-size: 11px;
          letter-spacing: 2px;
          text-transform: uppercase;
          box-sizing: border-box;
          transition: background-color 0.2s ease;
        }

        .success-button:hover {
          background-color: #3A86FF;
        }

        @media (max-width: 640px) {
          .success-page {
            align-items: flex-start;
            padding: 18px;
          }

          .success-card {
            padding: 28px 22px;
          }

          .success-eyebrow {
            font-size: 9px;
            letter-spacing: 1.4px;
          }

          .success-title {
            font-size: 25px;
            letter-spacing: -0.5px;
          }

          .success-products-list {
            font-size: 12px;
          }

          .success-step {
            gap: 10px;
          }

          .success-steps {
            font-size: 12px;
          }

          .success-button {
            padding: 16px 12px;
            font-size: 10px;
            letter-spacing: 1.5px;
          }
        }

        @media (max-width: 380px) {
          .success-card {
            padding: 24px 18px;
          }

          .success-title {
            font-size: 22px;
          }

          .success-step {
            flex-direction: column;
            gap: 4px;
          }
        }
      `}</style>

      <div className="success-card">
        <div className="success-eyebrow">PŁATNOŚĆ ZAKOŃCZONA SUKCESEM</div>

        <h1 className="success-title">
          DZIĘKUJEMY ZA ZAKUP,
          <br />
          {customerName}!
        </h1>

        {productNames.length > 0 && (
          <div className="success-products">
            <span className="success-products-label">ZAMÓWIONE POZYCJE:</span>

            <ul className="success-products-list">
              {productNames.map((name, idx) => (
                <li key={idx}>{name}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="success-next">
          <h3 className="success-next-title">CO WYDARZY SIĘ TERAZ? (KOLEJNE KROKI)</h3>

          <div className="success-steps">
            <div className="success-step">
              <div className="success-step-num">01.</div>
              <div>
                <strong>Rejestracja w systemie:</strong> Pańskie zamówienie zostało wprowadzone do bazy danych FluxBase, a na podany adres e-mail wysłaliśmy automatyczne potwierdzenie transakcji.
              </div>
            </div>

            <div className="success-step">
              <div className="success-step-num">02.</div>
              <div>
                <strong>Kontakt i personalizacja:</strong> W ciągu najbliższych godzin nasz zespół skontaktuje się z Państwem bezpośrednio, aby omówić szczegóły wdrożenia, zebrać wymagane materiały i spersonalizować zakupione moduły pod Państwa identyfikację wizualną.
              </div>
            </div>

            <div className="success-step">
              <div className="success-step-num">03.</div>
              <div>
                <strong>Wdrożenie i konfiguracja:</strong> Po szczegółowych ustaleniach nasi architekci systemowi zaimplementują i skonfigurują szablony w docelowym środowisku, gwarantując pełną operacyjność struktur.
              </div>
            </div>
          </div>
        </div>

        <Link href="/sklep" className="success-button">
          POWRÓT DO SKLEPU
        </Link>
      </div>
    </div>
  );
}