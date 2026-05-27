"use client";

import React, { useState } from "react";
import Link from "next/link";

type ModalType = null | "regulamin" | "polityka";

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect
      x="3.2"
      y="3.2"
      width="17.6"
      height="17.6"
      rx="5"
      stroke="currentColor"
      strokeWidth="2.1"
    />
    <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="2.1" />
    <circle cx="17.2" cy="6.8" r="1.15" fill="currentColor" />
  </svg>
);

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16.7 3c.38 2.15 1.67 3.8 4.05 4.07v3.12a7.8 7.8 0 0 1-4.02-1.2v6.23c0 3.16-2.08 5.78-5.48 5.78-3.05 0-5.35-2.05-5.35-5.05 0-3.35 2.65-5.37 6.33-5.02v3.18c-1.6-.25-3.1.37-3.1 1.82 0 1.05.78 1.83 2.02 1.83 1.38 0 2.2-.83 2.2-2.58V3h3.35Z" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M7.1 4.5 9.35 4c.58-.13 1.17.18 1.42.72l1.05 2.35c.22.5.1 1.1-.3 1.48l-1.25 1.18c.8 1.67 2.15 3.03 3.82 3.82l1.18-1.25c.38-.4.97-.52 1.48-.3l2.35 1.05c.55.25.85.84.72 1.42l-.5 2.25c-.14.62-.7 1.08-1.34 1.08C11.43 17.8 6.2 12.57 6.2 6.02c0-.64.46-1.2 1.08-1.34Z"
      fill="currentColor"
    />
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect
      x="3"
      y="5"
      width="18"
      height="14"
      rx="1.4"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="m4.4 6.6 7.6 6 7.6-6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ChatIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 5c5 0 8.5 2.75 8.5 6.7s-3.5 6.7-8.5 6.7c-1.15 0-2.25-.15-3.25-.45L4.2 20l1.3-3.38c-1.25-1.2-2-2.9-2-4.92C3.5 7.75 7 5 12 5Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const CartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M4 5h2.2l1.7 9.4h9.6l1.4-6.7H7.1"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="9.6" cy="18.8" r="1.15" fill="currentColor" />
    <circle cx="17.1" cy="18.8" r="1.15" fill="currentColor" />
  </svg>
);

