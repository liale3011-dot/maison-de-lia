
import BackButton from "../components/BackButton";
import Navbar from "../components/Navbar";
import Link from "next/link";

const collections = [
  {
    title: "Bouquets",
    subtitle: "Flowers, thoughtfully gathered.",
    description:
      "Beautifully arranged bouquets, created to bring a little beauty to every occasion.",
    image: "/images/images/hand-tied-bouquet.jpg",
    href: "/collections/daily-custom",
    button: "DISCOVER BOUQUETS",
  },
  {
    title: "Custom Arrangements",
    subtitle: "Made just for you.",
    description:
      "Personal floral designs, thoughtfully created around your style, vision and occasion.",
    image: "/images/images/wedding-welcome.jpg",
    href: "/collections/daily-custom",
    button: "EXPLORE ARRANGEMENTS",
  },
  {
    title: "Seasonal Flowers",
    subtitle: "Inspired by the seasons.",
    description:
      "Discover flowers at their seasonal best, celebrating the colours and beauty of nature.",
    image: "/images/images/hand-tied-bouquet.jpg",
    href: "/collections/daily-custom",
    button: "DISCOVER SEASONAL",
  },
];

export default function CollectionsPage() {
  return (
    <main className="min-h-screen bg-[#F8F3E7] text-[#0B0B3B]">
      <Navbar />

      {/* BACK BUTTON */}
      <div className="px-6 pt-8 md:px-10">
        <BackButton />
      </div>

      {/* INTRO */}
      <section className="px-6 pb-14 pt-36 text-center md:pb-20 md:pt-44">
        <p className="mb-5 text-[9px] uppercase tracking-[0.35em] text-[#A58A5E]">
          MAISON DE LIA · FLORAL ATELIER
        </p>

        <h1 className="font-heading text-4xl md:text-6xl">
          Our Collections
        </h1>

        <p className="mx-auto mt-5 max-w-lg text-xs leading-7 text-[#55516A] md:text-sm">
          From everyday gestures to life’s most meaningful moments,
          discover floral designs thoughtfully created for every occasion.
        </p>
      </section>

      {/* COLLECTION CARDS */}
      <section className="bg-[#F8F3E7] px-5 pb-20 md:px-10 md:pb-28">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-3 md:gap-7">
          {collections.map((item, index) => (
            <Link
              key={item.title}
              href={item.href}
              className="group block"
            >
              {/* CONTENT */}
              <div className="mb-5">
                <p className="mb-3 text-[9px] uppercase tracking-[0.3em] text-[#A58A5E]">
                  COLLECTION 0{index + 1}
                </p>

                <h2 className="font-heading text-3xl italic md:text-4xl">
                  {item.title}
                </h2>

                <p className="mt-2 font-body text-xs italic text-[#55516A]">
                  {item.subtitle}
                </p>

                <p className="mt-3 max-w-sm text-xs leading-6 text-[#55516A]">
                  {item.description}
                </p>

                {/* BUTTON */}
                <span className="mt-5 inline-flex items-center gap-3 border-b border-[#0B0B3B]/50 pb-2 text-[9px] tracking-[0.2em] transition-all duration-300 group-hover:border-[#A58A5E] group-hover:text-[#A58A5E]">
                  {item.button}
                  <span className="text-base transition-transform duration-300 group-hover:translate-x-2">
                    ›
                  </span>
                </span>
              </div>

              {/* IMAGE */}
              <div className="aspect-[4/5] overflow-hidden bg-[#E9E1D2]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CLOSING */}
      <section className="bg-[#F8F3E7] px-6 py-16 text-center md:py-24">
        <p className="font-heading text-2xl italic md:text-4xl">
          Every flower has a story.
        </p>

        <p className="mt-4 text-[9px] uppercase tracking-[0.3em] text-[#A58A5E]">
          Let us create yours.
        </p>
      </section>
    </main>
  );
}
