
"use client";

import Link from "next/link";
import Navbar from "../../components/Navbar";
import { products } from "./products";
import { useState } from "react";

const information = [
  {
    title: "HOW TO ORDER FLORALS",
    content: (
      <p>
        Explore our floral collection and choose a design you love.
        Select your preferred arrangement and size, then contact us
        to discuss your order. Each arrangement is thoughtfully
        prepared with care by Maison de Lia.
      </p>
    ),
  },
  {
    title: "PRICE + SIZING",
    content: (
      <p>
        Each design includes a starting price. Final pricing depends
        on your selected size, flower varieties and seasonal
        availability. Please visit each product page to explore
        available options and pricing.
      </p>
    ),
  },
  {
    title: "SEASONALITY",
    content: (
      <p>
        We work with seasonal flowers to bring you the freshest
        and most beautiful blooms. Flower varieties and colours
        may vary depending on availability. If a particular flower
        is unavailable, we will discuss suitable alternatives with you.
      </p>
    ),
  },
  {
    title: "LET'S TALK FLOWERS",
    content: (
      <p>
        Have a special request or need a custom arrangement?
        We would love to hear about your ideas.
        <a
          href="mailto:contact@maisondeliafloral.com"
          className="ml-1 underline underline-offset-4"
        >
          Get in touch with us ↗
        </a>
      </p>
    ),
  },
];

export default function DailyCustomPage() {
  const [activeInfo, setActiveInfo] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-[#F8F3E7] text-[#0B0B3B]">
      <Navbar />

      {/* INTRO + INFORMATION */}
      <section className="px-6 pb-16 pt-36 md:px-10 md:pb-24 md:pt-44">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">

          {/* LEFT CONTENT */}
          <div className="flex flex-col justify-center">
            <p className="mb-5 text-[9px] uppercase tracking-[0.3em] text-[#A58A5E]">
              MAISON DE LIA · FLORAL STUDIO
            </p>

            <h1 className="font-heading text-5xl font-normal tracking-tight md:text-6xl lg:text-7xl">
              Shop Flowers
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-7 text-[#55516A] md:text-base">
              Our curated selection of florals, designed around
              colour, texture and seasonality. From signature
              hand-tied bouquets to thoughtful floral arrangements,
              every design reflects our love for flowers.
            </p>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#55516A] md:text-base">
              Discover flowers for everyday moments, meaningful
              celebrations and everything in between.
            </p>
          </div>

          {/* RIGHT ACCORDION */}
          <div className="flex flex-col justify-center">
            {information.map((item, index) => {
              const isOpen = activeInfo === index;

              return (
                <div
                  key={item.title}
                  onMouseEnter={() => setActiveInfo(index)}
                  onMouseLeave={() => setActiveInfo(null)}
                  className="border-t border-[#0B0B3B]/20 last:border-b"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveInfo(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-[10px] uppercase tracking-[0.2em] md:py-6 md:text-xs"
                  >
                    <span>{item.title}</span>

                    <span
                      className={`text-lg transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    >
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-500 ease-in-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="max-w-lg pb-6 pr-8 text-xs leading-7 text-[#55516A] md:text-sm">
                        {item.content}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* PRODUCT GRID */}
      <section className="mx-auto max-w-[1400px] px-6 pb-24 md:px-10">
        <div className="mb-5 flex items-center justify-between border-b border-[#0B0B3B]/15 pb-4">
          <p className="text-[9px] uppercase tracking-[0.25em] text-[#A58A5E]">
            OUR FLORAL COLLECTION
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-7 md:gap-y-14">
          {products.map((product) => {
            const startingPrice = product.sizes
              ? product.sizes.reduce((lowest, size) => {
                  const current = Number(
                    size.price.replace(/[^0-9.]/g, "")
                  );
                  return current < lowest ? current : lowest;
                }, Infinity)
              : product.price?.startsWith("From ")
                ? product.price.replace("From ", "")
                : product.price ?? "Contact us";

            return (
              <Link
                key={product.slug}
                href={`/collections/daily-custom/${product.slug}`}
                className="group block"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#E9E3D8]">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <span className="absolute left-3 top-3 bg-[#F8F3E7] px-2 py-1 text-[8px] tracking-widest text-[#0B0B3B]">
                    {product.number}
                  </span>

                  <div className="absolute bottom-3 right-3 bg-[#F8F3E7] px-3 py-2 text-[8px] tracking-[0.15em] text-[#0B0B3B] transition-colors duration-300 group-hover:bg-[#0B0B3B] group-hover:text-[#F8F3E7]">
                    VIEW DETAILS 
                  </div>
                </div>

                <div className="pt-4">
                  <p className="mb-2 text-[8px] uppercase tracking-[0.2em] text-[#A58A5E]">
                    {product.subtitle}
                  </p>

                  <h2 className="font-heading text-base md:text-xl">
                    {product.title}
                  </h2>

                  <div className="mt-3 flex items-center justify-between border-b border-[#0B0B3B]/15 pb-3">
                    <div>
                      <p className="mb-1 text-[7px] uppercase tracking-[0.2em] text-[#A58A5E]">
                        STARTING PRICE
                      </p>

                      <p className="font-heading text-sm md:text-base">
                        {product.sizes
                          ? `$${startingPrice}`
                          : startingPrice}
                        {product.sizes ? "+" : ""}
                      </p>
                    </div>

                    <span className="text-[8px] uppercase tracking-widest text-[#55516A]">
                      Explore 
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* CLOSING */}
      <section className="border-t border-[#0B0B3B]/15 px-6 py-16 text-center md:py-20">
        <p className="font-heading text-2xl italic md:text-3xl">
          "Turning unspoken feelings into flowers"
        </p>
      </section>
    </main>
  );
}
