
"use client";

import Image from "next/image";
import { useState } from "react";

export default function AboutPreview() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="overflow-hidden bg-[#0B0B3B] text-white">

      {/* LETTER SECTION */}
      <section className="mx-auto max-w-6xl px-5 pb-24 pt-20 sm:px-8 sm:pb-32 sm:pt-28">

        {/* TITLE */}
        <div className="mb-10 text-center sm:mb-14">
          <p className="mb-3 text-[9px] uppercase tracking-[0.35em] text-white/55 sm:text-[10px]">
            A floral Atelier
          </p>

          <h2 className="font-heading text-3xl font-light sm:text-5xl md:text-6xl">
            A letter from Maison De Lia
          </h2>

          <p className="mt-4 font-body text-xs tracking-wide text-white/60 sm:text-sm">
            A little introduction, from my heart to yours.
          </p>
        </div>

        {/* CLOSED ENVELOPE */}
        {!isOpen && (
          <div className="mx-auto flex min-h-[400px] w-full max-w-[800px] items-center justify-center animate-[fadeIn_0.7s_ease] sm:min-h-[550px]">
            <div className="relative w-full">
              <Image
                src="/images/letterclose.png"
                alt="A sealed letter from Maison de Lia"
                width={1200}
                height={900}
                priority
                className="h-auto w-full"
              />

              {/* WAX SEAL */}
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="Open Lia's letter"
                className="absolute left-1/2 top-[65%] z-20 flex aspect-square w-[42%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-transform duration-500 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              >
                <span className="relative block h-[46%] w-[46%]">
                  <Image
                    src="/images/wax-logo.png"
                    alt=""
                    fill
                    sizes="200px"
                    className="object-contain"
                  />
                </span>
              </button>
            </div>
          </div>
        )}

        {/* OPEN LETTER */}
        {isOpen && (
          <div className="mx-auto max-w-[850px] animate-[fadeIn_0.8s_ease]">
            <div className="relative flex flex-col items-center sm:min-h-[560px] sm:block">

              {/* POLAROID PHOTO */}
              <div className="relative z-10 w-[68%] max-w-[260px] -rotate-6 sm:absolute sm:left-[-5%] sm:top-[10%] sm:w-[55%] sm:max-w-[530px]">
                <Image
                  src="/images/polaroid.png"
                  alt="A Polaroid memory from Lia"
                  width={600}
                  height={750}
                  className="h-auto w-full drop-shadow-2xl"
                />
              </div>

              {/* HANDWRITTEN LETTER IMAGE */}
              <div className="relative z-20 mt-[-35px] w-[90%] max-w-[360px] rotate-[1deg] drop-shadow-2xl sm:absolute sm:left-[50%] sm:top-[5%] sm:mt-0 sm:w-[62%] sm:max-w-none">
                <img
                  src="/images/letter.png"
                  alt="A handwritten letter from Lia"
                  className="block h-auto w-full"
                />
              </div>

            </div>
          </div>
        )}
      </section>

      {/* WHERE IT ALL BEGAN */}
      <section className="mx-auto max-w-6xl px-6 pb-28 pt-12 sm:px-10 sm:pb-40 sm:pt-20">
        <div className="relative mx-auto grid max-w-5xl grid-cols-1 items-center gap-14 md:grid-cols-2 md:gap-16">

          {/* PHOTO */}
          <div className="relative w-full md:mt-10">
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
              Inspired by nature, shaped by artistry
            </p>
          </div>

          {/* STORY */}
          <div className="max-w-xl md:pt-16">
            <p className="mb-5 text-[9px] uppercase tracking-[0.3em] text-white/50 sm:text-[10px]">
              Our philosophy & inspiration
            </p>

            <h3 className="mb-6 font-heading text-2xl italic sm:text-3xl">
              Where nature meets artistry
            </h3>

            <div className="space-y-5 font-body text-sm leading-8 text-white/75">
              <p>
                There is something extraordinary about flowers — their
                natural imperfections, their fleeting beauty, and the way
                each bloom holds its own character.
              </p>

              <p>
                At Maison de Lia, we find inspiration in these little
                details. The softness of a petal, the movement of a stem,
                the harmony of colours and textures. Each becomes part of
                a creative process where nature and artistry come together.
              </p>

              <p>
                We believe floral design is more than arranging flowers.
                It is about creating an atmosphere, capturing a feeling,
                and adding beauty to the moments that matter.
              </p>

              <p>
                Whether marking a special occasion or simply bringing
                beauty into everyday life, we hope each creation leaves
                something meaningful behind.
              </p>
            </div>

            <p className="mt-7 font-heading text-xl italic sm:text-2xl">
              Let flowers speak what words cannot.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
