
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const leftLinks = [
  { label: "About Us", href: "/#about" },
  { label: "Shop", href: "/collections/daily-custom" },
  { label: "Wedding & Event", href: "/collections/weddings" },
];

const rightLinks = [{ label: "Contact", href: "/#contact" }];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isWeddingOrBelow, setIsWeddingOrBelow] = useState(false);

  useEffect(() => {
    if (pathname !== "/") {
      setIsWeddingOrBelow(
        pathname.startsWith("/collections") || pathname === "/contact"
      );
      return;
    }

    const handleScroll = () => {
      const weddingSection = document.getElementById("wedding-2027");
      if (!weddingSection) return;

      setIsWeddingOrBelow(
        weddingSection.getBoundingClientRect().top <= 80
      );
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  const navbarColor = isWeddingOrBelow ? "#0B0B3B" : "#F8F3E7";
  const allLinks = [...leftLinks, ...rightLinks];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-6 py-5 md:px-10 md:py-7">

        {/* LEFT MENU */}
        <nav className="hidden items-center gap-7 md:flex lg:gap-9">
          {leftLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{ color: navbarColor }}
              className="whitespace-nowrap text-[11px] uppercase tracking-[0.22em] transition-opacity duration-500 hover:opacity-60"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CENTER LOGO */}
        <Link
          href="/"
          aria-label="Maison de Lia homepage"
          className="relative h-[58px] w-[42px] md:h-[68px] md:w-[49px]"
        >
          <Image
            src="/logo/cursor-logo-navy.png"
            alt="Lia"
            fill
            priority
            sizes="68px"
            className={`object-contain transition-opacity duration-500 ${
              isWeddingOrBelow ? "opacity-100" : "opacity-90"
            }`}
          />
        </Link>

        {/* RIGHT MENU */}
        <nav className="hidden items-center justify-end md:flex">
          {rightLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{ color: navbarColor }}
              className="whitespace-nowrap text-[11px] uppercase tracking-[0.22em] transition-opacity duration-500 hover:opacity-60"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="absolute right-6 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            style={{ backgroundColor: navbarColor }}
            className={`h-px w-6 transition-all duration-500 ${
              menuOpen ? "translate-y-[4px] rotate-45" : ""
            }`}
          />
          <span
            style={{ backgroundColor: navbarColor }}
            className={`h-px w-6 transition-all duration-500 ${
              menuOpen ? "-translate-y-[3px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`overflow-hidden bg-[#F8F3E7] transition-all duration-500 md:hidden ${
          menuOpen
            ? "max-h-[420px] border-t border-[#0B0B3B]/10"
            : "max-h-0"
        }`}
      >
        <nav className="flex flex-col px-8 py-4">
          {allLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-[#0B0B3B]/10 py-4 text-[11px] uppercase tracking-[0.22em] text-[#0B0B3B] transition-opacity hover:opacity-60 last:border-b-0"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
 