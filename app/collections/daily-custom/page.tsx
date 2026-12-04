
import Link from "next/link";
import Navbar from "../../components/Navbar";
import { products } from "./products";

export default function DailyCustomPage() {
  return (
    <main className="min-h-screen bg-[#F8F3E7] text-[#0B0B3B]">
      <Navbar />

      {/* INTRO */}
      <section className="px-6 pb-12 pt-36 text-center md:pt-44">
        <p className="mb-4 text-[9px] uppercase tracking-[0.35em] text-[#A58A5E]">
          MAISON DE LIA · FLORAL COLLECTION
        </p>

        <h1 className="font-heading text-4xl md:text-6xl">
          Daily & Custom Flowers
        </h1>

        <p className="mx-auto mt-5 max-w-lg text-xs leading-7 text-[#55516A] md:text-sm">
          Thoughtfully designed flowers for every moment.
          Discover our signature bouquets, flower baskets
          and vase arrangements.
        </p>
      </section>

      {/* PRODUCT GRID */}
      <section className="mx-auto max-w-[1200px] px-6 pb-24 md:px-10">
        <div className="mb-5 flex items-center justify-between border-b border-[#0B0B3B]/15 pb-4">
          <p className="text-[9px] uppercase tracking-[0.25em] text-[#A58A5E]">
            OUR FLORAL COLLECTION
          </p>

          <p className="text-[9px] uppercase tracking-[0.2em]">
            {products.length} DESIGNS
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-7 md:gap-y-14">
          {products.map((product) => {
            const startingPrice = product.sizes
              ? product.sizes.reduce((lowest, size) => {
                  const current = Number(size.price.replace(/[^0-9.]/g, ""));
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
                {/* IMAGE */}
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
                    VIEW DETAILS ↗
                  </div>
                </div>

                {/* PRODUCT INFO */}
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
                      Explore ↗
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FOOTER LINE */}
      <section className="border-t border-[#0B0B3B]/15 px-6 py-16 text-center md:py-20">
        <p className="font-heading text-2xl italic md:text-3xl">
          Every flower has its season.
        </p>

        <p className="mt-3 text-[8px] uppercase tracking-[0.3em] text-[#A58A5E]">
          LET US CREATE SOMETHING BEAUTIFUL FOR YOU.
        </p>
      </section>
    </main>
  );
}
