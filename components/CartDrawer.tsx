"use client";

import React, { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart } = useCart();

  const [fluxCareProduct, setFluxCareProduct] = useState<any>(null);

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const [rodoCheck, setRodoCheck] = useState(false);
  const [activeCartModal, setActiveCartModal] = useState<null | "regulamin" | "polityka">(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function fetchFluxCare() {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();

        const productsList = data.products || data;
        if (!Array.isArray(productsList)) return;

        const fluxCare = productsList.find((p: any) => {
          const metadataCategory = p?.metadata?.kategoria;
          const productMetadataCategory = p?.product?.metadata?.kategoria;
          const category = metadataCategory || productMetadataCategory || "";

          return category.toLowerCase() === "dodatek-opieka";
        });

        if (fluxCare) {
          setFluxCareProduct(fluxCare);
        }
      } catch (err) {
        console.error("Błąd pobierania FLUXCARE:", err);
      }
    }

    if (isCartOpen) fetchFluxCare();
  }, [isCartOpen]);

  useEffect(() => {
    if (email || phone || firstName || lastName || rodoCheck) {
      setErrorMessage("");
    }
  }, [email, phone, firstName, lastName, rodoCheck]);

  if (!isCartOpen) return null;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const fluxCarePrice = fluxCareProduct?.unit_amount
    ? fluxCareProduct.unit_amount / 100
    : null;

  const handleCheckout = async () => {
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !phone.trim()) {
      setErrorMessage("Proszę uzupełnić wszystkie dane kontaktowe przed przejściem do płatności.");
      return;
    }

    if (!rodoCheck) {
      setErrorMessage("BŁĄD: MUSISZ AKCEPTOWAĆ REGULAMIN I POLITYKĘ PRYWATNOŚCI.");
      return;
    }

    if (!fluxCareProduct?.id) {
      setErrorMessage("BŁĄD: Brakuje produktu FLUXCARE w Stripe. Dodaj produkt z metadanymi: kategoria = dodatek-opieka.");
      return;
    }

    try {
      setErrorMessage("");

      const res = await fetch("/api/koszyk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart,
          fluxCarePriceId: fluxCareProduct.id,
          customerData: {
            email,
            phone,
            name: `${firstName} ${lastName}`,
          },
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(`Błąd: ${data.error || "Nieznany błąd serwera"}`);
        return;
      }

      if (data.url) {
        window.location.href = data.url;
      } else {
        setErrorMessage("Błąd: Serwer płatności nie zwrócił adresu URL.");
      }
    } catch (err: any) {
      console.error("Błąd połączenia:", err);
      setErrorMessage(`Błąd sieciowy: Nie można połączyć z API (${err.message})`);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    border: "1px solid #000",
    backgroundColor: "#FFF",
    fontSize: "13px",
    fontFamily: "Inter, sans-serif",
    marginTop: "5px",
    boxSizing: "border-box" as const,
    outline: "none",
  };

  const labelStyle = {
    display: "block",
    fontSize: "11px",
    fontWeight: "800",
    letterSpacing: "0.5px",
    textTransform: "uppercase" as const,
    marginTop: "15px",
  };

  return (
    <div className="cart-drawer">
      <style>
        {`
          .cart-drawer {
            position: fixed;
            top: 0;
            right: 0;
            width: min(450px, 100vw);
            max-width: 100vw;
            height: 100dvh;
            background-color: rgba(253, 253, 251, 0.82);
            backdrop-filter: blur(30px);
            -webkit-backdrop-filter: blur(30px);
            border-left: 1px solid rgba(0, 0, 0, 0.1);
            box-shadow: -20px 0 40px rgba(0,0,0,0.05);
            z-index: 1000;
            display: flex;
            flex-direction: column;
            font-family: Inter, sans-serif;
            overflow: hidden;
          }

          .cart-header {
            padding: 40px 40px 20px 40px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 16px;
            flex-shrink: 0;
          }

          .cart-content {
            flex: 1;
            overflow-y: auto;
            padding: 20px 40px;
          }

          .cart-footer {
            padding: 40px;
            border-top: 1px solid rgba(0, 0, 0, 0.08);
            flex-shrink: 0;
          }

          .cart-contact-grid {
            display: flex;
            gap: 15px;
          }

          .cart-contact-grid > div {
            flex: 1;
            min-width: 0;
          }

          .fluxcare-panel {
            margin-top: 22px;
            padding: 22px;
            border: 2px solid #000;
            background: #050505;
            color: #fff;
            position: relative;
            overflow: hidden;
          }

          .fluxcare-panel::before {
            content: "";
            position: absolute;
            top: -35px;
            right: -35px;
            width: 130px;
            height: 130px;
            background: #3A86FF;
            filter: blur(45px);
            opacity: 0.55;
          }

          .fluxcare-content {
            position: relative;
            z-index: 1;
          }

          .fluxcare-top {
            display: flex;
            justify-content: space-between;
            gap: 16px;
            align-items: flex-start;
          }

          .fluxcare-badge {
            border: 1px solid #3A86FF;
            color: #3A86FF;
            font-size: 10px;
            font-weight: 900;
            letter-spacing: 1px;
            padding: 6px 8px;
            text-transform: uppercase;
            white-space: nowrap;
          }

          .fluxcare-list {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px 12px;
            margin-top: 18px;
            font-size: 11px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.4px;
          }

          .checkbox-container-cart {
            display: flex;
            align-items: flex-start;
            gap: 12px;
            margin: 0 0 25px 0;
            cursor: pointer;
            user-select: none;
          }

          .checkbox-flux-cart {
            appearance: none;
            width: 18px;
            height: 18px;
            border: 1px solid #000;
            background-color: transparent;
            cursor: pointer;
            position: relative;
            margin-top: 2px;
            flex-shrink: 0;
          }

          .checkbox-flux-cart:checked {
            background-color: #3A86FF;
            border-color: #3A86FF;
          }

          .checkbox-flux-cart:checked::after {
            content: '✓';
            position: absolute;
            color: #FFF;
            font-size: 12px;
            font-weight: 900;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
          }

          .cart-legal-link {
            background: none;
            border: none;
            padding: 0;
            font: inherit;
            color: #3A86FF;
            text-decoration: underline;
            font-weight: 700;
            cursor: pointer;
            display: inline;
          }

          .cart-modal-overlay {
            position: fixed;
            inset: 0;
            background-color: rgba(0,0,0,0.85);
            backdrop-filter: blur(10px);
            z-index: 2000;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 28px;
            overflow-y: auto;
          }

          .cart-modal-box {
            background-color: #FDFDFB;
            color: #1A1A1A;
            max-width: 800px;
            width: min(800px, 100%);
            max-height: calc(100dvh - 56px);
            overflow-y: auto;
            overscroll-behavior: contain;
            -webkit-overflow-scrolling: touch;
            padding: 60px;
            padding-bottom: 70px;
            box-sizing: border-box;
            position: relative;
            border: 1px solid #3A86FF;
          }

          .cart-modal-box h2 {
            overflow-wrap: anywhere;
            word-break: normal;
            line-height: 1.12;
          }

          .cart-modal-box p,
          .cart-modal-box li {
            font-size: 14px;
            line-height: 1.7;
            color: #333;
          }

          @media (max-width: 640px) {
            .cart-drawer {
              width: 100vw;
              border-left: none;
            }

            .cart-header {
              padding: 22px 18px 12px 18px;
            }

            .cart-content {
              padding: 14px 18px;
            }

            .cart-footer {
              padding: 18px;
            }

            .cart-contact-grid {
              flex-direction: column;
              gap: 0;
            }

            .fluxcare-list {
              grid-template-columns: 1fr;
            }

            .cart-modal-overlay {
              padding: 12px;
              align-items: flex-start;
              overflow-y: auto;
            }

            .cart-modal-box {
              width: 100%;
              padding: 48px 20px 40px 20px;
              max-height: calc(100dvh - 24px);
              overflow-y: auto;
            }
          }
        `}
      </style>

      <div className="cart-header">
        <h2 style={{ fontSize: "20px", fontWeight: "900", letterSpacing: "-1px", margin: 0 }}>
          KOSZYK ({cart.reduce((sum, item) => sum + item.quantity, 0)})
        </h2>

        <button
          onClick={() => setIsCartOpen(false)}
          style={{
            backgroundColor: "transparent",
            border: "none",
            fontSize: "24px",
            fontWeight: "300",
            cursor: "pointer",
            padding: "5px",
            lineHeight: 1,
            color: "#1A1A1A",
          }}
        >
          ✕
        </button>
      </div>

      <div className="cart-content">
        {cart.length === 0 ? (
          <p style={{ fontSize: "12px", color: "#888", letterSpacing: "1px", textTransform: "uppercase" }}>
            Koszyk jest pusty.
          </p>
        ) : (
          cart.map((item) => (
            <div
              key={item.id}
              style={{
                borderBottom: "1px solid rgba(0, 0, 0, 0.08)",
                padding: "20px 0",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "16px",
              }}
            >
              <div style={{ minWidth: 0 }}>
                <h4
                  style={{
                    margin: "0 0 5px 0",
                    fontSize: "14px",
                    fontWeight: "800",
                    textTransform: "uppercase",
                    wordBreak: "break-word",
                  }}
                >
                  {item.name}
                </h4>
                <p style={{ margin: 0, fontSize: "12px", color: "#666" }}>
                  {item.price} PLN × {item.quantity}
                </p>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                style={{
                  backgroundColor: "transparent",
                  border: "none",
                  color: "#FF3B30",
                  fontWeight: "700",
                  fontSize: "11px",
                  cursor: "pointer",
                  textTransform: "uppercase",
                  flexShrink: 0,
                }}
              >
                Usuń
              </button>
            </div>
          ))
        )}

        {cart.length > 0 && (
          <>
            <div className="fluxcare-panel">
              <div className="fluxcare-content">
                <div className="fluxcare-top">
                  <div>
                    <h3 style={{ margin: 0, fontSize: "18px", fontWeight: 950, letterSpacing: "-0.5px" }}>
                      FLUXCARE™
                    </h3>

                    <p
                      style={{
                        margin: "7px 0 0 0",
                        fontSize: "11px",
                        color: "#BDBDBD",
                        lineHeight: "1.5",
                        textTransform: "uppercase",
                        letterSpacing: "0.6px",
                      }}
                    >
                      Obowiązkowa opieka techniczna utrzymująca stronę online po zakupie.
                    </p>
                  </div>

                  <div className="fluxcare-badge">Wymagane</div>
                </div>

                <div className="fluxcare-list">
                  <span>✓ Hosting</span>
                  <span>✓ SSL</span>
                  <span>✓ Backupy</span>
                  <span>✓ Aktualizacje</span>
                  <span>✓ Monitoring</span>
                  <span>✓ Support mailowy</span>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                    gap: "16px",
                    marginTop: "20px",
                    paddingTop: "16px",
                    borderTop: "1px solid rgba(255,255,255,0.16)",
                  }}
                >
                  <span
                    style={{
                      fontSize: "10px",
                      color: "#BDBDBD",
                      fontWeight: 800,
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                    }}
                  >
                    Opłata miesięczna
                  </span>

                  <strong style={{ fontSize: "20px", color: "#3A86FF", letterSpacing: "-0.5px" }}>
                    {fluxCarePrice ? `${fluxCarePrice} PLN / MC` : "Produkt Stripe"}
                  </strong>
                </div>
              </div>
            </div>

            <div style={{ marginTop: "30px", padding: "25px 0", borderTop: "1px solid rgba(0, 0, 0, 0.08)" }}>
              <h3
                style={{
                  fontSize: "14px",
                  fontWeight: "900",
                  letterSpacing: "0.5px",
                  margin: "0 0 10px 0",
                  textTransform: "uppercase",
                }}
              >
                Dane kontaktowe do realizacji projektu
              </h3>

              <div className="cart-contact-grid">
                <div>
                  <label style={labelStyle}>Imię</label>
                  <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} style={inputStyle} placeholder="Jan" />
                </div>

                <div>
                  <label style={labelStyle}>Nazwisko</label>
                  <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} style={inputStyle} placeholder="Kowalski" />
                </div>
              </div>

              <label style={labelStyle}>Adres E-mail</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} placeholder="jan@kowalski.pl" />

              <label style={labelStyle}>Numer telefonu</label>
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} style={inputStyle} placeholder="+48 123 456 789" />
            </div>
          </>
        )}
      </div>

      {cart.length > 0 && (
        <div className="cart-footer">
          <div style={{ display: "grid", gap: "8px", marginBottom: "22px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "16px" }}>
              <span style={{ fontWeight: "700", fontSize: "12px", letterSpacing: "1px" }}>STRONA:</span>
              <span style={{ fontWeight: "900", fontSize: "16px", textAlign: "right" }}>{total} PLN</span>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", gap: "16px" }}>
              <span style={{ fontWeight: "700", fontSize: "12px", letterSpacing: "1px" }}>FLUXCARE:</span>
              <span style={{ fontWeight: "900", fontSize: "16px", color: "#3A86FF", textAlign: "right" }}>
                {fluxCarePrice ? `${fluxCarePrice} PLN / MC` : "Stripe"}
              </span>
            </div>
          </div>

          <label className="checkbox-container-cart">
            <input type="checkbox" className="checkbox-flux-cart" checked={rodoCheck} onChange={(e) => setRodoCheck(e.target.checked)} />

            <span style={{ textTransform: "none", fontSize: "11px", color: "#444", lineHeight: "1.5", letterSpacing: "0.2px" }}>
              Akceptuję{" "}
              <button type="button" onClick={() => setActiveCartModal("regulamin")} className="cart-legal-link">
                Regulamin sklepu
              </button>{" "}
              oraz wyrażam zgodę na przetwarzanie danych osobowych zgodnie z{" "}
              <button type="button" onClick={() => setActiveCartModal("polityka")} className="cart-legal-link">
                Polityką Prywatności
              </button>
              .
            </span>
          </label>

          {errorMessage && (
            <div
              style={{
                backgroundColor: "rgba(255, 59, 48, 0.1)",
                borderLeft: "3px solid #FF3B30",
                color: "#FF3B30",
                padding: "12px 15px",
                fontSize: "11px",
                fontWeight: "700",
                letterSpacing: "0.5px",
                textTransform: "uppercase",
                marginBottom: "20px",
                lineHeight: "1.4",
              }}
            >
              {errorMessage}
            </div>
          )}

          <button
            onClick={handleCheckout}
            disabled={!rodoCheck}
            style={{
              width: "100%",
              backgroundColor: rodoCheck ? "#000" : "#CCC",
              color: "#FFF",
              border: "none",
              padding: "20px",
              fontWeight: "800",
              fontSize: "11px",
              letterSpacing: "2px",
              cursor: rodoCheck ? "pointer" : "not-allowed",
              textTransform: "uppercase",
              transition: "background-color 0.2s ease",
            }}
            onMouseEnter={(e) => {
              if (rodoCheck) e.currentTarget.style.backgroundColor = "#3A86FF";
            }}
            onMouseLeave={(e) => {
              if (rodoCheck) e.currentTarget.style.backgroundColor = "#000";
            }}
          >
            PRZEJDŹ DO PŁATNOŚCI →
          </button>
        </div>
      )}

      {activeCartModal && (
        <div className="cart-modal-overlay">
          <div className="cart-modal-box">
            <button
              onClick={() => setActiveCartModal(null)}
              style={{
                position: "absolute",
                top: "18px",
                right: "22px",
                background: "none",
                border: "none",
                fontSize: "24px",
                cursor: "pointer",
                color: "#1A1A1A",
                fontWeight: "900",
              }}
            >
              ✕
            </button>

            {activeCartModal === "regulamin" && (
              <div style={{ textTransform: "none" }}>
                <h2 style={{ fontSize: "24px", fontWeight: "900", letterSpacing: "-1px", marginBottom: "30px", textTransform: "uppercase" }}>
                  REGULAMIN SKLEPU INTERNETOWEGO I ŚWIADCZENIA USŁUG
                </h2>

                <h3 style={{ fontSize: "18px", fontWeight: "800", marginBottom: "20px" }}>REGULAMIN SKLEPU FLUXBASE</h3>

                <h4>§ 1. POSTANOWIENIA OGÓLNE</h4>
                <p>
                  Sklep internetowy działający pod adresem internetowym fluxbase
                  prowadzony jest przez Julian Rutkowski, adres e-mail:
                  office@fluxbase.pl. Sprzedaż prowadzona jest w ramach
                  działalności nierejestrowanej.
                </p>
                <p>
                  Niniejszy Regulamin określa zasady korzystania ze Sklepu,
                  składania zamówień na produkty cyfrowe oraz świadczenia usług
                  dedykowanych.
                </p>
                <p>
                  Wszystkie produkty oferowane w Sklepie mają charakter cyfrowy
                  i nie są dostarczane na nośniku materialnym.
                </p>

                <h4>§ 2. LICENCJA I ZASADY KORZYSTANIA Z PRODUKTÓW CYFROWYCH</h4>
                <p>
                  Z chwilą zakupu produktu cyfrowego Sprzedawca udziela
                  Klientowi niewyłącznej, niezbywalnej i bezterminowej licencji
                  na korzystanie z produktu na potrzeby własne lub jednego
                  projektu komercyjnego, chyba że opis produktu stanowi inaczej.
                </p>
                <p>
                  Klientowi zabrania się odsprzedaży, sublicencjonowania,
                  rozpowszechniania lub publicznego udostępniania kodu
                  źródłowego zakupionych produktów bez pisemnej zgody FluxBase.
                </p>

                <h4>§ 3. SKŁADANIE ZAMÓWIEŃ I PŁATNOŚCI</h4>
                <p>
                  Klient składa zamówienie poprzez dodanie produktu do koszyka,
                  wypełnienie formularza zamówienia oraz akceptację Regulaminu.
                </p>
                <p>
                  Dostępne metody płatności to płatności elektroniczne
                  obsługiwane przez wybranego operatora płatności.
                </p>
                <p>
                  Produkt cyfrowy dostarczany jest w formie linku do pobrania,
                  dostępu do plików lub dostępu do repozytorium na wskazany
                  adres e-mail.
                </p>

                <h4>§ 4. PRAWO DO ODSTĄPIENIA OD UMOWY</h4>
                <p>
                  W przypadku treści cyfrowych niedostarczanych na nośniku
                  materialnym prawo do odstąpienia od umowy może nie
                  przysługiwać po rozpoczęciu spełniania świadczenia za wyraźną
                  zgodą konsumenta.
                </p>

                <h4>§ 5. REKLAMACJE</h4>
                <p>
                  W przypadku wad technicznych zakupionego produktu Klient może
                  złożyć reklamację drogą elektroniczną na adres:
                  office@fluxbase.pl.
                </p>
              </div>
            )}

            {activeCartModal === "polityka" && (
              <div style={{ textTransform: "none" }}>
                <h2 style={{ fontSize: "24px", fontWeight: "900", letterSpacing: "-1px", marginBottom: "30px", textTransform: "uppercase" }}>
                  POLITYKA PRYWATNOŚCI I PLIKÓW COOKIES
                </h2>

                <h3>POLITYKA PRYWATNOŚCI FLUXBASE</h3>
                <h4>§ 1. ADMINISTRATOR DANYCH OSOBOWYCH</h4>
                <p>
                  Administratorem danych osobowych zbieranych za pośrednictwem
                  strony internetowej i sklepu FluxBase jest Julian Rutkowski,
                  e-mail: office@fluxbase.pl.
                </p>

                <h4>§ 2. CELE PRZETWARZANIA DANYCH</h4>
                <p>Dane osobowe użytkowników przetwarzane są w następujących celach:</p>
                <ul>
                  <li>realizacja zamówień i umów,</li>
                  <li>obsługa zapytań przez formularz, e-mail lub telefon,</li>
                  <li>analityka i marketing na podstawie dobrowolnej zgody użytkownika.</li>
                </ul>

                <h4>§ 3. OKRES PRZECHOWYWANIA DANYCH</h4>
                <p>
                  Dane związane z realizacją zamówień przechowywane są przez
                  okres wymagany przepisami prawa. Dane kontaktowe przetwarzane
                  są przez czas trwania korespondencji lub do momentu zgłoszenia
                  sprzeciwu.
                </p>

                <h4>§ 4. PRAWA UŻYTKOWNIKA</h4>
                <p>
                  Użytkownik ma prawo dostępu do danych, sprostowania,
                  usunięcia, ograniczenia przetwarzania, przenoszenia danych
                  oraz wniesienia skargi do właściwego organu nadzorczego.
                </p>

                <h4>§ 5. PLIKI COOKIES</h4>
                <p>
                  Witryna FluxBase wykorzystuje pliki cookies w celu prawidłowego
                  działania strony, zapamiętywania koszyka oraz w celach
                  analitycznych. Użytkownik może zmienić ustawienia cookies w
                  swojej przeglądarce.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
