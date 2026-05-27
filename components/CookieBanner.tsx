"use client";

import React, { useState, useEffect } from "react";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const cookieConsent = localStorage.getItem("fluxbase_cookies_consent");
    if (!cookieConsent) setIsVisible(true);
  }, []);

  const handleAcceptAll = () => {
    localStorage.setItem("fluxbase_cookies_consent", "all");
    setIsVisible(false);
  };

  const handleAcceptRequired = () => {
    localStorage.setItem("fluxbase_cookies_consent", "required");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="cookie-banner">
      <style>
        {`
          @keyframes slideUpBanner {
            from { transform: translateY(100%); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }

          .cookie-banner {
            position: fixed;
            bottom: 0;
            left: 0;
            width: 100%;
            max-width: 100vw;
            background-color: #0A0A0A;
            color: #FFF;
            border-top: 2px solid #3A86FF;
            z-index: 9999;
            padding: 30px 60px;
            box-sizing: border-box;
            font-family: Inter, sans-serif;
            text-transform: uppercase;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 30px;
            animation: slideUpBanner 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
          }

          .cookie-text {
            display: flex;
            flex-direction: column;
            gap: 8px;
            max-width: 800px;
            min-width: 0;
          }

          .cookie-title {
            font-weight: 900;
            font-size: 14px;
            letter-spacing: 2px;
            line-height: 1.3;
          }

          .cookie-description {
            text-transform: none;
            font-size: 12px;
            color: #AAA;
            margin: 0;
            line-height: 1.6;
            letter-spacing: 0.2px;
          }

          .cookie-buttons-wrapper {
            display: flex;
            gap: 15px;
            flex-shrink: 0;
          }

          .btn-cookie-accept,
          .btn-cookie-req {
            padding: 14px 28px;
            font-weight: 800;
            font-size: 11px;
            letter-spacing: 2px;
            cursor: pointer;
            transition: all 0.3s ease;
            white-space: nowrap;
          }

          .btn-cookie-accept {
            background-color: #3A86FF;
            color: #FFF;
            border: none;
          }

          .btn-cookie-accept:hover {
            background-color: #FFF;
            color: #000;
            transform: translateY(-2px);
          }

          .btn-cookie-req {
            background-color: transparent;
            color: #AAA;
            border: 1px solid #333;
          }

          .btn-cookie-req:hover {
            border-color: #FFF;
            color: #FFF;
            transform: translateY(-2px);
          }

          @media (max-width: 900px) {
            .cookie-banner {
              padding: 24px;
              flex-direction: column;
              align-items: flex-start;
              gap: 20px;
            }

            .cookie-text {
              max-width: 100%;
            }

            .cookie-buttons-wrapper {
              width: 100%;
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 10px;
            }

            .btn-cookie-accept,
            .btn-cookie-req {
              width: 100%;
              padding: 14px 12px;
              font-size: 10px;
              letter-spacing: 1px;
            }
          }

          @media (max-width: 480px) {
            .cookie-banner {
              padding: 18px;
              gap: 16px;
            }

            .cookie-title {
              font-size: 12px;
              letter-spacing: 1.2px;
            }

            .cookie-description {
              font-size: 11px;
              line-height: 1.5;
            }

            .cookie-buttons-wrapper {
              grid-template-columns: 1fr;
            }

            .btn-cookie-accept,
            .btn-cookie-req {
              font-size: 10px;
              padding: 13px 10px;
            }
          }
        `}
      </style>

      <div className="cookie-text">
        <div className="cookie-title">
          POLITYKA PRYWATNOŚCI SYSTEMU{" "}
          <span style={{ color: "#3A86FF" }}>/ COOKIES</span>
        </div>

        <p className="cookie-description">
          Używamy plików cookie i podobnych technologii, aby optymalizować działanie sklepu,
          analizować ruch sieciowy oraz dostosowywać doświadczenie zakupowe do Twoich potrzeb.
          Wybierz pełną autoryzację danych lub ogranicz system do absolutnego minimum
          niezbędnego do realizacji transakcji.
        </p>
      </div>

      <div className="cookie-buttons-wrapper">
        <button onClick={handleAcceptRequired} className="btn-cookie-req">
          TYLKO WYMAGANE
        </button>

        <button onClick={handleAcceptAll} className="btn-cookie-accept">
          AKCEPTUJĘ WSZYSTKIE
        </button>
      </div>
    </div>
  );
}