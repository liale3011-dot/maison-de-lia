
    "use client";

    import Image from "next/image";
    import { FormEvent } from "react";

    const contactPhone = "+1 437 665 0214";
    const contactEmail = "contact@maisondeliafloral.com";

    export default function ContactSection() {
    const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const data = new FormData(e.currentTarget);
        const email = data.get("email");

        const subject = encodeURIComponent(
        "Maison de Lia Newsletter Subscription"
        );

        const body = encodeURIComponent(
        `Please add this email to the Maison de Lia mailing list:\n${email}`
        );

        window.location.href =
        `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    };

    return (
        <section id="contact" className="scroll-mt-24">

        {/* CONTACT INFORMATION */}
        <div className="bg-[#F8F3E7] px-8 py-20 text-[#0B0B3B] md:px-16 lg:px-24 md:py-24">
            <div className="mx-auto max-w-7xl">

            <h2 className="font-heading text-5xl md:text-6xl">
                Contact Us
            </h2>

            <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">

                <div>
                <p className="mb-4 text-[10px] uppercase tracking-[0.25em] text-[#A58A5E]">
                    CALL US
                </p>
                <a
                    href={`tel:${contactPhone.replace(/\s/g, "")}`}
                    className="text-base transition-opacity hover:opacity-60"
                >
                    {contactPhone}
                </a>
                </div>

                <div>
                <p className="mb-4 text-[10px] uppercase tracking-[0.25em] text-[#A58A5E]">
                    EMAIL
                </p>
                <a
                    href={`mailto:${contactEmail}`}
                    className="text-base underline underline-offset-4 transition-opacity hover:opacity-60"
                >
                    {contactEmail}
                </a>
                </div>

                <div>
                <p className="mb-4 text-[10px] uppercase tracking-[0.25em] text-[#A58A5E]">
                    LOCATION
                </p>
                <p className="text-base">
                    Toronto, Canada
                </p>
                </div>

            </div>
            </div>
        </div>

        {/* NEWSLETTER - FLORAL BACKGROUND */}
        <div className="relative isolate overflow-hidden px-6 py-24 text-center text-[#F8F3E7] md:py-36">

            {/* BACKGROUND IMAGE */}
            <div className="absolute inset-0 -z-20">
            <Image
                src="/images/images/hand-tied-bouquet.jpg"
                alt="Maison de Lia floral arrangement"
                fill
                sizes="100vw"
                className="object-cover object-center"
            />
            </div>

            {/* DARK OVERLAY */}
            <div className="absolute inset-0 -z-10 bg-[#08091D]/55" />

            <div className="relative mx-auto max-w-3xl">

            <p className="mb-7 text-[10px] uppercase tracking-[0.3em] text-[#D5C09A]">
                NOTES FROM OUR FLORAL STUDIO
            </p>

            <h2 className="font-heading text-4xl leading-tight md:text-6xl">
                Subscribe to our emails.
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#F8F3E7]/90">
                Be the first to discover new collections,
                seasonal flowers and special updates from Maison de Lia.
            </p>

            <form
                onSubmit={handleSubscribe}
                className="mx-auto mt-10 max-w-2xl"
            >
                <div className="flex items-center rounded-full border border-[#F8F3E7]/80 px-6 py-2">
                <input
                    type="email"
                    name="email"
                    required
                    placeholder="Email address"
                    className="min-w-0 flex-1 bg-transparent py-3 text-sm text-[#F8F3E7] outline-none placeholder:text-[#F8F3E7]/70"
                />

                <button
                    type="submit"
                    aria-label="Subscribe"
                    className="ml-3 text-xl transition-transform hover:translate-x-1"
                >
                    →
                </button>
                </div>
            </form>

            </div>
        </div>

        {/* FOOTER - NAVY */}
        <footer className="bg-[#0B0B3B] px-6 py-8 text-[#F8F3E7] md:px-12">

            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">

            <a
                href="/"
                className="font-heading text-2xl tracking-[0.12em]"
            >
                Maison de Lia
            </a>

            <nav className="flex flex-wrap justify-center gap-6 text-[9px] uppercase tracking-[0.18em]">
                <a href="/" className="transition-opacity hover:opacity-50">Home</a>
                <a href="/collections" className="transition-opacity hover:opacity-50">Collections</a>
                <a href="#contact" className="transition-opacity hover:opacity-50">Contact</a>
            </nav>

            <p className="text-[9px] tracking-[0.12em] text-[#F8F3E7]/60">
                © 2026 Maison de Lia
            </p>

            </div>
        </footer>

        </section>
    );
    }
