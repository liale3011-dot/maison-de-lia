
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const leftLinks = [
  { label: "About", href: "/#about" },
  { label: "Collections", href: "/collections" },
  { label: "Workshops", href: "/workshops" },
];

const rightLinks = [
  { label: "Academy", href: "/floral-academy" },
  { label: "Contact", href: "/#contact" },
];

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

      const sectionTop = weddingSection.getBoundingClientRect().top;
      setIsWeddingOrBelow(sectionTop <= 80);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  const navbarColor = isWeddingOrBelow
    ? "#0B0B3B"
    : "#F8F3E7";

  const allLinks = [...leftLinks, ...rightLinks];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10 md:py-8">

        <nav className="hidden flex-1 items-center gap-7 md:flex lg:gap-9">
          {leftLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{ color: navbarColor }}
              className="text-[10px] uppercase tracking-[0.22em] transition-colors duration-500 hover:opacity-60"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/"
          style={{ color: navbarColor }}
          className="shrink-0 text-center font-heading text-xl tracking-[0.12em] transition-colors duration-500 hover:opacity-60 md:text-2xl"
        >
          Maison de Lia
          <span className="mt-1 block text-[8px] tracking-[0.35em]">
            FLORAL STUDIO
          </span>
        </Link>

        <nav className="hidden flex-1 items-center justify-end gap-7 md:flex lg:gap-9">
          {rightLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{ color: navbarColor }}
              className="text-[10px] uppercase tracking-[0.22em] transition-colors duration-500 hover:opacity-60"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="ml-4 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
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
