import FeaturedProducts from "./components/FeaturedProducts";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Explore from "./components/Explore";
import AboutPreview from "./components/AboutPreview";
import ContactSection from "./components/ContactSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B0B3B]">
      <Navbar />

      <Hero />
      <Explore />

      {/* ABOUT */}
      <section id="about" className="scroll-mt-24">
        <AboutPreview />
      </section>

      {/* WEDDING COLLECTION */}
      <section
        id="wedding-2027"
        className="grid grid-cols-1 bg-[#F8F3E7] text-[#0B0B3B] md:grid-cols-2"
      >
        {/* IMAGE */}
        <div className="relative min-h-[450px] md:min-h-[680px]">
          <img
            src="/images/images/wedding-welcome.jpg"
            alt="Wedding florals by Maison de Lia"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        {/* CONTENT */}
        <div className="flex flex-col justify-center px-8 py-20 md:px-14 lg:px-20">
          <p className="mb-6 text-[10px] uppercase tracking-[0.35em] text-[#A58A5E]">
            WEDDINGS · 2027 
          </p>

          <h2 className="font-heading text-5xl leading-[1.1] md:text-6xl lg:text-7xl">
            Your day,
            <br />
            <em>your story.</em>
          </h2>

          <div className="my-8 h-px w-16 bg-[#A58A5E]" />

          <p className="max-w-md text-sm leading-8 text-[#55516A] md:text-base">
            Thoughtfully designed wedding florals, created
            to bring your vision to life. From bridal bouquets
            to ceremony flowers and reception arrangements,
            every detail is made with care.
          </p>

          <p className="mt-5 max-w-md text-sm leading-8 text-[#55516A]">
            We are now welcoming 2027 wedding bookings.
            Reserve your date early and enjoy our early
            booking offer.
          </p>

          <a
            href="/collections/weddings"
            className="mt-10 inline-flex w-fit border border-[#0B0B3B] px-8 py-4 text-[10px] uppercase tracking-[0.2em] transition-all duration-300 hover:bg-[#0B0B3B] hover:text-[#F8F3E7]"
          >
            Explore Wedding Flower
          </a>
        </div>
           </section>

      {/* FEATURED PRODUCTS */}
      <FeaturedProducts />

      {/* CONTACT */}
      <ContactSection />
    </main>
  );
}
