
"use client";

import { useEffect, useState } from "react";

export default function NewsletterPopup() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    const dismissedUntil = localStorage.getItem("newsletter-dismissed");

    if (dismissedUntil && Date.now() < Number(dismissedUntil)) {
      return;
    }

    const timer = setTimeout(() => {
      setVisible(true);
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setVisible(false);
    localStorage.setItem(
      "newsletter-dismissed",
      String(Date.now() + 7 * 24 * 60 * 60 * 1000)
    );
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Chưa kết nối Mailchimp nên email chưa được lưu.
    setVisible(false);
    closePopup();
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 px-5">
      <div className="relative w-full max-w-[460px] border border-[#D8CBB7] bg-[#F8F3E7] px-8 py-10 shadow-2xl sm:px-12 sm:py-12">

        <button
          onClick={closePopup}
          aria-label="Close newsletter popup"
          className="absolute right-5 top-4 text-2xl text-[#0B0B3B] transition hover:opacity-50"
        >
          ×
        </button>

        <p className="mb-5 text-center text-[10px] tracking-[0.25em] text-[#A58A5E]">
          MAISON DE LIA · NEWSLETTER
        </p>

        <h2 className="mb-4 text-center font-serif text-4xl text-[#0B0B3B]">
          Stay in Bloom.
        </h2>

        <p className="mx-auto mb-8 max-w-[330px] text-center text-sm leading-7 text-[#55516A]">
          Be the first to hear about seasonal flowers, exclusive offers,
          upcoming workshops and special events.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="mb-5 w-full border-b border-[#B7A17D] bg-transparent px-2 py-3 text-sm text-[#0B0B3B] outline-none placeholder:text-[#999]"
          />

          <button
            type="submit"
            className="w-full bg-[#0B0B3B] py-4 text-[11px] tracking-[0.18em] text-white transition hover:bg-[#A58A5E]"
          >
            JOIN OUR MAILING LIST
          </button>
        </form>

        <p className="mt-6 text-center text-[10px] tracking-wide text-[#888]">
          A little beauty, delivered to your inbox.
        </p>
      </div>
    </div>
  );
}
