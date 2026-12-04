import Image from "next/image";

export default function Hero() {
  return (
    <section
      data-nav-theme="light"
      data-cursor="light"
      className="relative min-h-[68vh] overflow-hidden bg-[#0B0B3B] md:min-h-[72vh]"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt="Maison de Lia floral atelier moodboard"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/35" />
      </div>

      <div className="relative z-10 flex min-h-[68vh] flex-col items-center justify-center px-5 pb-16 pt-24 text-center md:min-h-[72vh]">
        <h1 className="font-heading text-5xl font-normal tracking-[-0.04em] text-[#F8F3E7] sm:text-6xl md:text-8xl lg:text-9xl">
          MAISON DE LIA
        </h1>

        <p className="mt-2 font-body text-xl italic tracking-wide text-[#F8F3E7] sm:text-2xl md:text-3xl">
          Floral Atelier
        </p>

        <p className="absolute bottom-5 left-4 right-4 font-body text-xs italic leading-6 text-[#F8F3E7]/90 sm:bottom-7 sm:text-sm md:text-base">
          Proudly Vietnamese, bringing heartfelt floral artistry to Toronto
        </p>
      </div>
    </section>
  );
}