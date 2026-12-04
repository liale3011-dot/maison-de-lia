
"use client";

import Navbar from "../components/Navbar";

const contactEmail = "YOUR_EMAIL@example.com";

export default function ContactPage() {
  function handleContactSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const message = formData.get("message");

    const subject = encodeURIComponent(
      `Website Inquiry - ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\nMessage:\n${message}`
    );

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  }

  function handleSubscribe(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const email = formData.get("email");

    const subject = encodeURIComponent("Newsletter Subscription");
    const body = encodeURIComponent(
      `Please add this email to the Maison de Lia newsletter:\n${email}`
    );

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  }

  return (
    <main className="min-h-screen bg-[#F8F3E7] text-[#0B0B3B]">
      <Navbar />

      {/* CONTACT SECTION */}
      <section className="px-6 pb-24 pt-36 sm:pt-40">
        <div className="mx-auto max-w-3xl">

          <div className="mb-12 text-center">
            <p className="mb-4 text-[10px] uppercase tracking-[0.35em] text-[#A58A5E]">
              Maison de Lia · Toronto
            </p>

            <h1 className="font-heading text-5xl font-light sm:text-6xl md:text-7xl">
              Contact Us
            </h1>

            <p className="mx-auto mt-7 max-w-xl font-body text-sm leading-7 text-[#55516A]">
              Have a wedding, event, or floral project in mind?
              We would love to hear from you. Tell us a little
              about your vision and let’s create something
              beautiful together.
            </p>

            <p className="mt-5 text-xs leading-6 text-[#55516A]">
              For general inquiries, please email us at{" "}
              <a
                href={`mailto:${contactEmail}`}
                className="underline underline-offset-4"
              >
                {contactEmail}
              </a>
            </p>
          </div>

          {/* CONTACT FORM */}
          <form
            onSubmit={handleContactSubmit}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                name="name"
                placeholder="Name"
                required
                className="h-14 w-full border border-[#0B0B3B]/15 bg-white/60 px-5 text-sm outline-none transition focus:border-[#0B0B3B]"
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                className="h-14 w-full border border-[#0B0B3B]/15 bg-white/60 px-5 text-sm outline-none transition focus:border-[#0B0B3B]"
              />
            </div>

            <input
              type="tel"
              name="phone"
              placeholder="Phone (optional)"
              className="h-14 w-full border border-[#0B0B3B]/15 bg-white/60 px-5 text-sm outline-none transition focus:border-[#0B0B3B]"
            />

            <textarea
              name="message"
              placeholder="Tell us about your inquiry..."
              required
              rows={7}
              className="w-full resize-y border border-[#0B0B3B]/15 bg-white/60 px-5 py-5 text-sm outline-none transition focus:border-[#0B0B3B]"
            />

            <button
              type="submit"
              className="mt-3 bg-[#0B0B3B] px-10 py-4 text-[10px] uppercase tracking-[0.2em] text-[#F8F3E7] transition-colors duration-300 hover:bg-[#A58A5E]"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* NEWSLETTER & FOOTER */}
      <footer className="bg-[#0B0B3B] px-6 pb-10 pt-16 text-[#F8F3E7] sm:pt-20">

        <div className="mx-auto max-w-4xl text-center">

          <div className="mb-7 flex justify-center gap-6 text-xs">
            <a
              href="https://www.instagram.com/maisonde.lia/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-60"
            >
              Instagram
            </a>

            <span className="text-white/30">·</span>

            <a
              href="mailto:YOUR_EMAIL@example.com"
              className="transition-opacity hover:opacity-60"
            >
              Email
            </a>
          </div>

          <p className="mb-4 text-[9px] uppercase tracking-[0.35em] text-[#A58A5E]">
            Stay in Bloom
          </p>

          <h2 className="font-heading text-4xl font-light sm:text-5xl md:text-6xl">
            Subscribe to our emails
          </h2>

          <p className="mt-5 font-body text-sm text-white/60">
            Be the first to discover new collections,
            floral stories, and special offers.
          </p>

          <form
            onSubmit={handleSubscribe}
            className="mx-auto mt-8 flex max-w-xl items-center border-b border-white/50 pb-3"
          >
            <input
              type="email"
              name="email"
              placeholder="Your email address"
              required
              className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/50"
            />

            <button
              type="submit"
              aria-label="Subscribe"
              className="ml-4 text-2xl transition-transform hover:translate-x-1"
            >
              →
            </button>
          </form>
        </div>

        {/* FOOTER LINKS */}
        <div className="mx-auto mt-20 flex max-w-7xl flex-col items-center justify-between gap-7 border-t border-white/15 pt-8 text-[9px] uppercase tracking-[0.2em] sm:flex-row">

          <p className="font-heading text-lg normal-case tracking-[0.1em]">
            Maison de Lia
          </p>

          <nav className="flex flex-wrap justify-center gap-6">
            <a href="/" className="transition-opacity hover:opacity-60">
              Home
            </a>

            <a href="/collections" className="transition-opacity hover:opacity-60">
              Collections
            </a>

            <a href="/workshops" className="transition-opacity hover:opacity-60">
              Workshops
            </a>

            <a href="/floral-academy" className="transition-opacity hover:opacity-60">
              Academy
            </a>

            <a href="/contact" className="transition-opacity hover:opacity-60">
              Contact
            </a>
          </nav>

          <p className="text-white/45">
            © 2026 Maison de Lia
          </p>
        </div>
      </footer>
    </main>
  );
}
