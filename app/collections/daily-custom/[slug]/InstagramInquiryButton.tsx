
"use client";

type Props = {
  productTitle: string;
};

export default function InstagramInquiryButton({
  productTitle,
}: Props) {
  const handleClick = () => {
    window.open(
      "https://ig.me/m/maisonde.lia",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="mt-10">
      <button
        type="button"
        onClick={handleClick}
        aria-label={`Inquire about ${productTitle} on Instagram`}
        className="inline-flex w-fit items-center justify-center border border-[#0B0B3B] bg-[#F8F3E7] px-9 py-4 text-[9px] uppercase tracking-[0.2em] text-[#0B0B3B] transition-colors duration-300 hover:bg-[#0B0B3B] hover:text-[#F8F3E7]"
      >
        INQUIRE ON INSTAGRAM
      </button>
    </div>
  );
}
