"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

export default function ProductDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const router = useRouter();
  const { addToCart, cart, setIsCartOpen } = useCart();

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [emailHtml, setEmailHtml] = useState<string>("");

  const [clientEmail, setClientEmail] = useState("");
  const [clientMessage, setClientMessage] = useState("");
  const [questionStatus, setQuestionStatus] = useState("");
  const [questionLoading, setQuestionLoading] = useState(false);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) throw new Error("Błąd pobierania produktów");

        const data = await res.json();
        const pobranaTablica = Array.isArray(data) ? data : data.products || [];
        const foundProduct = pobranaTablica.find((p: any) => {
          const ids = [
            p?.id,
            p?.price?.id,
            p?.default_price,
            ...(Array.isArray(p?.prices) ? p.prices.map((price: any) => price?.id) : []),
          ]
            .filter(Boolean)
            .map((value: any) => String(value));

          return ids.includes(String(id));
        });

        if (!foundProduct) throw new Error("Nie znaleziono produktu");

        setProduct(foundProduct);

        if (foundProduct.metadata?.kategoria?.toUpperCase() === "MAILE") {
          const url = foundProduct.metadata?.demo_url || foundProduct.demo_url;

          if (url) {
            const cleanUrl = /^https?:\/\//i.test(url) ? url : "https://" + url;
            const htmlRes = await fetch(cleanUrl);

            if (htmlRes.ok) {
              const htmlText = await htmlRes.text();
              setEmailHtml(htmlText);
            } else {
              setEmailHtml("<html><body>Błąd ładowania pliku szablonu e-mail.</body></html>");
            }
          }
        }
      } catch (err) {
        console.error("API Error - fallback:", err);

        setProduct({
          id,
          name: "PRODUKT TESTOWY",
          unit_amount: 6700,
          currency: "pln",
          description: "Automatyczny opis awaryjny szablonu premium.",
          metadata: { demo_url: "", kategoria: "SZABLONY-USLUGOWE" },
        });

        setEmailHtml(
          "<html><body style='font-family:sans-serif;padding:20px;'><h1>Nie znaleziono produktu.</h1></body></html>"
        );
      } finally {
        setLoading(false);
      }
    }

    if (id) fetchProduct();
  }, [id]);

  async function handleQuestionSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!clientEmail || !clientMessage) {
      setQuestionStatus("UZUPEŁNIJ EMAIL I TREŚĆ WIADOMOŚCI.");
      return;
    }

    try {
      setQuestionLoading(true);
      setQuestionStatus("");

      const res = await fetch("/api/product-question", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId: product?.id,
          productName: product?.name,
          productCategory: product?.metadata?.kategoria,
          clientEmail,
          clientMessage,
        }),
      });

      if (!res.ok) throw new Error("Błąd wysyłki");

      setQuestionStatus("WIADOMOŚĆ WYSŁANA +");
      setClientEmail("");
      setClientMessage("");
    } catch (err) {
      console.error(err);
      setQuestionStatus("NIE UDAŁO SIĘ WYSŁAĆ. SPRÓBUJ PONOWNIE.");
    } finally {
      setQuestionLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flux-loading-screen">
        INICJOWANIE INTERAKTYWNEGO PODGLĄDU...
      </div>
    );
  }

  const isEmailCategory = product?.metadata?.kategoria?.toUpperCase() === "MAILE";

  const getCleanDemoUrl = (prod: any) => {
    const rawUrl = prod?.metadata?.demo_url || prod?.demo_url || "";
    const trimmedUrl = String(rawUrl).trim();

    if (!trimmedUrl) return "about:blank";
    return /^https?:\/\//i.test(trimmedUrl) ? trimmedUrl : "https://" + trimmedUrl;
  };

  const demoUrl = getCleanDemoUrl(product);
  const cleanDesc = product?.description || "Brak opisu.";
  const cenaCzysta = product?.price?.unit_amount ? product.price.unit_amount : product?.unit_amount || 0;
  const priceId =
    product?.prices && product.prices.length > 0
      ? product.prices[0].id
      : product?.price?.id || product?.id;

  return (
    <div className="flux-preview-page">
      <style>
        {`
          header, nav, [class*="nav"], [class*="Header"], [class*="navbar"], #__next > nav {
            display: none !important;
            opacity: 0 !important;
            pointer-events: none !important;
          }

          .flux-loading-screen {
            position: fixed;
            inset: 0;
            z-index: 10;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100dvh;
            padding: 20px;
            box-sizing: border-box;
            font-family: Inter, sans-serif;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 2px;
            background-color: #FDFDFB;
            color: #000;
            text-align: center;
          }

          .flux-preview-page {
            background-color: #FDFDFB;
            position: fixed;
            inset: 0;
            width: 100vw;
            height: 100dvh;
            font-family: Inter, sans-serif;
            color: #000;
            display: flex;
            flex-direction: column;
            overflow: hidden;
            z-index: 10;
          }

          .flux-preview-wrap {
            display: flex;
            width: 100vw;
            height: 100dvh;
            overflow: hidden;
          }

          .flux-preview-frame {
            flex: 1;
            height: 100%;
            background-color: #EEE;
            position: relative;
            min-width: 0;
          }

          .flux-no-demo {
            width: 100%;
            height: 100%;
            display: grid;
            place-items: center;
            padding: 30px;
            box-sizing: border-box;
            background: #FDFDFB;
            color: #000;
            font-size: 13px;
            font-weight: 950;
            letter-spacing: 2px;
            text-align: center;
            text-transform: uppercase;
          }

          .flux-preview-side {
            width: 400px;
            border-left: 1px solid #000;
            background-color: #FFF;
            height: 100%;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 40px;
            box-sizing: border-box;
            z-index: 20;
            overflow-y: auto;
            flex-shrink: 0;
          }

          .flux-top-panel {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 18px;
            width: 100%;
            margin-bottom: 45px;
          }

          .flux-back-btn {
            font-size: 10px;
            font-weight: 900;
            letter-spacing: 1.5px;
            color: #666;
            text-transform: uppercase;
            cursor: pointer;
            white-space: nowrap;
          }

          .flux-cart-icon-btn {
            display: flex;
            align-items: center;
            gap: 8px;
            font-weight: 900;
            font-size: 11px;
            letter-spacing: 1px;
            color: #000;
            user-select: none;
            white-space: nowrap;
            transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), color 0.2s ease;
          }

          .flux-cart-icon-btn:hover {
            transform: scale(1.05);
            color: #3A86FF;
          }

          .flux-category {
            font-size: 10px;
            font-weight: 900;
            letter-spacing: 1.5px;
            color: #3A86FF;
            text-transform: uppercase;
          }

          .flux-product-title {
            font-size: 24px;
            font-weight: 900;
            letter-spacing: -1px;
            margin: 10px 0 20px 0;
            text-transform: uppercase;
            line-height: 1.1;
            word-break: break-word;
          }

          .flux-product-price {
            font-size: 22px;
            font-weight: 900;
            letter-spacing: -0.5px;
            margin-bottom: 25px;
            border-bottom: 1px solid rgba(0,0,0,0.08);
            padding-bottom: 20px;
          }

          .flux-product-desc {
            font-size: 12px;
            line-height: 1.6;
            color: #333;
            overflow-y: auto;
            max-height: 190px;
            padding-right: 5px;
            text-transform: none;
          }

          .btn-buy-panel-flux,
          .btn-question-flux {
            transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), background-color 0.3s ease;
            width: 100%;
            background-color: #000;
            color: #FFF;
            border: none;
            padding: 20px;
            font-weight: 800;
            font-size: 11px;
            letter-spacing: 2px;
            cursor: pointer;
            text-transform: uppercase;
            display: block;
            text-align: center;
          }

          .btn-buy-panel-flux:hover,
          .btn-question-flux:hover {
            transform: scale(1.02);
            background-color: #3A86FF;
          }

          .btn-question-flux:disabled {
            opacity: 0.6;
            cursor: not-allowed;
          }

          .flux-question-box {
            border: 1px solid #000;
            background: #FDFDFB;
            padding: 18px;
            margin-top: 22px;
            margin-bottom: 24px;
            box-shadow: 6px 6px 0 #000;
          }

          .flux-question-title {
            font-size: 13px;
            font-weight: 950;
            letter-spacing: -0.4px;
            line-height: 1.05;
            text-transform: uppercase;
            margin-bottom: 8px;
          }

          .flux-question-desc {
            font-size: 10px;
            line-height: 1.45;
            color: #444;
            margin-bottom: 14px;
            text-transform: none;
          }

          .flux-question-input,
          .flux-question-textarea {
            width: 100%;
            border: 1px solid #000;
            background: #FFF;
            color: #000;
            font-family: Inter, sans-serif;
            font-size: 11px;
            font-weight: 700;
            padding: 12px;
            outline: none;
            box-sizing: border-box;
            margin-bottom: 10px;
          }

          .flux-question-input:focus,
          .flux-question-textarea:focus {
            border-color: #3A86FF;
            box-shadow: 0 0 0 2px rgba(58, 134, 255, 0.15);
          }

          .flux-question-textarea {
            min-height: 82px;
            resize: vertical;
          }

          .flux-question-status {
            margin-top: 10px;
            font-size: 9px;
            font-weight: 900;
            letter-spacing: 1px;
            text-transform: uppercase;
            color: #3A86FF;
          }

          @media (max-width: 900px) {
            .flux-preview-page {
              position: relative;
              height: auto;
              min-height: 100dvh;
              overflow-y: auto;
            }

            .flux-preview-wrap {
              flex-direction: column;
              height: auto;
              min-height: 100dvh;
              overflow: visible;
            }

            .flux-preview-frame {
              width: 100%;
              height: 68dvh;
              min-height: 460px;
              flex: none;
            }

            .flux-preview-side {
              width: 100%;
              height: auto;
              min-height: auto;
              padding: 26px 22px 32px;
              border-left: none;
              border-top: 1px solid #000;
              overflow: visible;
            }

            .flux-top-panel {
              margin-bottom: 30px;
            }

            .flux-product-desc {
              max-height: none;
              overflow: visible;
            }
          }

          @media (max-width: 480px) {
            .flux-preview-frame {
              height: 60dvh;
              min-height: 380px;
            }

            .flux-preview-side {
              padding: 22px 18px 28px;
            }

            .flux-top-panel {
              align-items: flex-start;
              flex-direction: column;
              gap: 14px;
            }

            .flux-product-title {
              font-size: 22px;
            }

            .flux-product-price {
              font-size: 20px;
            }

            .flux-question-box {
              padding: 16px;
              box-shadow: 4px 4px 0 #000;
            }

            .btn-buy-panel-flux,
            .btn-question-flux {
              padding: 18px 14px;
              font-size: 10px;
              letter-spacing: 1.5px;
            }
          }
        `}
      </style>

      <div className="flux-preview-wrap">
        <div className="flux-preview-frame">
          {isEmailCategory ? (
            <iframe
              srcDoc={emailHtml}
              style={{ width: "100%", height: "100%", border: "none", overflow: "auto" }}
              title={`Podgląd maila: ${product?.name}`}
              sandbox="allow-popups allow-popups-to-escape-sandbox"
            />
          ) : demoUrl !== "about:blank" ? (
            <iframe
              src={demoUrl}
              style={{ width: "100%", height: "100%", border: "none", overflow: "auto" }}
              title={`Podgląd: ${product?.name}`}
              sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
            />
          ) : (
            <div className="flux-no-demo">
              BRAK DEMO_URL W METADATA STRIPE
            </div>
          )}
        </div>

        <div className="flux-preview-side">
          <div>
            <div className="flux-top-panel">
              <div onClick={() => router.push("/sklep")} className="flux-back-btn">
                ← WRÓĆ DO SKLEPU
              </div>

              <div className="flux-cart-icon-btn">
                <span>KOSZYK ({totalItems})</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
              </div>
            </div>

            <span className="flux-category">
              {product?.metadata?.kategoria || "E-COMMERCE"}
            </span>

            <h1 className="flux-product-title">{product?.name}</h1>

            <div className="flux-product-price">
              {cenaCzysta / 100} {(product?.currency || "PLN").toUpperCase()}
            </div>

            <p className="flux-product-desc">{cleanDesc}</p>

            <form onSubmit={handleQuestionSubmit} className="flux-question-box">
              <div className="flux-question-title">MASZ PYTANIA O TEN SZABLON?</div>

              <div className="flux-question-desc">
                Napisz, co chcesz zmienić lub dopasować. Odpowiemy z konkretną wyceną i możliwościami edycji.
              </div>

              <input
                className="flux-question-input"
                type="email"
                placeholder="TWÓJ EMAIL"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
              />

              <textarea
                className="flux-question-textarea"
                placeholder="TREŚĆ WIADOMOŚCI"
                value={clientMessage}
                onChange={(e) => setClientMessage(e.target.value)}
              />

              <button type="submit" className="btn-question-flux" disabled={questionLoading}>
                {questionLoading ? "WYSYŁANIE..." : "WYŚLIJ PYTANIE +"}
              </button>

              {questionStatus && <div className="flux-question-status">{questionStatus}</div>}
            </form>
          </div>

          <button
            onClick={() => {
              addToCart({
                id: priceId,
                name: product?.name,
                price: cenaCzysta / 100,
                description: cleanDesc,
              } as any);

              setIsCartOpen(true);
            }}
            className="btn-buy-panel-flux"
          >
            DODAJ DO KOSZYKA +
          </button>
        </div>
      </div>
    </div>
  );
}