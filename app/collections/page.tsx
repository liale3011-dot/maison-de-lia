
import Navbar from "../components/Navbar";
import Link from "next/link";

const collections = [
  {
    title: "Daily & Custom Flowers",
    subtitle: "Flowers for every moment.",
    description:
      "Thoughtfully arranged bouquets, vase arrangements and custom floral designs, made to bring beauty to everyday moments.",
    image: "/images/images/hand-tied-bouquet.jpg",
    href: "/collections/daily-custom",
  },
  {
    title: "Weddings & Events",
    subtitle: "Flowers for your special moments.",
    description:
      "From bridal bouquets to ceremony installations and reception styling, we create florals that tell your story.",
    image: "/images/images/wedding-welcome.jpg",
    href: "/collections/weddings",
  },
];

export default function CollectionsPage() {
  return (
    <main className="min-h-screen bg-[#F8F3E7] text-[#0B0B3B]">
      <Navbar />

      {/* INTRO */}
      <section className="px-6 pb-14 pt-36 text-center md:pb-20 md:pt-44">
        <p className="mb-5 text-[9px] uppercase tracking-[0.35em] text-[#A58A5E]">
          MAISON DE LIA · FLORAL ATELIER
        </p>

        <h1 className="font-heading text-4xl md:text-6xl">
          Our Collections
        </h1>

        <p className="mx-auto mt-5 max-w-lg text-xs leading-7 text-[#55516A] md:text-sm">
          From everyday gestures to life’s most meaningful celebrations,
          discover flowers thoughtfully designed for every occasion.
        </p>
      </section>

      {/* COLLECTION CARDS */}
      <section className="bg-[#0B0B3B] px-5 py-14 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
          {collections.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group block"
            >
              {/* IMAGE */}
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* CONTENT */}
              <div className="pt-7 text-[#F8F3E7] md:pt-9">
                <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl">
                  {item.title}
                </h2>

                <p className="mt-3 text-xs italic text-[#F8F3E7]/90 md:text-sm">
                  {item.subtitle}
                </p>

                <p className="mt-4 max-w-md text-xs leading-6 text-[#F8F3E7]/75 md:text-sm">
                  {item.description}
                </p>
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
