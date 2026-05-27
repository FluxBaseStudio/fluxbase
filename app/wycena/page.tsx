"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function WycenaProjektu() {
  const [formData, setFormData] = useState({
    imieNazwisko: "",
    telefon: "",
    email: "",
    przedmiotWyceny: [] as string[],
    glowneCele: "",
    modernizacja: "",
    budzet: "",
    sekcjeSerwisu: "",
    wielojezycznosc: "",
    dynamiczneFunkcje: "",
    platnosciDostawy: "",
    integracjeZewnetrzne: "",
    materialyGraficzne: "",
    preferencjeWygladu: "",
    szablonCzyIndywidualny: "",
    gotoweTresci: "",
    optymalizacjaSeo: "",
    sekcjaAktualnosci: "",
    cmsZarzadzanie: "",
    szkolenieObsluga: "",
    terminRealizacji: "",
    kluczoweDaty: "",
  });

  const [status, setStatus] = useState({ loading: false, success: false, error: "" });

  const handleCheckboxChange = (value: string) => {
    setFormData((prev) => {
      const exists = prev.przedmiotWyceny.includes(value);

      return {
        ...prev,
        przedmiotWyceny: exists
          ? prev.przedmiotWyceny.filter((item) => item !== value)
          : [...prev.przedmiotWyceny, value],
      };
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setStatus({ loading: true, success: false, error: "" });

    try {
      const res = await fetch("/api/wycena", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Błąd podczas wysyłania formularza.");

      setStatus({ loading: false, success: true, error: "" });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: any) {
      setStatus({
        loading: false,
        success: false,
        error: err.message || "Coś poszło nie tak.",
      });
    }
  };

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            nav, header, [class*="Navbar"], [class*="Header"], [class*="navbar"], [class*="nav"] { 
              display: none !important; 
            }
          `,
        }}
      />

      <style>{`
        @keyframes glitched {
          0% { transform: skewX(1deg); }
          2% { transform: skewX(-2deg); }
          4% { transform: skewX(0.5deg); }
          6% { transform: skewX(1deg); }
          100% { transform: skewX(0); }
        }

        @keyframes glowPulse {
          0% { box-shadow: 0 0 15px rgba(0, 81, 255, 0.2); }
          50% { box-shadow: 0 0 35px rgba(0, 81, 255, 0.5); }
          100% { box-shadow: 0 0 15px rgba(0, 81, 255, 0.2); }
        }

        @keyframes headerPulse {
          0% { text-shadow: 0 0 5px rgba(0,81,255,0.3); }
          50% { text-shadow: 0 0 25px rgba(0,81,255,0.6), 0 0 10px rgba(0,81,255,0.4); }
          100% { text-shadow: 0 0 5px rgba(0,81,255,0.3); }
        }

        .wycena-page {
          width: 100%;
          max-width: 100%;
          background-color: #F0F0F2;
          min-height: 100dvh;
          font-family: Inter, sans-serif;
          color: #101010;
          box-sizing: border-box;
          position: relative;
          display: flex;
          flex-direction: column;
          overflow-x: hidden;
        }

        .wycena-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: 0;
          opacity: 0.15;
          filter: grayscale(1) brightness(1.1);
          pointer-events: none;
        }

        .wycena-container {
          position: relative;
          z-index: 1;
          width: min(900px, 100%);
          max-width: 100%;
          margin: 0 auto;
          padding: 100px 20px 60px;
          flex-grow: 1;
          box-sizing: border-box;
        }

        .wycena-back {
          color: #0051FF;
          text-decoration: none;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 2px;
          display: inline-block;
          margin-bottom: 40px;
        }

        .wycena-hero {
          margin-bottom: 60px;
          border-bottom: 1px solid #D5D5D5;
          padding-bottom: 40px;
        }

        .wycena-eyebrow {
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 4px;
          text-transform: uppercase;
          margin-bottom: 20px;
          color: #0051FF;
        }

        .wycena-title {
          width: 100%;
          max-width: 100%;
          animation: headerPulse 3s infinite ease-in-out;
          font-size: clamp(40px, 8vw, 64px);
          font-weight: 900;
          letter-spacing: -0.045em;
          text-transform: uppercase;
          margin: 0;
          line-height: 1.05;
          color: #000;
          word-break: break-word;
          overflow-wrap: anywhere;
          hyphens: auto;
        }

        .wycena-desc {
          margin: 25px 0 0;
          font-size: 16px;
          font-weight: 400;
          color: #333;
          max-width: 700px;
          line-height: 1.7;
        }

        .form-card-flux {
          width: 100%;
          max-width: 100%;
          overflow: hidden;
          border: 1px solid #D5D5D5;
          background-color: rgba(255, 255, 255, 0.95);
          box-shadow: 10px 10px 0 rgba(0, 0, 0, 0.05);
          padding: 50px;
          box-sizing: border-box;
          position: relative;
          margin-bottom: 60px;
        }

        .input-label {
          max-width: 100%;
          font-weight: 900;
          font-size: 12px;
          letter-spacing: 0.8px;
          color: #000;
          line-height: 1.45;
          display: block;
          word-break: break-word;
          overflow-wrap: anywhere;
        }

        .input-flux {
          width: 100%;
          background-color: #FFF;
          border: 1px solid #D5D5D5;
          padding: 15px;
          font-family: Inter, sans-serif;
          font-size: 14px;
          color: #101010;
          margin-top: 10px;
          margin-bottom: 30px;
          outline: none;
          box-sizing: border-box;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .input-flux:focus {
          border-color: #0051FF;
          box-shadow: 0 0 10px rgba(0, 81, 255, 0.1);
        }

        .textarea-flux {
          resize: vertical;
          min-height: 120px;
        }

        .radio-group,
        .checkbox-group {
          display: flex;
          flex-direction: column;
          gap: 15px;
          margin-top: 15px;
          margin-bottom: 40px;
        }

        .label-box {
          display: flex;
          align-items: center;
          gap: 15px;
          cursor: pointer;
          font-weight: 900;
          font-size: 13px;
          letter-spacing: 0.7px;
          color: #333;
          line-height: 1.35;
          max-width: 100%;
          word-break: break-word;
          overflow-wrap: anywhere;
        }

        .label-box input {
          cursor: pointer;
          width: 20px;
          height: 20px;
          min-width: 20px;
          accent-color: #0051FF;
        }

        .btn-system-cta {
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          background-color: #000;
          color: #FFF;
          border: none;
          padding: 20px 45px;
          font-weight: 900;
          font-size: 13px;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          cursor: pointer;
        }

        .btn-system-cta:hover:not(:disabled) {
          background-color: #0051FF;
          color: #FFF;
          transform: scale(1.05) translateY(-3px);
          animation: glitched 0.4s ease-in-out infinite alternate, glowPulse 1.5s infinite ease-in-out;
        }

        .btn-system-cta:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .section-title {
          max-width: 100%;
          font-size: 13px;
          font-family: monospace;
          font-weight: 900;
          letter-spacing: 2px;
          color: #0051FF;
          border-bottom: 1px solid #D5D5D5;
          padding-bottom: 12px;
          margin-bottom: 35px;
          margin-top: 60px;
          line-height: 1.5;
          word-break: break-word;
          overflow-wrap: anywhere;
        }

        .success-box {
          border: 1px solid #D5D5D5;
          padding: 40px;
          background-color: rgba(255, 255, 255, 0.5);
          text-align: center;
        }

        .error-box {
          border: 1px solid #FF0055;
          padding: 20px;
          background-color: rgba(255, 0, 85, 0.05);
          color: #FF0055;
          font-weight: 900;
          margin-bottom: 30px;
          font-size: 13px;
          letter-spacing: 1px;
          line-height: 1.5;
        }

        .wycena-footer {
          padding: 60px 20px;
          text-align: center;
          position: relative;
          z-index: 1;
        }

        .wycena-footer-text {
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 6px;
          color: #888;
        }


        html,
        body {
          width: 100%;
          max-width: 100%;
          overflow-x: hidden;
        }

        .wycena-title,
        .wycena-eyebrow,
        .wycena-desc,
        .section-title,
        .input-label,
        .label-box,
        .success-box,
        .error-box,
        .wycena-footer-text,
        .btn-system-cta {
          max-width: 100%;
        }

        input,
        textarea,
        select,
        button {
          max-width: 100%;
        }

        @media (max-width: 768px) {
          .wycena-container {
            padding: 70px 18px 40px;
          }

          .wycena-back {
            font-size: 10px;
            letter-spacing: 1.5px;
            margin-bottom: 34px;
          }

          .wycena-hero {
            margin-bottom: 38px;
            padding-bottom: 32px;
          }

          .wycena-eyebrow {
            font-size: 10px;
            letter-spacing: 1.5px;
            line-height: 1.5;
            overflow-wrap: anywhere;
          }

          .wycena-title {
            font-size: clamp(36px, 12vw, 52px);
            line-height: 1.08;
            letter-spacing: -0.04em;
          }

          .wycena-desc {
            font-size: 14px;
            line-height: 1.65;
          }

          .form-card-flux {
            padding: 28px 22px;
            margin-bottom: 40px;
            box-shadow: 6px 6px 0 rgba(0, 0, 0, 0.05);
            overflow: hidden;
          }

          .section-title {
            font-size: 11px;
            letter-spacing: 1.2px;
            margin-top: 48px;
            margin-bottom: 28px;
          }

          .input-label {
            font-size: 11px;
          }

          .input-flux {
            padding: 14px;
            font-size: 13px;
            margin-bottom: 26px;
          }

          .label-box {
            align-items: flex-start;
            font-size: 12px;
            letter-spacing: 0.5px;
          }

          .radio-group,
          .checkbox-group {
            gap: 13px;
            margin-bottom: 34px;
          }

          .btn-system-cta {
            width: 100%;
            padding: 18px 14px;
            font-size: 11px;
            letter-spacing: 1.2px;
            white-space: normal;
            line-height: 1.35;
          }

          .success-box {
            padding: 28px 20px;
          }

          .wycena-footer {
            padding: 45px 18px;
          }

          .wycena-footer-text {
            font-size: 10px;
            letter-spacing: 3px;
            line-height: 1.6;
          }
        }

        @media (max-width: 420px) {
          .wycena-title {
            font-size: clamp(32px, 11vw, 40px);
          }

          .form-card-flux {
            padding: 24px 18px;
          }

          .section-title {
            letter-spacing: 1.5px;
          }
        }
      `}</style>

      <div className="wycena-page">
        <img
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop"
          className="wycena-bg"
          alt=""
        />

        <div className="wycena-container">
          <Link href="/" className="wycena-back">
            ← POWRÓT DO STRONY GŁÓWNEJ
          </Link>

          <div className="wycena-hero">
            <div className="wycena-eyebrow">PROJECT SPECIFICATION BRIEF</div>

            <h1 className="wycena-title">
              WYCENA <span style={{ color: "#0051FF" }}>PROJEKTU</span>
            </h1>

            <p className="wycena-desc">
              <strong>Pamiętaj!</strong> Im lepiej i dokładniej opiszesz swój projekt oraz wizję,
              tym lepiej zrozumiemy Twój biznes i potrzeby.
            </p>
          </div>

          <div className="form-card-flux">
            {status.success ? (
              <div className="success-box">
                <h3
                  style={{
                    fontWeight: "900",
                    fontSize: "20px",
                    color: "#000",
                    margin: "0 0 15px",
                    letterSpacing: "1px",
                    lineHeight: 1.25,
                  }}
                >
                  DZIĘKUJEMY! ANKIETA ZOSTAŁA WYSŁANA.
                </h3>

                <p style={{ fontSize: "14px", color: "#444", margin: 0 }}>
                  Analizujemy dane. Skontaktujemy się z Tobą wkrótce.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {status.error && <div className="error-box">ERROR: {status.error}</div>}

                <div className="section-title" style={{ marginTop: 0 }}>
                  01 / DANE KONTAKTOWE
                </div>

                <label className="input-label">IMIĘ I NAZWISKO</label>
                <input
                  type="text"
                  name="imieNazwisko"
                  required
                  value={formData.imieNazwisko}
                  onChange={handleChange}
                  className="input-flux"
                />

                <label className="input-label">TELEFON</label>
                <input
                  type="tel"
                  name="telefon"
                  required
                  value={formData.telefon}
                  onChange={handleChange}
                  className="input-flux"
                />

                <label className="input-label">ADRES EMAIL</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="input-flux"
                />

                <div className="section-title">02 / ZAKRES I PRZEDMIOT WYCENY</div>

                <label className="input-label">PRZEDMIOT WYCENY</label>
                <div className="checkbox-group">
                  {["Strona internetowa", "Sklep Internetowy", "Projekt logo", "Projekt graficzny", "Aplikacja webowa"].map(
                    (item) => (
                      <label key={item} className="label-box">
                        <input
                          type="checkbox"
                          checked={formData.przedmiotWyceny.includes(item)}
                          onChange={() => handleCheckboxChange(item)}
                        />
                        {item.toUpperCase()}
                      </label>
                    )
                  )}
                </div>

                <label className="input-label">
                  JAKIE SĄ GŁÓWNE CELE STRONY/SKLEPU INTERNETOWEGO?
                </label>
                <textarea
                  name="glowneCele"
                  value={formData.glowneCele}
                  onChange={handleChange}
                  className="input-flux textarea-flux"
                />

                <label className="input-label">
                  CZY POSIADASZ JUŻ ISTNIEJĄCĄ STRONĘ/SKLEP, KTÓRY WYMAGA MODERNIZACJI?
                </label>
                <div className="radio-group">
                  {["Tak", "Nie"].map((opt) => (
                    <label key={opt} className="label-box">
                      <input
                        type="radio"
                        name="modernizacja"
                        value={opt}
                        checked={formData.modernizacja === opt}
                        onChange={handleChange}
                      />
                      {opt.toUpperCase()}
                    </label>
                  ))}
                </div>

                <label className="input-label">JAKI JEST PRZEWIDYWANY BUDŻET PROJEKTU?</label>
                <input
                  type="text"
                  name="budzet"
                  value={formData.budzet}
                  onChange={handleChange}
                  className="input-flux"
                />

                <label className="input-label">
                  JAKIE SEKCJE LUB STRONY MAJĄ SIĘ ZNALEŹĆ W SERWISIE?
                </label>
                <textarea
                  name="sekcjeSerwisu"
                  value={formData.sekcjeSerwisu}
                  onChange={handleChange}
                  className="input-flux textarea-flux"
                />

                <div className="section-title">03 / SPECYFIKACJA FUNKCJONALNA</div>

                <label className="input-label">CZY STRONA/SKLEP MA BYĆ WIELOJĘZYCZNA?</label>
                <div className="radio-group">
                  {["Tak", "Nie"].map((opt) => (
                    <label key={opt} className="label-box">
                      <input
                        type="radio"
                        name="wielojezycznosc"
                        value={opt}
                        checked={formData.wielojezycznosc === opt}
                        onChange={handleChange}
                      />
                      {opt.toUpperCase()}
                    </label>
                  ))}
                </div>

                <label className="input-label">
                  CZY WYMAGANE SĄ DYNAMICZNE FUNKCJE, TAKIE JAK BLOG, FORMULARZE, CZY GALERIE?
                </label>
                <div className="radio-group">
                  {["Tak", "Nie"].map((opt) => (
                    <label key={opt} className="label-box">
                      <input
                        type="radio"
                        name="dynamiczneFunkcje"
                        value={opt}
                        checked={formData.dynamiczneFunkcje === opt}
                        onChange={handleChange}
                      />
                      {opt.toUpperCase()}
                    </label>
                  ))}
                </div>

                <label className="input-label">
                  JAKIE METODY PŁATNOŚCI I DOSTAWY POWINIEN OBSŁUGIWAĆ SKLEP INTERNETOWY?
                </label>
                <input
                  type="text"
                  name="platnosciDostawy"
                  value={formData.platnosciDostawy}
                  onChange={handleChange}
                  className="input-flux"
                />

                <label className="input-label">
                  CZY POTRZEBUJESZ INTEGRACJI Z ZEWNĘTRZNYMI SYSTEMAMI?
                </label>
                <div className="radio-group">
                  {["Tak", "Nie"].map((opt) => (
                    <label key={opt} className="label-box">
                      <input
                        type="radio"
                        name="integracjeZewnetrzne"
                        value={opt}
                        checked={formData.integracjeZewnetrzne === opt}
                        onChange={handleChange}
                      />
                      {opt.toUpperCase()}
                    </label>
                  ))}
                </div>

                <div className="section-title">04 / DESIGN I TREŚCI</div>

                <label className="input-label">CZY POSIADASZ WŁASNE MATERIAŁY GRAFICZNE?</label>
                <div className="radio-group">
                  {["Tak", "Nie"].map((opt) => (
                    <label key={opt} className="label-box">
                      <input
                        type="radio"
                        name="materialyGraficzne"
                        value={opt}
                        checked={formData.materialyGraficzne === opt}
                        onChange={handleChange}
                      />
                      {opt.toUpperCase()}
                    </label>
                  ))}
                </div>

                <label className="input-label">
                  JAKIE MASZ PREFERENCJE CO DO WYGLĄDU STRONY/SKLEPU?
                </label>
                <textarea
                  name="preferencjeWygladu"
                  value={formData.preferencjeWygladu}
                  onChange={handleChange}
                  className="input-flux textarea-flux"
                />

                <label className="input-label">
                  CZY POTRZEBNY JEST PROJEKT INDYWIDUALNY, CZY MOŻE BYĆ UŻYTY GOTOWY SZABLON?
                </label>
                <div className="radio-group">
                  {["Projekt oparty o szablon", "Projekt indywidualny"].map((opt) => (
                    <label key={opt} className="label-box">
                      <input
                        type="radio"
                        name="szablonCzyIndywidualny"
                        value={opt}
                        checked={formData.szablonCzyIndywidualny === opt}
                        onChange={handleChange}
                      />
                      {opt.toUpperCase()}
                    </label>
                  ))}
                </div>

                <label className="input-label">CZY POSIADASZ JUŻ GOTOWE TREŚCI?</label>
                <div className="radio-group">
                  {["Dostarczę gotowe treści", "Chcę zlecić stworzenie treści"].map((opt) => (
                    <label key={opt} className="label-box">
                      <input
                        type="radio"
                        name="gotoweTresci"
                        value={opt}
                        checked={formData.gotoweTresci === opt}
                        onChange={handleChange}
                      />
                      {opt.toUpperCase()}
                    </label>
                  ))}
                </div>

                <div className="section-title">05 / SEO, CMS I LOGISTYKA</div>

                <label className="input-label">CZY STRONA/SKLEP MA BYĆ ZOPTYMALIZOWANA POD KĄTEM SEO?</label>
                <div className="radio-group">
                  {["Tak", "Nie"].map((opt) => (
                    <label key={opt} className="label-box">
                      <input
                        type="radio"
                        name="optymalizacjaSeo"
                        value={opt}
                        checked={formData.optymalizacjaSeo === opt}
                        onChange={handleChange}
                      />
                      {opt.toUpperCase()}
                    </label>
                  ))}
                </div>

                <label className="input-label">
                  CZY CHCESZ UWZGLĘDNIĆ BLOG LUB SEKCJĘ Z AKTUALNOŚCIAMI?
                </label>
                <div className="radio-group">
                  {["Tak", "Nie"].map((opt) => (
                    <label key={opt} className="label-box">
                      <input
                        type="radio"
                        name="sekcjaAktualnosci"
                        value={opt}
                        checked={formData.sekcjaAktualnosci === opt}
                        onChange={handleChange}
                      />
                      {opt.toUpperCase()}
                    </label>
                  ))}
                </div>

                <label className="input-label">CZY CHCESZ SAMODZIELNIE ZARZĄDZAĆ TREŚCIAMI?</label>
                <div className="radio-group">
                  {["Tak", "Nie"].map((opt) => (
                    <label key={opt} className="label-box">
                      <input
                        type="radio"
                        name="cmsZarzadzanie"
                        value={opt}
                        checked={formData.cmsZarzadzanie === opt}
                        onChange={handleChange}
                      />
                      {opt.toUpperCase()}
                    </label>
                  ))}
                </div>

                <label className="input-label">CZY POTRZEBUJESZ SZKOLEŃ Z OBSŁUGI SYSTEMU?</label>
                <div className="radio-group">
                  {["Tak", "Nie"].map((opt) => (
                    <label key={opt} className="label-box">
                      <input
                        type="radio"
                        name="szkolenieObsluga"
                        value={opt}
                        checked={formData.szkolenieObsluga === opt}
                        onChange={handleChange}
                      />
                      {opt.toUpperCase()}
                    </label>
                  ))}
                </div>

                <label className="input-label">JAKI JEST OCZEKIWANY TERMIN REALIZACJI?</label>
                <input
                  type="text"
                  name="terminRealizacji"
                  value={formData.terminRealizacji}
                  onChange={handleChange}
                  className="input-flux"
                />

                <label className="input-label">CZY SĄ JAKIEŚ KLUCZOWE DATY?</label>
                <textarea
                  name="kluczoweDaty"
                  value={formData.kluczoweDaty}
                  onChange={handleChange}
                  className="input-flux textarea-flux"
                />

                <div style={{ marginTop: "50px", display: "flex", justifyContent: "center" }}>
                  <button type="submit" disabled={status.loading} className="btn-system-cta">
                    {status.loading ? "WYSYŁANIE..." : "WYŚLIJ ANKIETĘ →"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className="wycena-footer">
          <div className="wycena-footer-text">FLUXBASE STUDIO © 2026</div>
        </div>
      </div>
    </>
  );
}