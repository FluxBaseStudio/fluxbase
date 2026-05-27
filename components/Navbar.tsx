"use client";

import Link from "next/link";
import { Menu, ShoppingCart, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { cart, setIsCartOpen } = useCart();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const closeMenu = () => setIsMenuOpen(false);

  const openCart = () => {
    setIsCartOpen(true);
    closeMenu();
  };

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b-2 border-black bg-fluxBg/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* LOGO */}
          <Link
            href="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center"
          >
            <span className="truncate text-[28px] font-black uppercase tracking-[-0.08em] text-black sm:text-[34px]">
              FLUX
              <span className="text-fluxAccent">BASE</span>
            </span>
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden items-center gap-8 xl:flex">
            <Link
              href="/"
              className="text-[13px] font-black uppercase tracking-[0.22em] transition-opacity hover:opacity-60"
            >
              START
            </Link>

            <Link
              href="/jak-dzialamy"
              className="text-[13px] font-black uppercase tracking-[0.22em] transition-opacity hover:opacity-60"
            >
              JAK DZIAŁAMY
            </Link>

            <Link
              href="/sklep"
              className="text-[13px] font-black uppercase tracking-[0.22em] transition-opacity hover:opacity-60"
            >
              SKLEP
            </Link>

            <Link
              href="/wycena"
              className="text-[13px] font-black uppercase tracking-[0.22em] transition-opacity hover:opacity-60"
            >
              WYCENA
            </Link>

            <button
              type="button"
              onClick={openCart}
              className="flex items-center gap-2 border-2 border-fluxAccent px-5 py-3 text-[13px] font-black uppercase tracking-[0.18em] text-fluxAccent transition-all hover:bg-fluxAccent hover:text-white"
            >
              <ShoppingCart size={18} />
              KOSZYK [{mounted ? totalItems : 0}]
            </button>
          </div>

          {/* MOBILE ACTIONS */}
          <div className="flex items-center gap-2 xl:hidden">
            <button
              type="button"
              onClick={openCart}
              className="flex h-11 w-11 items-center justify-center border-2 border-black text-fluxAccent transition-all active:scale-95"
              aria-label="Koszyk"
            >
              <ShoppingCart size={20} />
            </button>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="flex h-11 w-11 items-center justify-center border-2 border-black transition-all active:scale-95"
              aria-label="Menu"
            >
              {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[999] bg-[#f5f5f7] xl:hidden">
          <div className="flex h-[72px] items-center justify-between border-b-2 border-black px-4">
            <span className="text-[28px] font-black uppercase tracking-[-0.08em]">
              FLUX
              <span className="text-fluxAccent">BASE</span>
            </span>

            <button
              type="button"
              onClick={closeMenu}
              className="flex h-11 w-11 items-center justify-center border-2 border-black"
            >
              <X size={22} />
            </button>
          </div>

          <div className="flex flex-col px-4 py-6">
            <Link
              href="/"
              onClick={closeMenu}
              className="border-b border-black py-5 text-[24px] font-black uppercase tracking-[-0.04em]"
            >
              START
            </Link>

            <Link
              href="/jak-dzialamy"
              onClick={closeMenu}
              className="border-b border-black py-5 text-[24px] font-black uppercase tracking-[-0.04em]"
            >
              JAK DZIAŁAMY
            </Link>

            <Link
              href="/sklep"
              onClick={closeMenu}
              className="border-b border-black py-5 text-[24px] font-black uppercase tracking-[-0.04em]"
            >
              SKLEP
            </Link>

            <Link
              href="/wycena"
              onClick={closeMenu}
              className="border-b border-black py-5 text-[24px] font-black uppercase tracking-[-0.04em]"
            >
              WYCENA
            </Link>

            <button
              type="button"
              onClick={openCart}
              className="mt-6 flex items-center justify-center gap-3 border-2 border-fluxAccent px-5 py-4 text-[14px] font-black uppercase tracking-[0.18em] text-fluxAccent"
            >
              <ShoppingCart size={20} />
              KOSZYK [{mounted ? totalItems : 0}]
            </button>
          </div>
        </div>
      )}
    </>
  );
}