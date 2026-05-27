import React from "react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default function JakDzialamyPage() {
  const krokiProcesu = [
    {
      num: "01",
      title: "Wybór i Zakup",
      desc: "Z poziomu sklepu wybierasz interesujące Cię moduły. Płatność realizujesz w bezpiecznym systemie Stripe za pomocą karty, Apple Pay lub Google Pay. Inicjalizacja zamówienia następuje natychmiast.",
    },
    {
      num: "02",
      title: "Potwierdzenie i Rejestracja",
      desc: "Po sfinalizowaniu płatności nasz system automatycznie wysyła powiadomienie e-mail do Ciebie oraz do naszych architektów. Twoje zamówienie trafia do kolejki wdrożeniowej o najwyższym priorytecie.",
    },
    {
      num: "03",
      title: "Analiza Wymagań",
      desc: "W ciągu kilku godzin od zakupu kontaktujemy się z Tobą technicznie. Definiujemy ostateczną specyfikację i zbieramy materiały wejściowe: logotypy, preferencje wizualne oraz dane dostępowe.",
    },
    {
      num: "04",
      title: "Dostosowanie Architektury",
      desc: "Przystępujemy do modyfikacji i adaptacji szablonów. Dostosowujemy warstwę wizualną bezpośrednio pod Twoją markę, dbając o czysty kod, optymalizację SEO oraz pełną responsywność.",
    },
    {
      num: "05",
      title: "Wdrożenie i Testy",
      desc: "Implementujemy gotowe rozwiązania w Twoim docelowym środowisku produkcyjnym. Przeprowadzamy testy integracyjne, aby upewnić się, że wszystko działa bezbłędnie.",
    },
    {
      num: "06",
      title: "Status: Gotowy do Działania",
      desc: "Uruchamiamy system i przekazujemy Ci pełną dokumentację. Jeśli aktywowałeś opcję stałego wsparcia, pozostajemy do Twojej dyspozycji.",
    },
  ];

  return (
    <>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            nav, header, [class*="Navbar"], [class*="Header"] { 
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

        .jak-page {
          width: 100%;
          max-width: 100%;
          background-color: #F0F0F2;
          min-height: 100vh;
          font-family: Inter, sans-serif;
          color: #101010;
          position: relative;
          overflow-x: hidden;
        }

        .jak-bg {
          position: fixed;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.15;
          filter: grayscale(1) brightness(1.1);
          pointer-events: none;
        }

        .jak-container {
          position: relative;
          width: min(1100px, 100%);
          max-width: 100%;
          margin: 0 auto;
          padding: 100px 20px 60px;
          box-sizing: border-box;
        }

        .jak-back {
          color: #0051FF;
          text-decoration: none;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 2px;
          display: inline-block;
          margin-bottom: 40px;
        }

        .jak-hero {
          margin-bottom: 80px;
          border-bottom: 1px solid #D5D5D5;
          padding-bottom: 40px;
        }

        .jak-eyebrow {
          font-size: 11px;
          font-weight: 900;
          letter-spacing: 4px;
          text-transform: uppercase;
          margin-bottom: 20px;
          color: #0051FF;
        }

        .jak-title {
          width: 100%;
          max-width: 100%;
          animation: headerPulse 3s infinite ease-in-out;
          font-size: clamp(42px, 9vw, 64px);
          font-weight: 900;
          letter-spacing: -0.045em;
          margin: 0;
          line-height: 1.05;
          color: #000;
          word-break: break-word;
          overflow-wrap: anywhere;
          hyphens: auto;
        }

        .jak-desc {
          margin: 25px 0 0;
          font-size: 18px;
          font-weight: 400;
          color: #333;
          max-width: 650px;
          line-height: 1.7;
        }

        .jak-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
          gap: 40px;
          margin-bottom: 80px;
        }

        .service-card-flux {
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          border: 1px solid #D5D5D5;
          background-color: rgba(255, 255, 255, 0.95);
          padding: 45px;
          box-sizing: border-box;
        }

        .service-card-flux:hover {
          transform: translateY(-12px);
          box-shadow: 0 30px 60px rgba(0, 81, 255, 0.15);
          border-color: #0051FF;
        }

        .step-num {
          font-size: 13px;
          font-weight: 900;
          color: #0051FF;
          margin-bottom: 20px;
        }

        .step-title {
          max-width: 100%;
          font-size: clamp(19px, 4.8vw, 22px);
          font-weight: 900;
          margin: 0 0 18px;
          color: #000;
          line-height: 1.15;
          word-break: break-word;
          overflow-wrap: anywhere;
        }

        .step-desc {
          font-size: 15px;
          line-height: 1.7;
          color: #444;
          margin: 0;
        }

        .jak-cta {
          background-color: #FFF;
          border: 2px solid #0051FF;
          padding: 70px 50px;
          text-align: center;
          box-shadow: 10px 10px 0 rgba(0, 0, 0, 0.05);
          box-sizing: border-box;
        }

        .jak-cta-title {
          max-width: 100%;
          font-size: clamp(26px, 7vw, 36px);
          font-weight: 900;
          margin: 0 0 20px;
          letter-spacing: -0.04em;
          line-height: 1.08;
          color: #000;
          word-break: break-word;
          overflow-wrap: anywhere;
        }

        .jak-cta-desc {
          font-size: 16px;
          color: #333;
          margin: 0 auto 40px;
          max-width: 550px;
          line-height: 1.7;
        }

        .btn-system-cta {
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          background-color: #000;
          color: #FFF;
          text-decoration: none;
          padding: 20px 45px;
          font-weight: 900;
          font-size: 13px;
          letter-spacing: 2.5px;
          display: inline-block;
        }

        .btn-system-cta:hover {
          background-color: #0051FF;
          color: #FFFFFF;
          transform: scale(1.05) translateY(-3px);
          animation: glitched 0.4s ease-in-out infinite alternate, glowPulse 1.5s infinite ease-in-out;
        }

        .jak-footer {
          padding: 60px 20px;
          text-align: center;
        }

        .jak-footer-text {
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

        .jak-title,
        .jak-eyebrow,
        .jak-desc,
        .step-title,
        .step-desc,
        .jak-cta-title,
        .jak-cta-desc,
        .jak-footer-text,
        .btn-system-cta {
          max-width: 100%;
        }

        @media (max-width: 768px) {
          .jak-container {
            padding: 70px 18px 45px;
          }

          .jak-back {
            font-size: 10px;
            letter-spacing: 1.5px;
            margin-bottom: 34px;
          }

          .jak-hero {
            margin-bottom: 50px;
            padding-bottom: 32px;
          }

          .jak-eyebrow {
            font-size: 10px;
            letter-spacing: 1.6px;
            line-height: 1.5;
            overflow-wrap: anywhere;
          }

          .jak-title {
            font-size: clamp(38px, 13vw, 52px);
            line-height: 1.08;
            letter-spacing: -0.04em;
          }

          .jak-desc {
            font-size: 15px;
            line-height: 1.65;
          }

          .jak-grid {
            grid-template-columns: 1fr;
            gap: 22px;
            margin-bottom: 50px;
          }

          .service-card-flux {
            padding: 28px;
            overflow: hidden;
          }

          .step-title {
            font-size: 20px;
          }

          .step-desc {
            font-size: 14px;
          }

          .jak-cta {
            padding: 42px 22px;
            box-shadow: 6px 6px 0 rgba(0, 0, 0, 0.05);
          }

          .jak-cta-title {
            font-size: 28px;
          }

          .jak-cta-desc {
            font-size: 14px;
          }

          .btn-system-cta {
            width: 100%;
            box-sizing: border-box;
            padding: 18px 14px;
            font-size: 11px;
            letter-spacing: 1.4px;
            white-space: normal;
            text-align: center;
            line-height: 1.35;
          }

          .jak-footer {
            padding: 45px 18px;
          }

          .jak-footer-text {
            font-size: 10px;
            letter-spacing: 3px;
            line-height: 1.6;
          }
        }

        @media (max-width: 420px) {
          .jak-title {
            font-size: clamp(34px, 12vw, 42px);
          }

          .service-card-flux {
            padding: 24px;
          }

          .jak-cta-title {
            font-size: 24px;
          }
        }
      `}</style>

      <div className="jak-page">
        <img
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2000&auto=format&fit=crop"
          className="jak-bg"
          alt=""
        />

        <div className="jak-container">
          <Link href="/" className="jak-back">
            ← POWRÓT DO STRONY GŁÓWNEJ
          </Link>

          <div className="jak-hero">
            <div className="jak-eyebrow">OPERATIONS & WORKFLOW PROTOCOL</div>

            <h1 className="jak-title">
              JAK <span style={{ color: "#0051FF" }}>DZIAŁAMY?</span>
            </h1>

            <p className="jak-desc">
              Przejrzysty proces od koszyka do wdrożenia gotowej architektury kodu.
              <br />
              Krok po kroku, system realizuje Twoje zamówienie.
            </p>
          </div>

          <div className="jak-grid">
            {krokiProcesu.map((krok, index) => (
              <div key={index} className="service-card-flux">
                <div className="step-num">STEP_{krok.num}</div>

                <h3 className="step-title">{krok.title}</h3>

                <p className="step-desc">{krok.desc}</p>
              </div>
            ))}
          </div>

          <div className="jak-cta">
            <h2 className="jak-cta-title">ZAUTOMATYZUJ SWOJE STRUKTURY</h2>

            <p className="jak-cta-desc">
              Wybierz moduły premium lub zainicjuj projekt bespoke. Zoptymalizuj procesy w swojej firmie.
            </p>

            <Link href="/sklep" className="btn-system-cta">
              PRZEJDŹ DO SKLEPU
            </Link>
          </div>
        </div>

        <div className="jak-footer">
          <div className="jak-footer-text">FLUXBASE STUDIO © 2026</div>
        </div>
      </div>
    </>
  );
}