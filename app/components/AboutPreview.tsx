
"use client";

import Image from "next/image";
import { useState } from "react";

const story = [
  "Founder and floral designer behind Maison de Lia.",
  "My journey with flowers began from a simple love for nature — the way every bloom has its own shape, texture, and quiet beauty.",
  "Inspired by the changing seasons and the elegance found in nature, I create floral designs that feel organic, timeless, and full of emotion.",
  "Every arrangement is thoughtfully crafted to celebrate meaningful moments and tell a story that is uniquely yours.",
];

export default function AboutPreview() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="overflow-hidden bg-[#0B0B3B] text-white">

      {/* LETTER SECTION */}
      <section className="mx-auto max-w-6xl px-5 pb-24 pt-20 sm:px-8 sm:pb-32 sm:pt-28">

        {/* TITLE */}
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-3 text-[9px] uppercase tracking-[0.35em] text-white/55 sm:text-[10px]">
            A floral atelier · Toronto
          </p>

          <h2 className="font-heading text-3xl font-light sm:text-5xl md:text-6xl">
            A letter from Maison de Lia
          </h2>

          <p className="mt-4 font-body text-xs tracking-wide text-white/60 sm:text-sm">
            A little introduction, from my heart to yours.
          </p>
        </div>

        {/* CLOSED ENVELOPE */}
        {!isOpen && (
          <div className="mx-auto flex min-h-[280px] max-w-[560px] items-center justify-center animate-[fadeIn_0.7s_ease] sm:min-h-[350px]">

            <div className="relative w-full">
              <Image
                src="/images/letterclose.png"
                alt="A sealed letter from Maison de Lia"
                width={1200}
                height={900}
                priority
                className="h-auto w-full"
              />

              {/* CLICKABLE WAX SEAL */}
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="Open Lia's letter"
                className="absolute left-1/2 top-[65%] z-20 flex aspect-square w-[30%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-transform duration-500 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              >
                <span className="relative block h-[65%] w-[65%]">
                  <Image
                    src="/images/wax-logo.png"
                    alt=""
                    fill
                    sizes="200px"
                    className="object-contain"
                  />
                </span>
              </button>

              <p className="absolute left-1/2 top-[88%] w-full -translate-x-1/2 text-center text-[8px] tracking-[0.2em] text-white/50 sm:text-[10px]">
                CLICK THE SEAL TO OPEN
              </p>
            </div>
          </div>
        )}

        {/* OPEN LETTER */}
        {isOpen && (
          <div className="mx-auto max-w-[850px] animate-[fadeIn_0.8s_ease]">

            <div className="relative flex flex-col items-center gap-[-10px] sm:min-h-[560px] sm:block">

              {/* POLAROID PHOTO */}
              <div className="relative z-10 w-[55%] max-w-[280px] -rotate-6 sm:absolute sm:left-[5%] sm:top-[8%] sm:w-[34%]">
                <Image
                  src="/images/polaroid.png"
                  alt="A Polaroid memory from Lia"
                  width={600}
                  height={750}
                  className="h-auto w-full drop-shadow-2xl"
                />
              </div>

              {/* LETTER PAPER */}
              <article className="relative z-20 mt-[-25px] w-[95%] rotate-[1deg] bg-[#FCF8EF] px-6 py-8 text-[#0B0B3B] shadow-2xl sm:absolute sm:left-[34%] sm:top-[10%] sm:mt-0 sm:w-[62%] sm:px-8 sm:py-9 md:px-10">

                {/* CLOSE BUTTON */}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close the letter"
                  className="absolute right-4 top-3 text-lg opacity-50 transition hover:opacity-100 sm:right-5 sm:top-4"
                >
                  ×
                </button>

                <p className="mb-4 text-[8px] uppercase tracking-[0.2em] opacity-50 sm:mb-5 sm:text-[9px]">
                  A personal note
                </p>

                <h3 className="mb-4 font-heading text-2xl italic sm:mb-5 sm:text-3xl">
                  Dear flower lover,
                </h3>

                <div className="space-y-3 font-body text-[11px] leading-[1.9] sm:space-y-4 sm:text-xs sm:leading-[2] md:text-sm">
                  {story.map((paragraph, index) => (
                    <p
                      key={paragraph}
                      className="animate-[fadeIn_0.8s_ease_forwards]"
                      style={{
                        animationDelay: `${index * 0.3}s`,
                      }}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="mt-6 sm:mt-7">
                  <p className="font-heading text-2xl italic sm:text-3xl">
                    With love,
                  </p>

                  <p className="mt-1 text-[9px] uppercase tracking-[0.25em]">
                    Lia
                  </p>
                </div>
              </article>
            </div>
          </div>
        )}
      </section>

      {/* WHERE IT ALL BEGAN */}
      <section className="mx-auto max-w-6xl px-6 pb-28 pt-12 sm:px-10 sm:pb-40 sm:pt-20">

        <div className="relative mx-auto grid max-w-5xl grid-cols-1 items-center gap-14 md:grid-cols-2 md:gap-16">

          {/* PHOTO */}
          <div className="relative w-full md:mt-10">

            {/* TITLE OVER THE PHOTO */}
            <h2 className="absolute -top-9 left-0 z-10 font-heading text-4xl font-light italic leading-[0.95] sm:-top-14 sm:text-6xl">
              Where It
              <br />
              All Began
            </h2>

            <div className="aspect-[4/5] w-full overflow-hidden bg-[#E9E1D2]">
              <Image
                src="/images/hero.jpg"
                alt="A glimpse into the world of Maison de Lia"
                width={900}
                height={1100}
                className="h-full w-full object-cover"
              />
            </div>

            <p className="mt-3 text-right text-[8px] uppercase tracking-[0.25em] text-white/50">
              Rooted in nature, made with love
            </p>
          </div>

          {/* STORY */}
          <div className="max-w-xl md:pt-16">

            <p className="mb-5 text-[9px] uppercase tracking-[0.3em] text-white/50 sm:text-[10px]">
              The story behind the flowers
            </p>

            <h3 className="mb-6 font-heading text-2xl italic sm:text-3xl">
              The beginning of a dream
            </h3>

            <div className="space-y-5 font-body text-sm leading-8 text-white/75">
              <p>
                Maison de Lia was born from a love for the quiet beauty of
                nature and the emotions flowers can express without words.
              </p>

              <p>
                From discovering the art of floral design to creating
                arrangements for meaningful celebrations, every step has
                shaped the way I see flowers today.
              </p>

              <p>
                My vision is to bring together natural textures, thoughtful
                details, and timeless elegance — creating flowers that feel
                personal, heartfelt, and uniquely yours.
              </p>
            </div>

            <p className="mt-7 font-heading text-xl italic sm:text-2xl">
              Every flower has a story.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
