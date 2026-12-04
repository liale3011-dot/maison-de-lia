
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../../components/Navbar";
import { products } from "../products";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;

  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F8F3E7] text-[#0B0B3B]">
      <Navbar />

      {/* BACK */}
      <div className="px-6 pt-32 md:px-12 md:pt-40">
        <Link
          href="/collections/daily-custom"
          className="inline-flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-[#55516A] transition-opacity hover:opacity-50"
        >
          ← BACK TO DAILY & CUSTOM FLOWERS
        </Link>
      </div>

      {/* PRODUCT DETAIL */}
      <section className="mx-auto grid max-w-[1250px] grid-cols-1 gap-10 px-6 py-10 md:grid-cols-2 md:gap-20 md:px-12 md:py-16">

        {/* IMAGE */}
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden bg-[#E9E3D8]">
            <img
              src={product.image}
              alt={product.title}
              className="h-full w-full object-cover"
            />
          </div>

          <p className="mt-4 text-[8px] uppercase tracking-[0.25em] text-[#A58A5E]">
            MAISON DE LIA · FLORAL STUDIO
          </p>
        </div>

        {/* INFORMATION */}
        <div className="flex flex-col justify-center py-4 md:py-10">
          <p className="mb-5 text-[9px] uppercase tracking-[0.3em] text-[#A58A5E]">
            COLLECTION {product.number}
          </p>

          <h1 className="font-heading text-4xl leading-tight md:text-5xl lg:text-6xl">
            {product.title}
          </h1>

          <p className="mt-3 font-heading text-lg italic text-[#55516A]">
            {product.subtitle}
          </p>

          <div className="my-8 border-t border-[#0B0B3B]/15" />

          <p className="text-sm leading-8 text-[#55516A]">
            {product.description}
          </p>

          {/* SIZES */}
          {product.sizes && (
            <div className="mt-9">
              <p className="mb-5 text-[9px] uppercase tracking-[0.25em] text-[#A58A5E]">
                CHOOSE YOUR SIZE
              </p>

              <div className="space-y-0">
                {product.sizes.map((size) => (
                  <div
                    key={size.name}
                    className="flex items-center justify-between border-b border-[#0B0B3B]/15 py-4"
                  >
                    <span className="font-heading text-lg">
                      {size.name}
                    </span>

                    <span className="text-sm">
                      {size.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PRICE */}
          {product.price && (
            <div className="mt-9">
              <p className="mb-2 text-[9px] uppercase tracking-[0.25em] text-[#A58A5E]">
                PRICE
              </p>

              <p className="font-heading text-2xl">
                {product.price}
              </p>
            </div>
          )}

          {/* EXTRA */}
          <div className="mt-9 border-l border-[#A58A5E] pl-5">
            <p className="text-xs leading-7 text-[#55516A]">
              {product.extra}
            </p>
          </div>

          {/* GIFT */}
          <div className="mt-5">
            <p className="text-xs leading-7 text-[#55516A]">
              {product.gift}
            </p>
          </div>

          {/* CONTACT */}
          <a
            href="https://www.instagram.com/maisonde.lia/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex w-fit items-center justify-center border border-[#0B0B3B] bg-[#0B0B3B] px-9 py-4 text-[9px] uppercase tracking-[0.2em] text-[#F8F3E7] transition-colors duration-300 hover:bg-transparent hover:text-[#0B0B3B]"
          >
            INQUIRE ON INSTAGRAM ↗
          </a>

          <p className="mt-4 text-[9px] leading-6 text-[#77718A]">
            Each arrangement is thoughtfully created with seasonal flowers.
            Flower varieties and colours may vary depending on availability.
          </p>
        </div>
      </section>

      {/* MORE FLOWERS */}
      <section className="border-t border-[#0B0B3B]/15 px-6 py-16 text-center">
        <p className="mb-4 text-[9px] uppercase tracking-[0.3em] text-[#A58A5E]">
          DISCOVER MORE
        </p>

        <h2 className="font-heading text-3xl italic">
          Find your perfect flowers.
        </h2>

        <Link
          href="/collections/daily-custom"
          className="mt-7 inline-block border-b border-[#0B0B3B] pb-2 text-[9px] uppercase tracking-[0.2em]"
        >
          VIEW ALL FLOWERS →
        </Link>
      </section>
    </main>
  );
}
