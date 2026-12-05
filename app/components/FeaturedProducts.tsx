
"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { products } from "../collections/daily-custom/products";

export default function FeaturedProducts() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const featured = products.slice(0, 8);

  const scroll = (direction: "left" | "right") => {
    if (!sliderRef.current) return;

    const card = sliderRef.current.querySelector<HTMLElement>(
      "[data-product-card]"
    );

    const distance = card
      ? card.offsetWidth + 24
      : sliderRef.current.clientWidth;

    sliderRef.current.scrollBy({
      left: direction === "right" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-[#F8F3E7] px-5 py-20 text-[#0B0B3B] sm:px-10 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* HEADING */}
        <div className="mb-10 text-center md:mb-14">
          <p className="mb-4 text-[9px] uppercase tracking-[0.35em] text-[#A58A5E]">
            MAISON DE LIA · THE COLLECTION
          </p>

          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl">
            A Few of Our Favourites
          </h2>

          <p className="mt-4 font-body text-xs text-[#625D70] md:text-sm">
            A curated selection of floral creations.
          </p>
        </div>

        {/* SLIDER */}
        <div className="relative">
          <div
            ref={sliderRef}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-5 md:gap-6"
            style={{ scrollbarWidth: "none" }}
          >
            {featured.map((product) => {
              const startingPrice = product.sizes?.[0]?.price
                ? `From ${product.sizes[0].price}`
                : product.price || "";

              return (
                <article
                  key={product.slug}
                  data-product-card
                  className="w-[86%] shrink-0 snap-center sm:w-[55%] md:w-[calc((100%-72px)/4)]"
                >
                  <Link
                    href={`/collections/daily-custom/${product.slug}`}
                    className="group block"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#E9E1D2]">
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        sizes="(max-width: 768px) 86vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    <div className="pt-5">
                      <h3 className="font-heading text-xl md:text-2xl">
                        {product.title}
                      </h3>

                      <p className="mt-2 text-[11px] leading-5 text-[#625D70]">
                        {product.subtitle}
                      </p>

                      {startingPrice && (
                        <p className="mt-3 text-[11px] tracking-wide text-[#A58A5E]">
                          {startingPrice}
                        </p>
                      )}
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>

        {/* VIEW ALL */}
        <div className="mt-10 text-center">
          <Link
            href="/collections/daily-custom"
            className="inline-block border-b border-[#0B0B3B] pb-2 text-[9px] uppercase tracking-[0.2em] transition-colors hover:text-[#A58A5E]"
          >
            View All Flowers 
          </Link>
        </div>
      </div>
    </section>
  );
}
