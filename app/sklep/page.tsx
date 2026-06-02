"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

type ModalType = null | "regulamin" | "polityka";

export default function Sklep() {
  const { addToCart, cart, setIsCartOpen } = useCart();
  const [produkty, setProdukty] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const closeModal = () => setActiveModal(null);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const pobierzZdjecieProduktu = (produkt: any) => {
    if (typeof produkt?.image === "string" && produkt.image.trim()) return produkt.image;
    if (typeof produkt?.zdjecie === "string" && produkt.zdjecie.trim()) return produkt.zdjecie;
    if (Array.isArray(produkt?.images) && produkt.images.length > 0) return produkt.images[0];
    if (Array.isArray(produkt?.zdjecia) && produkt.zdjecia.length > 0) return produkt.zdjecia[0];
    if (typeof produkt?.metadata?.image === "string" && produkt.metadata.image.trim()) return produkt.metadata.image;
    if (typeof produkt?.metadata?.zdjecie === "string" && produkt.metadata.zdjecie.trim()) return produkt.metadata.zdjecie;
    return "";
  };

  const sekcje = [
    { id: "e-commerce", nazwa: "E-COMMERCE" },
    { id: "wizytowka", nazwa: "WIZYTÓWKI" },
    { id: "szablony-uslugowe", nazwa: "SZABLONY USŁUGOWE" },
    { id: "maile", nazwa: "MAILE" },
  ];

  const normalizujTekst = (tekst: string) => {
    if (!tekst) return "";
    return tekst
      .replace(/[\n\r]/g, "")
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]/g, "-")
      .replace(/-+/g, "-");
  };

  useEffect(() => {
    async function pobierzProdukty() {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();

        const pobranaTablica = Array.isArray(data) ? data : [];

        const tylkoSzablony = pobranaTablica.filter((p: any) => {
          const kat = normalizujTekst(p.metadata?.kategoria || p.kategoria || "");
          return kat !== "dodatek-opieka";
        });

        setProdukty(tylkoSzablony);
      } catch (err) {
        console.error("Nie udało się załadować produktów:", err);
      } finally {
        setLoading(false);
      }
    }

    pobierzProdukty();
  }, []);

  return (
    <div className="shop-page">
      <style>
        {`
          :root {
            --fb-bg: #f7f7f4;
            --fb-white: #ffffff;
            --fb-black: #050505;
            --fb-text: #101010;
            --fb-muted: #6f6f6f;
            --fb-line: rgba(0, 0, 0, 0.12);
            --fb-soft-line: rgba(0, 0, 0, 0.07);
            --fb-blue: #126bff;
            --fb-blue-soft: rgba(18, 107, 255, 0.11);
          }

          @keyframes fadeInDown {
            from { opacity: 0; transform: translateY(-24px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(44px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @keyframes cardIn {
            from { opacity: 0; transform: translateY(28px) scale(0.98); }
            to { opacity: 1; transform: translateY(0) scale(1); }
          }

          @keyframes pulsePulse {
            0% { box-shadow: 0 0 0 0 rgba(18, 107, 255, 0.32); }
            70% { box-shadow: 0 0 0 14px rgba(18, 107, 255, 0); }
            100% { box-shadow: 0 0 0 0 rgba(18, 107, 255, 0); }
          }

          @keyframes buttonShine {
            from { transform: translateX(-130%) skewX(-18deg); }
            to { transform: translateX(130%) skewX(-18deg); }
          }

          html {
            scroll-behavior: smooth;
          }

          body {
            margin: 0;
            background: var(--fb-bg);
            overflow-x: hidden;
          }

          * {
            box-sizing: border-box;
          }


          .shop-page + header,
          .shop-page ~ header,
          body > header:has(+ .shop-page),
          body > nav:has(+ .shop-page) {
            display: none !important;
          }


          header:not(.shop-header),
          nav:not(.shop-nav) {
            display: none !important;
          }

          .shop-page {
            width: 100%;
            max-width: 100vw;
            min-height: 100vh;
            overflow-x: hidden;
            background:
              radial-gradient(circle at 82% 14%, rgba(18, 107, 255, 0.13), transparent 30%),
              linear-gradient(135deg, rgba(0,0,0,0.035) 0 1px, transparent 1px 78px),
              linear-gradient(45deg, transparent 0 48%, rgba(0,0,0,0.035) 49%, transparent 50%),
              var(--fb-bg);
            color: var(--fb-text);
            font-family: Inter, Arial, sans-serif;
            text-transform: uppercase;
          }

          .shop-page::before {
            content: "";
            position: fixed;
            inset: 0;
            z-index: 0;
            pointer-events: none;
            background:
              linear-gradient(90deg, rgba(0,0,0,0.035) 1px, transparent 1px),
              linear-gradient(180deg, rgba(0,0,0,0.028) 1px, transparent 1px);
            background-size: 120px 120px;
            mask-image: linear-gradient(to bottom, rgba(0,0,0,0.9), transparent 82%);
          }

          .shop-page > * {
            position: relative;
            z-index: 1;
          }

          .shop-nav {
            position: sticky;
            top: 0;
            left: 0;
            z-index: 100;
            width: 100%;
            max-width: 100%;
            overflow: hidden;
            border-bottom: 1px solid var(--fb-line);
            background: rgba(247, 247, 244, 0.86);
            backdrop-filter: blur(18px);
            -webkit-backdrop-filter: blur(18px);
            animation: fadeInDown 0.9s cubic-bezier(0.16, 1, 0.3, 1) both;
          }

          .shop-nav-inner {
            width: min(1500px, 100%);
            max-width: 100%;
            margin: 0 auto;
            padding: 18px 48px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 18px;
            overflow: hidden;
          }

          .shop-logo {
            display: inline-flex;
            align-items: center;
            color: var(--fb-black);
            text-decoration: none;
            font-size: clamp(22px, 3vw, 31px);
            line-height: 1;
            font-weight: 950;
            letter-spacing: -1.8px;
            white-space: nowrap;
            transition: transform 0.28s ease;
            cursor: pointer;
          }

          .shop-logo:hover {
            transform: translateY(-1px) scale(1.03);
          }

          .shop-logo span {
            color: var(--fb-blue);
          }

          .shop-nav-links {
            display: flex;
            align-items: center;
            justify-content: flex-start;
            gap: 30px;
            font-size: 14px;
            font-weight: 900;
            letter-spacing: 0.08em;
            white-space: nowrap;
            overflow-x: auto;
            overflow-y: hidden;
            scrollbar-width: none;
            -webkit-overflow-scrolling: touch;
          }

          .shop-nav-links::-webkit-scrollbar {
            display: none;
          }

          .nav-link {
            position: relative;
            flex: 0 0 auto;
            color: var(--fb-black);
            text-decoration: none;
            transition: color 0.28s ease, transform 0.28s ease;
            white-space: nowrap;
            word-break: normal;
            overflow-wrap: normal;
          }

          .nav-link::after {
            content: "";
            position: absolute;
            left: 0;
            bottom: -8px;
            width: 100%;
            height: 2px;
            background: var(--fb-blue);
            transform: scaleX(0);
            transform-origin: bottom right;
            transition: transform 0.35s cubic-bezier(0.25, 1, 0.5, 1);
          }

          .nav-link:hover {
            color: var(--fb-blue);
            transform: translateY(-1px);
          }

          .nav-link:hover::after {
            transform: scaleX(1);
            transform-origin: bottom left;
          }

          .btn-shop-pulse {
            position: relative;
            isolation: isolate;
            overflow: hidden;
            flex: 0 0 auto;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
            min-width: 170px;
            min-height: 48px;
            background: transparent;
            cursor: pointer;
            text-decoration: none;
            color: var(--fb-blue);
            border: 1px solid var(--fb-blue);
            border-radius: 4px;
            padding: 12px 22px;
            font-size: 13px;
            font-weight: 950;
            letter-spacing: 0.11em;
            white-space: nowrap;
            text-transform: uppercase;
            animation: pulsePulse 2.4s infinite ease-in-out;
            transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), background 0.25s ease, color 0.25s ease;
          }

          .btn-shop-pulse::before,
          .btn-buy-flux::before,
          .btn-demo-flux::before {
            content: "";
            position: absolute;
            inset: 0;
            z-index: -1;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.38), transparent);
            transform: translateX(-130%) skewX(-18deg);
          }

          .btn-shop-pulse:hover::before,
          .btn-buy-flux:hover::before,
          .btn-demo-flux:hover::before {
            animation: buttonShine 0.75s cubic-bezier(0.16, 1, 0.3, 1);
          }

          .btn-shop-pulse:hover {
            background: var(--fb-blue);
            color: #fff;
            transform: translateY(-2px) scale(1.02);
            animation: none;
          }

          .shop-header {
            min-height: 76vh;
            display: grid;
            align-items: center;
            padding: 86px 48px 70px;
            position: relative;
            overflow: hidden;
            color: var(--fb-black);
            border-bottom: 1px solid var(--fb-line);
            background:
              radial-gradient(circle at 82% 45%, rgba(18, 107, 255, 0.14), transparent 28%),
              linear-gradient(135deg, transparent 0 48%, rgba(0,0,0,0.055) 49%, transparent 50%),
              var(--fb-bg);
          }

          .shop-header-bg,
          .shop-header-overlay {
            display: none;
          }

          .shop-header-content {
            width: min(1500px, 100%);
            margin: 0 auto;
            display: block;
            text-align: left;
          }

          .shop-kicker {
            display: inline-flex;
            align-items: center;
            gap: 13px;
            margin: 0 0 28px;
            color: var(--fb-blue);
            font-size: 12px;
            font-weight: 950;
            letter-spacing: 0.36em;
            animation: fadeInUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) both;
          }

          .shop-kicker::before {
            content: "";
            width: 52px;
            height: 2px;
            background: var(--fb-blue);
          }

          .shop-title {
            width: 100%;
            max-width: 100%;
            margin: 0;
            font-size: clamp(62px, 9.5vw, 152px);
            font-weight: 950;
            letter-spacing: -0.055em;
            line-height: 0.9;
            text-transform: uppercase;
            word-break: normal;
            overflow-wrap: normal;
            hyphens: manual;
            animation: fadeInUp 1.25s cubic-bezier(0.16, 1, 0.3, 1) 0.08s both;
          }

          .shop-title span {
            color: var(--fb-blue);
          }

          .shop-subtitle {
            max-width: 650px;
            margin: 34px 0 0;
            color: #555;
            text-transform: none;
            font-size: clamp(16px, 2vw, 23px);
            line-height: 1.7;
            letter-spacing: 0;
            animation: fadeInUp 1.05s cubic-bezier(0.16, 1, 0.3, 1) 0.22s both;
          }

          .shop-terminal {
            align-self: stretch;
            min-height: 360px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 28px;
            border: 1px solid var(--fb-line);
            border-radius: 12px;
            background: rgba(255,255,255,0.64);
            box-shadow: 0 24px 70px rgba(0,0,0,0.08);
            animation: cardIn 1.15s cubic-bezier(0.16, 1, 0.3, 1) 0.28s both;
          }

          .shop-code {
            min-height: 210px;
            padding: 26px;
            border-radius: 8px;
            background: #050505;
            color: #d8d8d8;
            font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
            font-size: 13px;
            line-height: 2.05;
            text-transform: none;
          }

          .shop-code b {
            color: var(--fb-blue);
          }

          .shop-stats {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 14px;
            margin-top: 22px;
          }

          .shop-stat {
            min-height: 88px;
            padding: 17px;
            border: 1px solid var(--fb-line);
            border-radius: 8px;
            background: rgba(255,255,255,0.7);
          }

          .shop-stat strong {
            display: block;
            margin-bottom: 13px;
            font-size: 23px;
            letter-spacing: -0.05em;
            line-height: 1;
          }

          .shop-stat span {
            color: #6a6a6a;
            font-size: 10px;
            font-weight: 950;
            letter-spacing: 0.12em;
          }

          .shop-section {
            padding: 94px 48px;
            background: rgba(255,255,255,0.34);
            overflow: hidden;
            border-bottom: 1px solid var(--fb-soft-line);
          }

          .shop-section-inner {
            width: min(1540px, 100%);
            margin: 0 auto;
          }

          .animated-line {
            width: 100%;
            height: 1px;
            background: var(--fb-line);
            margin-bottom: 44px;
            position: relative;
            overflow: hidden;
          }

          .animated-line-sub {
            width: 180px;
            height: 1px;
            background-color: var(--fb-blue);
            position: absolute;
            top: 0;
            left: 0;
            transform: translateX(-100%);
            transition: transform 1.1s cubic-bezier(0.16, 1, 0.3, 1);
          }

          .shop-section:hover .animated-line-sub {
            transform: translateX(0);
          }

          .section-title {
            width: 100%;
            max-width: 100%;
            margin: 0 0 42px;
            font-size: clamp(34px, 8vw, 72px);
            line-height: 0.95;
            font-weight: 950;
            letter-spacing: -0.045em;
            text-transform: uppercase;
            word-break: normal;
            overflow-wrap: normal;
          }

          .section-title span {
            color: var(--fb-blue);
          }

          .products-grid {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 28px;
          }

           .product-card-flux {
            aspect-ratio: 1 / 1;
            min-height: 420px;
            padding: 28px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 18px;
            border: 1px solid var(--fb-line);
            border-radius: 12px;
            background: rgba(255,255,255,0.72);
            color: var(--fb-black);
            box-shadow: 0 18px 55px rgba(0,0,0,0.04);
            transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease, background 0.25s ease, box-shadow 0.35s ease;
            animation: cardIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) both;
          }

          .product-card-flux:hover {
            transform: translateY(-10px);
            border-color: rgba(18, 107, 255, 0.62);
            background:
              linear-gradient(135deg, rgba(18,107,255,0.09), transparent 45%),
              #ffffff;
            box-shadow: 0 30px 80px rgba(0,0,0,0.12);
          }

          .product-title {
            margin: 0 0 18px;
            color: var(--fb-black);
            font-size: clamp(21px, 2vw, 34px);
            line-height: 1;
            font-weight: 950;
            letter-spacing: -0.04em;
            text-transform: uppercase;
            word-break: normal;
            overflow-wrap: normal;
          }

          .product-image-box {
            width: 100%;
            aspect-ratio: 16 / 10;
            margin: 0;
            overflow: hidden;
            border: 1px solid var(--fb-line);
            border-radius: 10px;
            background:
              linear-gradient(135deg, rgba(18,107,255,0.08), transparent 48%),
              rgba(255,255,255,0.76);
          }

          .product-image {
            width: 100%;
            height: 100%;
            display: block;
            object-fit: cover;
            transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
          }

          .product-card-flux:hover .product-image {
            transform: scale(1.04);
          }

          .product-image-placeholder {
            width: 100%;
            height: 100%;
            display: grid;
            place-items: center;
            padding: 18px;
            color: #6f6f6f;
            font-size: 11px;
            font-weight: 950;
            letter-spacing: 0.14em;
            text-align: center;
          }

          .product-price {
            margin-bottom: 20px;
            color: var(--fb-black);
            font-weight: 950;
            font-size: 23px;
            letter-spacing: -0.04em;
          }

          .product-actions {
            width: 100%;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
          }

          .btn-buy-flux,
          .btn-demo-flux {
            position: relative;
            isolation: isolate;
            overflow: hidden;
            white-space: nowrap;
            word-break: normal;
            overflow-wrap: normal;
            min-height: 52px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            border-radius: 5px;
            padding: 12px 10px;
            font-size: 10px;
            font-weight: 950;
            letter-spacing: 0.13em;
            text-transform: uppercase;
            text-decoration: none;
            cursor: pointer;
            transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), background 0.25s ease, color 0.25s ease, border-color 0.25s ease;
          }

          .btn-buy-flux {
            border: 1px solid var(--fb-black);
            background: var(--fb-black);
            color: #fff;
          }

          .btn-buy-flux:hover {
            border-color: var(--fb-blue);
            background: var(--fb-blue);
            color: #fff;
            transform: translateY(-2px);
          }

          .btn-demo-flux {
            border: 1px solid var(--fb-line);
            background: transparent;
            color: var(--fb-black);
          }

          .btn-demo-flux:hover {
            border-color: var(--fb-blue);
            color: var(--fb-blue);
            transform: translateY(-2px);
          }

          .empty-state {
            min-height: 160px;
            display: grid;
            place-items: center;
            border: 1px dashed var(--fb-line);
            border-radius: 12px;
            background: rgba(255,255,255,0.58);
            color: #8a8a8a;
            font-size: 12px;
            font-weight: 900;
            letter-spacing: 0.18em;
            text-align: center;
          }

          .loading-state {
            min-height: 58vh;
            display: grid;
            place-items: center;
            padding: 140px 18px;
            color: var(--fb-black);
            text-transform: uppercase;
            font-weight: 950;
            letter-spacing: 0.18em;
            font-size: 14px;
            text-align: center;
          }

          .shop-footer {
            background:
              radial-gradient(circle at 20% 20%, rgba(18,107,255,0.1), transparent 28%),
              #050505;
            border-top: 1px solid rgba(255,255,255,0.1);
            padding: 76px 48px 34px;
            color: rgba(255,255,255,0.72);
            text-transform: uppercase;
          }

          .shop-footer-inner {
            width: min(1500px, 100%);
            margin: 0 auto;
            display: grid;
            grid-template-columns: 1.1fr 0.8fr 0.8fr 1fr;
            gap: 56px;
            align-items: start;
          }

          .shop-footer-logo {
            margin: 0 0 18px;
            color: #fff;
            font-size: 25px;
            font-weight: 950;
            letter-spacing: -1.5px;
            line-height: 1;
          }

          .shop-footer-logo span {
            color: var(--fb-blue);
          }

          .shop-footer-desc {
            max-width: 330px;
            margin: 0 0 28px;
            color: rgba(255,255,255,0.64);
            text-transform: none;
            font-size: 14px;
            line-height: 1.7;
            letter-spacing: 0;
          }

          .shop-footer-socials {
            display: flex;
            gap: 18px;
          }

          .shop-footer-socials a {
            color: #fff;
            text-decoration: none;
            font-size: 24px;
            font-weight: 950;
            transition: transform 0.25s ease, color 0.25s ease;
          }

          .shop-footer-socials a:hover {
            color: var(--fb-blue);
            transform: translateY(-2px);
          }

          .shop-footer-column h4 {
            margin: 0 0 22px;
            color: #fff;
            font-size: 14px;
            font-weight: 950;
            letter-spacing: 0.05em;
          }

          .shop-footer-column a,
          .shop-footer-column button {
            display: block;
            margin: 0 0 12px;
            padding: 0;
            border: 0;
            background: transparent;
            color: rgba(255,255,255,0.64);
            font: inherit;
            font-size: 14px;
            font-weight: 650;
            line-height: 1.35;
            text-align: left;
            text-decoration: none;
            text-transform: uppercase;
            cursor: pointer;
            transition: color 0.25s ease, transform 0.25s ease;
          }

          .shop-footer-column a:hover,
          .shop-footer-column button:hover {
            color: var(--fb-blue);
            transform: translateX(4px);
          }

          .shop-footer-cta {
            justify-self: end;
            width: min(340px, 100%);
            min-height: 64px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 14px;
            border: 1px solid var(--fb-blue);
            border-radius: 5px;
            background: transparent;
            color: #fff;
            text-decoration: none;
            font-size: 14px;
            font-weight: 950;
            letter-spacing: 0.08em;
            transition: background 0.25s ease, color 0.25s ease, transform 0.3s ease;
          }

          .shop-footer-cta:hover {
            background: var(--fb-blue);
            transform: translateY(-2px);
          }

          .shop-footer-bottom {
            width: min(1500px, 100%);
            margin: 58px auto 0;
            padding-top: 28px;
            border-top: 1px solid rgba(255,255,255,0.12);
            display: flex;
            justify-content: space-between;
            gap: 24px;
            color: rgba(255,255,255,0.56);
            text-transform: none;
            font-size: 13px;
            letter-spacing: 0;
          }

          .shop-footer-heart {
            color: var(--fb-blue);
          }


          /* AUTO SCALE FIX: zabezpieczenie przed ucinaniem liter i poziomym scrollem */
          html,
          body,
          .shop-page {
            width: 100%;
            max-width: 100%;
            overflow-x: hidden;
          }

          .shop-header-content,
          .shop-section-inner,
          .shop-footer-inner {
            max-width: 100%;
          }

          .shop-title,
          .section-title,
          .product-title,
          .nav-link,
          .btn-shop-pulse {
            max-width: 100%;
            word-break: normal;
            overflow-wrap: normal;
          }


          .shop-modal-backdrop {
            position: fixed;
            inset: 0;
            z-index: 9999;
            display: grid;
            place-items: center;
            padding: 24px;
            background: rgba(0, 0, 0, 0.78);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
          }

          .shop-modal {
            position: relative;
            width: min(860px, 100%);
            max-height: 84dvh;
            overflow-y: auto;
            background: var(--fb-bg);
            border: 1px solid var(--fb-blue);
            color: #111;
            padding: 52px;
            box-shadow: 18px 18px 0 rgba(18, 107, 255, 0.28);
            text-transform: none;
          }

          .shop-modal-close {
            position: sticky;
            top: 0;
            float: right;
            width: 42px;
            height: 42px;
            border: 1px solid #111;
            background: #111;
            color: #fff;
            cursor: pointer;
            font-size: 20px;
            font-weight: 950;
            line-height: 1;
            transition: transform 0.25s ease, background 0.25s ease, border-color 0.25s ease;
          }

          .shop-modal-close:hover {
            background: var(--fb-blue);
            border-color: var(--fb-blue);
            transform: rotate(90deg) scale(1.04);
          }

          .shop-modal h2 {
            margin: 0 0 28px;
            font-size: clamp(24px, 5vw, 38px);
            line-height: 1;
            letter-spacing: -0.04em;
            text-transform: uppercase;
          }

          .shop-modal h3,
          .shop-modal h4 {
            text-transform: uppercase;
          }

          .shop-modal p,
          .shop-modal li {
            color: #333;
            font-size: 14px;
            line-height: 1.7;
          }

          @media (max-width: 1120px) {
            .shop-nav-inner {
              align-items: flex-start;
              flex-direction: column;
              gap: 16px;
              padding: 16px 24px;
              overflow: hidden;
            }

            .shop-nav-links {
              width: 100%;
              max-width: 100%;
              display: flex;
              flex-wrap: nowrap;
              justify-content: flex-start;
              gap: 22px;
              overflow-x: auto;
              overflow-y: hidden;
              padding-bottom: 8px;
              scrollbar-width: none;
              -webkit-overflow-scrolling: touch;
            }

            .shop-nav-links .nav-link,
            .shop-nav-links .btn-shop-pulse {
              flex: 0 0 auto;
              white-space: nowrap;
              word-break: normal;
              overflow-wrap: normal;
            }

            .shop-nav-links::-webkit-scrollbar {
              display: none;
            }

            .shop-header {
              padding: 66px 24px 64px;
            }

            .shop-header-content {
              grid-template-columns: 1fr;
              gap: 34px;
            }

            .shop-terminal {
              min-height: auto;
            }

            .shop-section {
              padding: 80px 24px;
            }

            .shop-footer-inner {
              grid-template-columns: 1fr 1fr;
            }

            .shop-footer-cta {
              justify-self: start;
            }
          }

          @media (max-width: 720px) {
            .shop-nav-inner {
              padding: 14px 16px;
            }

            .shop-logo {
              font-size: 24px;
            }

            .shop-nav-links {
              font-size: 11px;
              gap: 14px;
            }

            .btn-shop-pulse {
              min-width: auto;
              min-height: 42px;
              padding: 10px 14px;
              font-size: 11px;
            }

            .shop-header {
              min-height: auto;
              padding: 54px 16px 54px;
            }

            .shop-kicker {
              gap: 10px;
              margin-bottom: 20px;
              font-size: 10px;
              letter-spacing: 0.24em;
            }

            .shop-kicker::before {
              width: 34px;
            }

            .shop-title {
              font-size: clamp(52px, 17vw, 102px);
              line-height: 0.9;
              letter-spacing: -0.055em;
              word-break: normal;
              overflow-wrap: normal;
            }

            .shop-subtitle {
              margin-top: 22px;
              font-size: 15px;
              line-height: 1.7;
            }

            .shop-title {
              font-size: clamp(52px, 16vw, 92px);
              line-height: 0.92;
              letter-spacing: -0.045em;
              word-break: normal;
              overflow-wrap: normal;
            }

            .section-title {
              font-size: clamp(32px, 10vw, 58px);
              line-height: 1;
              letter-spacing: -0.035em;
              word-break: normal;
              overflow-wrap: normal;
            }


            .shop-terminal {
              padding: 16px;
              border-radius: 10px;
            }

            .shop-code {
              min-height: auto;
              padding: 18px;
              font-size: 11px;
              line-height: 1.95;
            }

            .shop-stats {
              grid-template-columns: 1fr;
              gap: 10px;
            }

            .shop-section {
              padding: 66px 16px;
            }

            .animated-line {
              margin-bottom: 32px;
            }

            .section-title {
              margin-bottom: 28px;
            }

            .products-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 16px;
            }

            .product-card-flux {
              aspect-ratio: auto;
              min-height: 360px;
              padding: 22px;
              border-radius: 10px;
            }

            .product-actions {
              grid-template-columns: 1fr;
            }

            .btn-buy-flux,
            .btn-demo-flux {
              width: 100%;
              min-height: 48px;
              white-space: nowrap;
              font-size: 10px;
              letter-spacing: 0.08em;
            }

            .shop-footer {
              padding: 56px 16px 28px;
            }

            .shop-footer-inner {
              grid-template-columns: 1fr;
              gap: 34px;
            }

            .shop-footer-bottom {
              flex-direction: column;
              margin-top: 42px;
            }

            .shop-modal {
              padding: 30px 20px;
              box-shadow: 8px 8px 0 rgba(18, 107, 255, 0.28);
            }
          }


          @media (max-width: 620px) {
            .products-grid {
              grid-template-columns: 1fr !important;
            }

            .product-card-flux {
              aspect-ratio: auto;
            }
          }


          @media (max-width: 420px) {
            .shop-nav-links {
              font-size: 10px;
            }

            .shop-title {
              font-size: clamp(42px, 15vw, 68px);
              word-break: normal;
              overflow-wrap: normal;
            }

            .shop-code {
              font-size: 10px;
            }
          }
        `}
      </style>

      <nav className="shop-nav">
        <div className="shop-nav-inner">
          <Link href="/" className="shop-logo" aria-label="FluxBase strona główna">
            FLUX<span>BASE</span>
          </Link>

          <div className="shop-nav-links">
            <Link href="/" className="nav-link">
              START
            </Link>

            <Link href="/jak-dzialamy" className="nav-link">
              JAK DZIAŁAMY
            </Link>

            {sekcje.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="nav-link">
                {s.nazwa}
              </a>
            ))}

            <button onClick={() => setIsCartOpen(true)} className="btn-shop-pulse">
              🛒 KOSZYK [{totalItems}]
            </button>
          </div>
        </div>
      </nav>

      <header className="shop-header">
        <img
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"
          className="shop-header-bg"
          alt="Store background"
        />

        <div className="shop-header-overlay" />

        <div className="shop-header-content">
          <div>
            <p className="shop-kicker">DEVELOPER DIGITAL SYSTEMS</p>

            <h1 className="shop-title">
              SKLEP
              <br />
              SYSTEMÓW<span>.</span>
            </h1>

            <p className="shop-subtitle">
              Gotowe szablony, strony i moduły cyfrowe FluxBase. Wybierz system,
              który możesz szybko wdrożyć, rozbudować i dopasować do swojej marki.
            </p>
          </div>
        </div>
      </header>

      {loading ? (
        <div className="loading-state">// POBIERANIE SYSTEMÓW Z LINII STRIPE...</div>
      ) : (
        <>
          {sekcje.map((sekcja) => {
            const przefiltrowaneProdukty = produkty.filter((p: any) => {
              const katStripe = normalizujTekst(p.metadata?.kategoria || p.kategoria || "");
              return katStripe === normalizujTekst(sekcja.id) || katStripe === normalizujTekst(sekcja.nazwa);
            });

            return (
              <section key={sekcja.id} id={sekcja.id} className="shop-section">
                <div className="shop-section-inner">
                  <div className="animated-line">
                    <div className="animated-line-sub" />
                  </div>

                  <h2 className="section-title">
                    {sekcja.nazwa}
                    <span> /</span>
                  </h2>

                  <div className="products-grid">
                    {przefiltrowaneProdukty.length === 0 ? (
                      <div className="empty-state">
                        Brak aktywnych modułów w tej sekcji.
                      </div>
                    ) : (
                      przefiltrowaneProdukty.map((item: any) => {
                        const cenaCzysta = item.price?.unit_amount ? item.price.unit_amount : item.unit_amount;
                        const waluta = item.price?.currency ? item.price.currency : item.currency || "pln";
                        const priceId = item.prices && item.prices.length > 0 ? item.prices[0].id : item.price?.id || item.id;

                        return (
                          <div key={item.id} className="product-card-flux">
                            <div>
                              <h3 className="product-title">{item.name}</h3>

                              <div className="product-image-box">
                                {pobierzZdjecieProduktu(item) ? (
                                  <img
                                    src={pobierzZdjecieProduktu(item)}
                                    alt={item.name}
                                    className="product-image"
                                  />
                                ) : (
                                  <div className="product-image-placeholder">
                                    BRAK ZDJĘCIA PRODUKTU
                                  </div>
                                )}
                              </div>
                            </div>

                            <div>
                              <div className="product-price">
                                {cenaCzysta ? cenaCzysta / 100 : 0} {waluta.toUpperCase()}
                              </div>

                              <div className="product-actions">
                                <button
                                  onClick={() => {
                                    addToCart({
                                      id: priceId,
                                      name: item.name,
                                      price: cenaCzysta ? cenaCzysta / 100 : 0,
                                      description: item.description || "",
                                    } as any);

                                    setIsCartOpen(true);
                                  }}
                                  className="btn-buy-flux"
                                >
                                  KUP TERAZ +
                                </button>

                                <Link href={`/sklep/${item.id}`} className="btn-demo-flux">
                                  ZOBACZ SZABLON
                                </Link>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              </section>
            );
          })}
        </>
      )}

      <footer className="shop-footer">
        <div className="shop-footer-inner">
          <div>
            <p className="shop-footer-logo">
              FLUX<span>BASE</span>
            </p>

            <p className="shop-footer-desc">
              Tworzymy nowoczesne rozwiązania cyfrowe, które napędzają Twój biznes.
            </p>

            <div className="shop-footer-socials">
              <a href="https://instagram.com/fluxbase_digital" target="_blank" rel="noreferrer" aria-label="Instagram">
                ◎
              </a>
              <a href="https://tiktok.com/@fluxbase_digital" target="_blank" rel="noreferrer" aria-label="TikTok">
                ♪
              </a>
            </div>
          </div>

          <div className="shop-footer-column">
            <h4>NAWIGACJA</h4>
            <Link href="/#about">O NAS</Link>
            <Link href="/jak-dzialamy">JAK DZIAŁAMY</Link>
            <Link href="/#services">SZABLONY</Link>
            <Link href="/wycena">WYCENA PROJEKTU</Link>
            <Link href="/#contact">KONTAKT</Link>
          </div>

          <div className="shop-footer-column">
            <h4>INFORMACJE</h4>
            <button type="button" onClick={() => setActiveModal("regulamin")}>
              REGULAMIN
            </button>
            <button type="button" onClick={() => setActiveModal("polityka")}>
              POLITYKA PRYWATNOŚCI
            </button>
          </div>

          <Link href="/sklep" className="shop-footer-cta">
            🛒 PRZEJDŹ DO SKLEPU
          </Link>
        </div>

        <div className="shop-footer-bottom">
          <span>© 2026 FLUXBASE. Wszelkie prawa zastrzeżone.</span>
          <span>
            Stworzone z pasją <span className="shop-footer-heart">♥</span>
          </span>
        </div>
      </footer>
      {activeModal && (
        <div className="shop-modal-backdrop" role="dialog" aria-modal="true">
          <div className="shop-modal">
            <button
              type="button"
              onClick={closeModal}
              className="shop-modal-close"
              aria-label="Zamknij modal"
            >
              ×
            </button>

            {activeModal === "regulamin" && (
              <div>
                <h2>REGULAMIN SKLEPU INTERNETOWEGO I ŚWIADCZENIA USŁUG</h2>
                <h3>REGULAMIN SKLEPU FLUXBASE</h3>

                <h4>§ 1. POSTANOWIENIA OGÓLNE</h4>
                <p>
                  Sklep internetowy działający pod adresem internetowym fluxbase
                  prowadzony jest przez Julian Rutkowski, adres e-mail:
                  office@fluxbase.pl. Sprzedaż prowadzona jest w ramach
                  działalności nierejestrowanej, zgodnie z art. 5 ustawy z dnia
                  6 marca 2018 r. – Prawo przedsiębiorców.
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
                  źródłowego zakupionych produktów bez wyraźnej, pisemnej zgody
                  FluxBase.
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

            {activeModal === "polityka" && (
              <div>
                <h2>POLITYKA PRYWATNOŚCI I PLIKÓW COOKIES</h2>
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
                  Witryna FluxBase wykorzystuje pliki cookies w celu
                  prawidłowego działania strony, zapamiętywania koszyka oraz w
                  celach analitycznych. Użytkownik może zmienić ustawienia
                  cookies w swojej przeglądarce.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
