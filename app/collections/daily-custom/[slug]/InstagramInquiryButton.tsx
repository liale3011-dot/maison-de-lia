
"use client";

import { useState } from "react";

type Props = {
  productTitle: string;
};

export default function InstagramInquiryButton({
  productTitle,
}: Props) {
  const [status, setStatus] = useState("");

  const handleClick = async () => {
    // Open Instagram immediately from the user's click
    window.open(
      "https://ig.me/m/maisonde.lia",
      "_blank",
      "noopener,noreferrer"
    );

    const message = `Hi! I'm interested in the ${productTitle}. I'd love to know more about ordering.`;

    try {
      await navigator.clipboard.writeText(message);
      setStatus("Message copied! Paste it in Instagram DM.");
    } catch {
      setStatus(
        "Instagram opened. Please type the product name in your message."
      );
    }
  };

  return (
    <div className="mt-10">
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex w-fit items-center justify-center border border-[#0B0B3B] bg-[#F8F3E7] px-9 py-4 text-[9px] uppercase tracking-[0.2em] text-[#0B0B3B] transition-colors duration-300 hover:bg-[#0B0B3B] hover:text-[#F8F3E7]"
      >
        INQUIRE ON INSTAGRAM ↗
      </button>

      {status && (
        <p className="mt-3 text-[10px] leading-6 text-[#55516A]">
          {status}
        </p>
      )}
    </div>
  );
}