export default function Home() {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const closeModal = () => setActiveModal(null);

  return (
    <main className="flux-page">
      <style>{`
        :root {
          --fb-bg: #fbfbfa;
          --fb-black: #050505;
          --fb-white: #ffffff;
          --fb-muted: #707070;
          --fb-soft: #f3f5f9;
          --fb-line: rgba(5, 5, 5, 0.13);
          --fb-blue: #126DFF;
          --fb-blue-soft: rgba(18, 109, 255, 0.12);
          --fb-footer: #080909;
        }

        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(36px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes shine {
          from { transform: translateX(-140%) skewX(-18deg); }
          to { transform: translateX(140%) skewX(-18deg); }
        }

        html { scroll-behavior: smooth; }
        body { margin: 0; overflow-x: hidden; max-width: 100%; background: var(--fb-bg); }
        html, body, .flux-page { overflow-x: hidden; max-width: 100%; }

        /* Usuwa dodatkowy nagłówek/nav ładowany globalnie z layout.tsx/Navbar,
           żeby na stronie głównej został tylko jasny nagłówek FluxBase z tego pliku. */
        body > nav:first-of-type,
        body > header:first-of-type {
          display: none !important;
        }
        * { box-sizing: border-box; }
        img, svg, video, canvas { max-width: 100%; }

        .flux-page {
          width: 100%;
          min-height: 100dvh;
          overflow-x: hidden;
          background: var(--fb-bg);
          color: var(--fb-black);
          font-family: Inter, Arial, Helvetica, sans-serif;
        }

        .fb-nav {
          position: sticky;
          top: 0;
          z-index: 100;
          width: 100%;
          height: 80px;
          border-bottom: 1px solid var(--fb-line);
          background: rgba(251, 251, 250, 0.88);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          animation: fadeInDown .75s cubic-bezier(.16,1,.3,1) both;
        }

        .fb-nav-inner {
          height: 100%;
          width: min(100%, 1510px);
          margin: 0 auto;
          padding: 0 47px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 30px;
        }

        .fb-logo {
          color: var(--fb-black);
          text-decoration: none;
          font-size: 30px;
          line-height: 1;
          font-weight: 1000;
          letter-spacing: -2px;
          white-space: nowrap;
          transition: transform .3s ease, color .3s ease;
        }

        .fb-logo:hover { transform: translateY(-2px); color: var(--fb-blue); }

        .fb-nav-links {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 38px;
          margin-left: auto;
          text-transform: uppercase;
          font-size: 14px;
          line-height: 1;
          font-weight: 900;
          letter-spacing: .02em;
          white-space: nowrap;
          overflow-x: auto;
          overflow-y: hidden;
          scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
        }

        .fb-nav-links::-webkit-scrollbar {
          display: none;
        }

        .fb-nav-links a {
          position: relative;
          flex: 0 0 auto;
          color: var(--fb-black);
          text-decoration: none;
          white-space: nowrap;
          word-break: normal;
          overflow-wrap: normal;
          transition: color .28s ease, transform .28s ease;
        }

        .fb-nav-links a::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: -9px;
          width: 100%;
          height: 2px;
          background: var(--fb-blue);
          transform: scaleX(0);
          transform-origin: right;
          transition: transform .36s cubic-bezier(.16,1,.3,1);
        }

        .fb-nav-links a:hover { color: var(--fb-blue); transform: translateY(-2px); }
        .fb-nav-links a:hover::after { transform: scaleX(1); transform-origin: left; }

        .fb-shop-btn {
          flex: 0 0 auto;
          width: 190px;
          height: 44px;
          margin-left: 8px;
          border: 1.5px solid var(--fb-blue);
          border-radius: 4px;
          color: var(--fb-blue) !important;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 20px;
          overflow: hidden;
        }

        .fb-shop-btn::after { display: none; }
        .fb-shop-btn svg { width: 21px; height: 21px; }
        .fb-shop-btn::before,
        .fb-footer-shop::before,
        .fb-contact-link::before,
        .fb-modal-close::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent);
          transform: translateX(-140%) skewX(-18deg);
          z-index: 0;
          pointer-events: none;
        }
        .fb-shop-btn:hover,
        .fb-footer-shop:hover {
          background: var(--fb-blue);
          color: #fff !important;
          box-shadow: 0 14px 35px rgba(18,109,255,.22);
        }
        .fb-shop-btn:hover::before,
        .fb-footer-shop:hover::before,
        .fb-contact-card:hover .fb-contact-link::before,
        .fb-modal-close:hover::before { animation: shine .75s cubic-bezier(.16,1,.3,1); }

        .fb-hero {
          position: relative;
          isolation: isolate;
          min-height: calc(100dvh - 80px);
          padding: 90px 55px 80px;
          overflow: hidden;
          background:
            radial-gradient(circle at 78% 22%, rgba(18,109,255,.13), transparent 28%),
            radial-gradient(circle at 18% 78%, rgba(18,109,255,.09), transparent 28%),
            linear-gradient(120deg, rgba(0,0,0,.045) 1px, transparent 1px),
            var(--fb-bg);
          background-size: auto, auto, 270px 270px, auto;
        }

        .fb-hero::before,
        .fb-light-section::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -2;
          opacity: .7;
          background-image:
            linear-gradient(135deg, transparent 0 34%, rgba(0,0,0,.065) 34.25%, transparent 34.65% 66%, rgba(0,0,0,.05) 66.25%, transparent 66.65%),
            linear-gradient(90deg, transparent 0 49.85%, rgba(0,0,0,.045) 49.95%, transparent 50.1%),
            radial-gradient(circle, rgba(0,0,0,.07) 0 4px, transparent 4.5px);
          background-size: 520px 315px, 340px 100%, 340px 160px;
          background-position: right -60px top -10px, center top, 0 60px;
        }

        .fb-hero::after,
        .fb-light-section::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(180deg, rgba(251,251,250,.18), rgba(251,251,250,.88));
          pointer-events: none;
        }

        .fb-wrap {
          width: min(100%, 1420px);
          margin: 0 auto;
        }

        .fb-hero-grid-main {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(320px, .72fr);
          gap: 50px;
          align-items: center;
        }

        .fb-kicker {
          margin: 0 0 24px;
          color: var(--fb-blue);
          text-transform: uppercase;
          font-size: 13px;
          line-height: 1;
          font-weight: 900;
          letter-spacing: .22em;
          animation: fadeInUp .85s cubic-bezier(.16,1,.3,1) both;
        }

        .fb-hero-title {
          margin: 0;
          width: 100%;
          max-width: 100%;
          text-transform: uppercase;
          font-size: clamp(58px, 9.2vw, 142px);
          line-height: .88;
          letter-spacing: -.06em;
          font-weight: 1000;
          word-break: normal;
          overflow-wrap: normal;
          hyphens: manual;
          animation: fadeInUp .95s cubic-bezier(.16,1,.3,1) .04s both;
        }

        .fb-hero-title span,
        .fb-section-title span { color: var(--fb-blue); }

        .fb-hero-text {
          max-width: 590px;
          margin: 30px 0 0;
          color: #505050;
          font-size: clamp(16px, 1.5vw, 21px);
          line-height: 1.65;
          letter-spacing: -.02em;
          animation: fadeInUp .95s cubic-bezier(.16,1,.3,1) .1s both;
        }

        .fb-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 36px;
          animation: fadeInUp .95s cubic-bezier(.16,1,.3,1) .16s both;
        }

        .fb-btn {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          white-space: nowrap;
          word-break: normal;
          overflow-wrap: normal;
          min-height: 50px;
          padding: 0 24px;
          border: 1.5px solid var(--fb-blue);
          border-radius: 5px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          color: var(--fb-blue);
          background: transparent;
          text-decoration: none;
          text-transform: uppercase;
          font-size: 14px;
          font-weight: 900;
          letter-spacing: .05em;
          transition: transform .3s ease, background .3s ease, color .3s ease, box-shadow .3s ease;
        }

        .fb-btn::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent);
          transform: translateX(-140%) skewX(-18deg);
        }

        .fb-btn:hover { transform: translateY(-4px); background: var(--fb-blue); color: #fff; box-shadow: 0 16px 36px rgba(18,109,255,.2); }
        .fb-btn:hover::before { animation: shine .75s cubic-bezier(.16,1,.3,1); }
        .fb-btn-dark { background: var(--fb-black); border-color: var(--fb-black); color: #fff; }
        .fb-btn-dark:hover { background: var(--fb-blue); border-color: var(--fb-blue); }

        .fb-hero-panel {
          min-height: 500px;
          border: 1px solid rgba(5,5,5,.16);
          border-radius: 12px;
          padding: 28px;
          background: rgba(255,255,255,.55);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.7), 0 28px 70px rgba(18,109,255,.1);
          display: grid;
          align-content: space-between;
          animation: fadeInUp .95s cubic-bezier(.16,1,.3,1) .22s both;
        }

        .fb-panel-code {
          border: 1px solid rgba(5,5,5,.12);
          border-radius: 10px;
          background: #080909;
          color: #fff;
          padding: 24px;
          min-height: 250px;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
          text-transform: none;
          font-size: 13px;
          line-height: 1.9;
        }

        .fb-panel-code b { color: var(--fb-blue); font-weight: 800; }
        .fb-panel-code span { color: rgba(255,255,255,.52); }

        .fb-panel-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          margin-top: 22px;
        }

        .fb-stat {
          min-height: 92px;
          border: 1px solid rgba(5,5,5,.12);
          border-radius: 9px;
          padding: 16px;
          background: rgba(255,255,255,.62);
        }
        .fb-stat strong { display: block; font-size: 25px; letter-spacing: -.05em; }
        .fb-stat small { display: block; margin-top: 8px; color: #666; text-transform: uppercase; font-size: 10px; font-weight: 850; letter-spacing: .12em; }

        .fb-light-section {
          position: relative;
          isolation: isolate;
          padding: 104px 55px;
          overflow: hidden;
          background: var(--fb-bg);
        }

        .fb-section-head {
          display: grid;
          grid-template-columns: 185px minmax(0, 1fr);
          gap: 36px;
          align-items: start;
          padding-bottom: 38px;
          margin-bottom: 48px;
          border-bottom: 1px solid var(--fb-line);
        }

        .fb-section-number {
          margin: 0;
          color: var(--fb-blue);
          text-transform: uppercase;
          font-size: 12px;
          font-weight: 950;
          letter-spacing: .24em;
        }

        .fb-section-title {
          margin: 0;
          width: 100%;
          max-width: 100%;
          text-transform: uppercase;
          font-size: clamp(38px, 10vw, 86px);
          line-height: .92;
          letter-spacing: -.05em;
          font-weight: 1000;
          word-break: normal;
          overflow-wrap: normal;
        }

        .fb-about-grid {
          display: grid;
          grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr);
          gap: 28px;
          align-items: stretch;
        }

        .fb-copy-card,
        .fb-image-card,
        .fb-service-card {
          border: 1px solid rgba(5,5,5,.16);
          border-radius: 10px;
          background: rgba(255,255,255,.52);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.68);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
        }

        .fb-copy-card {
          padding: 34px;
        }

        .fb-copy-card p {
          margin: 0 0 22px;
          color: #333;
          font-size: 17px;
          line-height: 1.72;
          letter-spacing: -.02em;
        }

        .fb-text-link {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-top: 12px;
          color: var(--fb-blue);
          text-decoration: none;
          text-transform: uppercase;
          font-size: 14px;
          font-weight: 900;
          letter-spacing: .05em;
          transition: transform .3s ease;
        }
        .fb-text-link:hover { transform: translateX(6px); }

        .fb-image-card {
          position: relative;
          min-height: 420px;
          overflow: hidden;
        }
        .fb-image-card img {
          width: 100%;
          height: 100%;
          min-height: 420px;
          object-fit: cover;
          filter: grayscale(1) contrast(1.08) brightness(1.05);
          opacity: .88;
        }
        .fb-image-badge {
          position: absolute;
          left: 24px;
          bottom: 24px;
          border: 1px solid rgba(5,5,5,.14);
          border-radius: 7px;
          background: rgba(255,255,255,.78);
          color: var(--fb-blue);
          padding: 15px 18px;
          text-transform: uppercase;
          font-size: 11px;
          font-weight: 950;
          letter-spacing: .16em;
          backdrop-filter: blur(8px);
        }

        .fb-service-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 20px;
        }

        .fb-service-card {
          min-height: 420px;
          height: auto;
          position: relative;
          overflow: visible;
          padding: 34px;
          display: flex;
          align-items: flex-end;
          color: var(--fb-black);
          text-decoration: none;
          transition: transform .42s cubic-bezier(.16,1,.3,1), border-color .3s ease, box-shadow .3s ease, background .3s ease;
        }
        .fb-service-card:hover { transform: translateY(-10px); border-color: rgba(18,109,255,.52); background: rgba(255,255,255,.76); box-shadow: 0 24px 48px rgba(18,109,255,.13); }
        .fb-service-card img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: .12;
          filter: grayscale(1) contrast(1.35);
          transition: opacity .3s ease, transform .5s ease;
        }
        .fb-service-card:hover img { opacity: .2; transform: scale(1.04); }
        .fb-service-content {
          position: relative;
          z-index: 2;
          max-width: 560px;
          width: 100%;
        }
        .fb-service-card h3 { margin: 0 0 18px; text-transform: uppercase; font-size: clamp(31px, 4vw, 54px); line-height: .9; letter-spacing: -.06em; font-weight: 1000; }
        .fb-service-card p {
          margin: 0 0 28px;
          color: #444;
          font-size: 16px;
          line-height: 1.65;
          letter-spacing: -.02em;
          white-space: normal;
          overflow: visible;
          text-overflow: unset;
          word-break: break-word;
        }
        .fb-arrow { color: var(--fb-blue); text-transform: uppercase; font-size: 13px; font-weight: 900; letter-spacing: .07em; transition: transform .3s ease; display: inline-block; }
        .fb-service-card:hover .fb-arrow { transform: translateX(8px); }

        .fb-contact-section {
          position: relative;
          isolation: isolate;
          min-height: 632px;
          padding: 48px 55px 42px;
          overflow: hidden;
          background:
            radial-gradient(circle at 50% 42%, rgba(255,255,255,.6), transparent 36%),
            linear-gradient(120deg, rgba(0,0,0,.045) 1px, transparent 1px),
            var(--fb-bg);
          background-size: auto, 270px 270px, auto;
        }

        .fb-contact-section::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -2;
          opacity: .78;
          background-image:
            linear-gradient(135deg, transparent 0 34%, rgba(0,0,0,.075) 34.25%, transparent 34.65% 66%, rgba(0,0,0,.06) 66.25%, transparent 66.65%),
            linear-gradient(90deg, transparent 0 49.85%, rgba(0,0,0,.055) 49.95%, transparent 50.1%),
            radial-gradient(circle, rgba(0,0,0,.08) 0 4px, transparent 4.5px);
          background-size: 520px 315px, 340px 100%, 340px 160px;
          background-position: right -60px top -10px, center top, 0 60px;
        }

        .fb-contact-section::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background: linear-gradient(180deg, rgba(251,251,250,.1), rgba(251,251,250,.82));
          pointer-events: none;
        }

        .fb-contact-head {
          animation: fadeInUp .9s cubic-bezier(.16,1,.3,1) both;
        }

        .fb-contact-title {
          margin: 0;
          width: 100%;
          max-width: 100%;
          text-transform: uppercase;
          font-size: clamp(44px, 13vw, 88px);
          line-height: .92;
          letter-spacing: -.05em;
          font-weight: 1000;
          word-break: normal;
          overflow-wrap: normal;
        }

        .fb-contact-subtitle {
          margin: 22px 0 0;
          max-width: 520px;
          color: #666;
          text-transform: uppercase;
          font-size: 20px;
          line-height: 1.42;
          font-weight: 650;
          letter-spacing: .18em;
        }

        .fb-blue-line {
          width: 118px;
          height: 2px;
          margin-top: 25px;
          background: var(--fb-blue);
        }

        .fb-contact-grid {
          width: 100%;
          margin-top: 45px;
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 20px;
        }

        .fb-contact-card {
          min-height: 328px;
          padding: 28px 28px 26px;
          border: 1px solid rgba(5,5,5,.16);
          border-radius: 10px;
          background: rgba(255,255,255,.46);
          color: var(--fb-black);
          text-decoration: none;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.65);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          animation: fadeInUp .9s cubic-bezier(.16,1,.3,1) both;
          transition: transform .42s cubic-bezier(.16,1,.3,1), border-color .3s ease, box-shadow .3s ease, background .3s ease;
        }

        .fb-contact-card:nth-child(2) { animation-delay: .04s; }
        .fb-contact-card:nth-child(3) { animation-delay: .08s; }
        .fb-contact-card:nth-child(4) { animation-delay: .12s; }
        .fb-contact-card:nth-child(5) { animation-delay: .16s; }

        .fb-contact-card:hover {
          transform: translateY(-10px);
          border-color: rgba(18,109,255,.52);
          background: rgba(255,255,255,.72);
          box-shadow: 0 24px 48px rgba(18,109,255,.13);
        }

        .fb-icon-circle {
          width: 82px;
          height: 82px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          color: var(--fb-blue);
          background: radial-gradient(circle at 35% 25%, #e9f0ff, #dce8ff);
        }

        .fb-icon-circle svg { width: 43px; height: 43px; }

        .fb-card-content h2 {
          margin: 31px 0 16px;
          text-transform: uppercase;
          font-size: 18px;
          line-height: 1;
          font-weight: 950;
          letter-spacing: -.02em;
        }

        .fb-small-line {
          width: 24px;
          height: 1px;
          margin-bottom: 22px;
          background: rgba(5,5,5,.58);
        }

        .fb-card-content p {
          min-height: 46px;
          margin: 0;
          color: #111;
          font-size: 19px;
          line-height: 1.32;
          letter-spacing: -.035em;
          text-transform: none;
        }

        .fb-contact-link {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          margin-top: 26px;
          display: inline-flex;
          align-items: center;
          gap: 18px;
          color: var(--fb-blue);
          text-transform: uppercase;
          font-size: 14px;
          line-height: 1;
          font-weight: 750;
          letter-spacing: .05em;
          transition: transform .3s ease;
        }

        .fb-contact-card:hover .fb-contact-link { transform: translateX(5px); }
        .fb-contact-link span { font-size: 18px; }

        .fb-footer {
          background:
            radial-gradient(circle at 18% 25%, rgba(255,255,255,.06), transparent 18%),
            linear-gradient(135deg, rgba(255,255,255,.035) 1px, transparent 1px),
            var(--fb-footer);
          background-size: auto, 120px 120px, auto;
          color: #fff;
        }

        .fb-footer-main {
          width: min(100%, 1420px);
          margin: 0 auto;
          padding: 55px 60px 52px;
          display: grid;
          grid-template-columns: 1.2fr .72fr .85fr 1.08fr;
          gap: 56px;
          align-items: start;
        }

        .fb-footer-logo {
          margin: 0 0 16px;
          text-transform: uppercase;
          font-size: 25px;
          line-height: 1;
          font-weight: 1000;
          letter-spacing: -1.4px;
        }

        .fb-footer-about {
          margin: 0;
          max-width: 290px;
          color: rgba(255,255,255,.72);
          font-size: 14px;
          line-height: 1.55;
        }

        .fb-socials {
          display: flex;
          gap: 26px;
          margin-top: 34px;
        }

        .fb-socials a {
          color: #fff;
          transition: color .25s ease, transform .25s ease;
        }
        .fb-socials a:hover { color: var(--fb-blue); transform: translateY(-3px); }
        .fb-socials svg { width: 29px; height: 29px; }

        .fb-footer-col h3 {
          margin: 0 0 23px;
          text-transform: uppercase;
          font-size: 14px;
          line-height: 1;
          font-weight: 900;
          letter-spacing: .02em;
        }

        .fb-footer-col a,
        .fb-footer-col button {
          display: block;
          width: fit-content;
          margin: 0 0 10px;
          padding: 0;
          border: 0;
          background: transparent;
          color: rgba(255,255,255,.62);
          text-decoration: none;
          text-transform: uppercase;
          font: inherit;
          font-size: 14px;
          line-height: 1.2;
          letter-spacing: .02em;
          cursor: pointer;
          transition: color .25s ease, transform .25s ease;
        }

        .fb-footer-col a:hover,
        .fb-footer-col button:hover { color: var(--fb-blue); transform: translateX(4px); }

        .fb-footer-shop {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          width: 272px;
          height: 52px;
          margin-top: 17px;
          margin-left: auto;
          border: 1px solid var(--fb-blue);
          border-radius: 5px;
          color: #fff;
          text-decoration: none;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 17px;
          text-transform: uppercase;
          font-size: 14px;
          font-weight: 900;
          letter-spacing: .05em;
          transition: all .3s ease;
        }
        .fb-footer-shop svg { width: 25px; height: 25px; }

        .fb-footer-bottom {
          border-top: 1px solid rgba(255,255,255,.11);
        }

        .fb-footer-bottom-inner {
          width: min(100%, 1420px);
          margin: 0 auto;
          padding: 31px 60px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
          color: rgba(255,255,255,.55);
          font-size: 13px;
        }

        .fb-heart { color: var(--fb-blue); font-size: 20px; vertical-align: -2px; }

        .fb-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1000;
          display: grid;
          place-items: center;
          padding: 24px;
          background: rgba(0,0,0,.78);
          backdrop-filter: blur(10px);
          animation: fadeInDown .35s ease both;
        }

        .fb-modal {
          position: relative;
          width: min(860px, 100%);
          max-height: 84dvh;
          overflow-y: auto;
          background: var(--fb-bg);
          border: 1px solid var(--fb-blue);
          color: #111;
          padding: 52px;
          box-shadow: 18px 18px 0 rgba(18,109,255,.28);
        }

        .fb-modal-close {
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
          overflow: hidden;
          transition: transform .35s cubic-bezier(.16,1,.3,1), background .3s ease, border-color .3s ease;
        }

        .fb-modal-close:hover { background: var(--fb-blue); border-color: var(--fb-blue); transform: rotate(90deg) scale(1.05); }
        .fb-modal h2 { margin: 0 0 28px; font-size: clamp(24px,5vw,38px); line-height: 1; letter-spacing: -.04em; text-transform: uppercase; }
        .fb-modal h3, .fb-modal h4 { text-transform: uppercase; }
        .fb-modal p, .fb-modal li { color: #333; font-size: 14px; line-height: 1.7; }

        @media (max-width: 1180px) {
          .fb-hero, .fb-light-section { padding-left: 24px; padding-right: 24px; }
          .fb-hero-grid-main { grid-template-columns: 1fr; }
          .fb-hero-panel { min-height: auto; }
          .fb-about-grid { grid-template-columns: 1fr; }

          .fb-nav-inner { padding: 0 24px; }
          .fb-nav-links { gap: 22px; font-size: 12px; justify-content: flex-start; overflow-x: auto; }
          .fb-shop-btn { width: 150px; margin-left: 0; }
          .fb-contact-section { padding: 44px 24px; }
          .fb-contact-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          .fb-footer-main { grid-template-columns: 1fr 1fr; padding: 48px 28px; }
          .fb-footer-shop { margin-left: 0; }
          .fb-footer-bottom-inner { padding: 28px; }
        }

        @media (max-width: 820px) {
          .fb-hero { padding: 58px 16px 64px; }
          .fb-light-section { padding: 74px 16px; }
          .fb-hero-title {
            font-size: clamp(46px, 15vw, 86px);
            line-height: .92;
            letter-spacing: -.045em;
            word-break: normal;
            overflow-wrap: normal;
          }
          .fb-section-title {
            font-size: clamp(38px, 12vw, 70px);
            line-height: .94;
            letter-spacing: -.04em;
            word-break: normal;
            overflow-wrap: normal;
          }
          .fb-service-card h3 { font-size: clamp(34px, 11vw, 56px); line-height: .96; letter-spacing: -.045em; }
          .fb-contact-title {
            font-size: clamp(44px, 15vw, 72px);
            line-height: .96;
            letter-spacing: -.045em;
            word-break: normal;
            overflow-wrap: normal;
          }
          .fb-hero-actions { width: 100%; }
          .fb-btn { width: 100%; }
          .fb-panel-stats { grid-template-columns: 1fr; }
          .fb-section-head { grid-template-columns: 1fr; gap: 14px; }
          .fb-service-grid { grid-template-columns: 1fr; }
          .fb-copy-card { padding: 24px; }
          .fb-image-card, .fb-image-card img { min-height: 310px; }

          .fb-nav { height: auto; overflow: hidden; }
          .fb-nav-inner { padding: 16px; align-items: flex-start; flex-direction: column; gap: 15px; overflow: hidden; }
          .fb-nav-links {
            width: 100%;
            max-width: 100%;
            display: flex;
            flex-wrap: nowrap;
            justify-content: flex-start;
            overflow-x: auto;
            overflow-y: hidden;
            padding-bottom: 8px;
            gap: 22px;
            font-size: 12px;
            scrollbar-width: none;
            -webkit-overflow-scrolling: touch;
          }
          .fb-nav-links::-webkit-scrollbar { display: none; }
          .fb-nav-links a,
          .fb-shop-btn {
            flex: 0 0 auto;
            white-space: nowrap;
            word-break: normal;
            overflow-wrap: normal;
          }
          .fb-shop-btn { min-width: 138px; height: 40px; }
          .fb-contact-section { padding: 42px 16px 32px; }
          .fb-contact-title { font-size: clamp(50px, 17vw, 82px); }
          .fb-contact-subtitle { font-size: 15px; letter-spacing: .13em; }
          .fb-contact-grid { grid-template-columns: 1fr; gap: 14px; }
          .fb-contact-card { min-height: 250px; padding: 24px; }
          .fb-footer-main { grid-template-columns: 1fr; gap: 34px; padding: 42px 20px; }
          .fb-footer-bottom-inner { align-items: flex-start; flex-direction: column; padding: 24px 20px; }
          .fb-footer-shop { width: 100%; }
          .fb-modal { padding: 30px 20px; box-shadow: 8px 8px 0 rgba(18,109,255,.28); }
        }
      `}</style>

      <nav className="fb-nav">
        <div className="fb-nav-inner">
          <Link
            href="/"
            className="fb-logo"
            aria-label="FluxBase strona główna"
          >
            FLUXBASE
          </Link>

          <div className="fb-nav-links">
            <Link href="/#about">O NAS</Link>
            <Link href="/jak-dzialamy">JAK DZIAŁAMY</Link>
            <Link href="/sklep">SZABLONY</Link>
            <Link href="/wycena">WYCENA PROJEKTU</Link>
            <Link href="/#contact">KONTAKT</Link>
            <Link href="/sklep" className="fb-shop-btn">
              SKLEP <CartIcon />
            </Link>
          </div>
        </div>
      </nav>

      <section className="fb-hero">
        <div className="fb-wrap fb-hero-grid-main">
          <div>
            <p className="fb-kicker">DEVELOPER DIGITAL SYSTEMS</p>
            <h1 className="fb-hero-title">
              CYFROWE
              <br />
              SYSTEMY<span>.</span>
            </h1>
            <p className="fb-hero-text">
              FluxBase tworzy nowoczesne strony, sklepy i szablony cyfrowe dla
              marek, które chcą wyglądać profesjonalnie od pierwszego
              kliknięcia.
            </p>
            <div className="fb-hero-actions">
              <Link href="/sklep" className="fb-btn fb-btn-dark">
                Zobacz sklep <CartIcon />
              </Link>
              <Link href="/wycena" className="fb-btn">
                Wycena projektu →
              </Link>
            </div>
          </div>

          <div className="fb-hero-panel">
            <div className="fb-panel-code">
              <div>
                <span>01</span> const brand = <b>"FLUXBASE"</b>;
              </div>
              <div>
                <span>02</span> build(<b>"strony"</b>, <b>"sklepy"</b>,{" "}
                <b>"szablony"</b>);
              </div>
              <div>
                <span>03</span> design.system = <b>"premium / technical"</b>;
              </div>
              <div>
                <span>04</span> deploy.status = <b>"READY"</b>;
              </div>
              <div>
                <span>05</span> client.result = <b>"szybki start"</b>;
              </div>
            </div>
            <div className="fb-panel-stats">
              <div className="fb-stat">
                <strong>01</strong>
                <small>Projekt</small>
              </div>
              <div className="fb-stat">
                <strong>02</strong>
                <small>System</small>
              </div>
              <div className="fb-stat">
                <strong>03</strong>
                <small>Start</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="fb-light-section">
        <div className="fb-wrap">
          <div className="fb-section-head">
            <p className="fb-section-number">01 / O nas</p>
            <h2 className="fb-section-title">
              CYFROWE
              <br />
              RZEMIOSŁO<span>.</span>
            </h2>
          </div>

          <div className="fb-about-grid">
            <div className="fb-copy-card">
              <p>
                Nie jesteśmy typową agencją. Działamy jak butikowe studio, gdzie
                projekt, kod i detale wizualne są traktowane jako jeden spójny
                system.
              </p>
              <p>
                W FluxBase budujemy strony internetowe, sklepy, systemy
                sprzedażowe i gotowe szablony. Cel jest prosty: mocny wygląd,
                szybkie działanie i wdrożenie bez chaosu.
              </p>
              <Link href="/jak-dzialamy" className="fb-text-link">
                Poznaj jak działamy →
              </Link>
            </div>

            <div className="fb-image-card">
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=90"
                alt="Architektura cyfrowa FluxBase"
              />
              <div className="fb-image-badge">FLUXBASE SYSTEMS</div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="fb-light-section">
        <div className="fb-wrap">
          <div className="fb-section-head">
            <p className="fb-section-number">02 / Modele</p>
            <h2 className="fb-section-title">
              MODELE
              <br />
              PRACY<span>.</span>
            </h2>
          </div>

          <div className="fb-service-grid">
            <Link href="/wycena" className="fb-service-card">
              <img
                src="https://images.unsplash.com/photo-1551033406-611cf9a28f67?auto=format&fit=crop&q=80"
                alt="Konstrukcje bespoke"
              />
              <div className="fb-service-content">
                <h3>
                  KONSTRUKCJE
                  <br />
                  BESPOKE
                </h3>
                <p>
                  Projekt od zera pod konkretną markę. Strona, sklep lub system
                  zaprojektowany dokładnie pod Twoje cele i proces sprzedaży.
                </p>
                <span className="fb-arrow">Wycena projektu →</span>
              </div>
            </Link>

            <Link href="/sklep" className="fb-service-card">
              <img
                src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80"
                alt="Gotowe szablony FluxBase"
              />
              <div className="fb-service-content">
                <h3>
                  GOTOWE
                  <br />
                  SZABLONY
                </h3>
                <p>
                  Wybierz gotowy szablon strony lub sklepu, który można szybko
                  dopasować do Twojej marki, treści i sposobu sprzedaży.
                </p>
                <span className="fb-arrow">Szablony →</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section id="contact" className="fb-contact-section">
        <div className="fb-contact-head">
          <h1 className="fb-contact-title">KONTAKT</h1>
          <p className="fb-contact-subtitle">
            Jesteśmy tu, by pomóc.
            <br />
            Nie wahaj się skontaktować.
          </p>
          <div className="fb-blue-line" />
        </div>

        <div className="fb-contact-grid">
          <a
            href="https://instagram.com/fluxbase_digital"
            target="_blank"
            rel="noreferrer"
            className="fb-contact-card"
          >
            <div className="fb-card-content">
              <div className="fb-icon-circle">
                <InstagramIcon />
              </div>
              <h2>Instagram</h2>
              <div className="fb-small-line" />
              <p>@fluxbase_digital</p>
            </div>
            <div className="fb-contact-link">
              Odwiedź profil <span>→</span>
            </div>
          </a>

          <a
            href="https://tiktok.com/@fluxbase_digital"
            target="_blank"
            rel="noreferrer"
            className="fb-contact-card"
          >
            <div className="fb-card-content">
              <div className="fb-icon-circle">
                <TikTokIcon />
              </div>
              <h2>Tiktok</h2>
              <div className="fb-small-line" />
              <p>@fluxbase_digital</p>
            </div>
            <div className="fb-contact-link">
              Odwiedź profil <span>→</span>
            </div>
          </a>

          <a href="tel:+48694873748" className="fb-contact-card">
            <div className="fb-card-content">
              <div className="fb-icon-circle">
                <PhoneIcon />
              </div>
              <h2>Telefon</h2>
              <div className="fb-small-line" />
              <p>+48 694 873 748</p>
            </div>
            <div className="fb-contact-link">
              Zadzwoń teraz <span>→</span>
            </div>
          </a>

          <a href="mailto:office@fluxbase.pl" className="fb-contact-card">
            <div className="fb-card-content">
              <div className="fb-icon-circle">
                <MailIcon />
              </div>
              <h2>Email</h2>
              <div className="fb-small-line" />
              <p>office@fluxbase.pl</p>
            </div>
            <div className="fb-contact-link">
              Napisz wiadomość <span>→</span>
            </div>
          </a>

          <Link href="/wycena" className="fb-contact-card">
            <div className="fb-card-content">
              <div className="fb-icon-circle">
                <ChatIcon />
              </div>
              <h2>Dodatkowo</h2>
              <div className="fb-small-line" />
              <p>
                Szybka odpowiedź
                <br />w 24h
              </p>
            </div>
            <div className="fb-contact-link">
              Dowiedz się więcej <span>→</span>
            </div>
          </Link>
        </div>
      </section>

      <footer className="fb-footer">
        <div className="fb-footer-main">
          <div>
            <p className="fb-footer-logo">FLUXBASE</p>
            <p className="fb-footer-about">
              Tworzymy nowoczesne rozwiązania cyfrowe, które napędzają Twój
              biznes.
            </p>
            <div className="fb-socials">
              <a
                href="https://instagram.com/fluxbase_digital"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://tiktok.com/@fluxbase_digital"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
              >
                <TikTokIcon />
              </a>
            </div>
          </div>

          <div className="fb-footer-col">
            <h3>Nawigacja</h3>
            <Link href="/#about">O nas</Link>
            <Link href="/jak-dzialamy">Jak działamy</Link>
            <Link href="/sklep">Szablony</Link>
            <Link href="/wycena">Wycena</Link>
            <Link href="/#contact">Kontakt</Link>
          </div>

          <div className="fb-footer-col">
            <h3>Informacje</h3>
            <button type="button" onClick={() => setActiveModal("regulamin")}>
              Regulamin
            </button>
            <button type="button" onClick={() => setActiveModal("polityka")}>
              Polityka prywatności
            </button>
          </div>

          <div>
            <Link href="/sklep" className="fb-footer-shop">
              <CartIcon /> Przejdź do sklepu
            </Link>
          </div>
        </div>

        <div className="fb-footer-bottom">
          <div className="fb-footer-bottom-inner">
            <span>© 2026 FLUXBASE. Wszelkie prawa zastrzeżone.</span>
            <span>
              Stworzone z pasją. <span className="fb-heart">♥</span>
            </span>
          </div>
        </div>
      </footer>

      {activeModal && (
        <div className="fb-modal-backdrop" role="dialog" aria-modal="true">
          <div className="fb-modal">
            <button
              type="button"
              onClick={closeModal}
              className="fb-modal-close"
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
                <h4>
                  § 2. LICENCJA I ZASADY KORZYSTANIA Z PRODUKTÓW CYFROWYCH
                </h4>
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
                <p>
                  Dane osobowe użytkowników przetwarzane są w następujących
                  celach:
                </p>
                <ul>
                  <li>realizacja zamówień i umów,</li>
                  <li>obsługa zapytań przez formularz, e-mail lub telefon,</li>
                  <li>
                    analityka i marketing na podstawie dobrowolnej zgody
                    użytkownika.
                  </li>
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
    </main>
  );
}
