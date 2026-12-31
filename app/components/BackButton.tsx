
"use client";

import { useRouter } from "next/navigation";

export default function BackButton({
  light = false,
}: {
  light?: boolean;
}) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      aria-label="Go back"
      className={`inline-flex items-center justify-center font-body text-[42px] leading-none transition-transform duration-300 hover:-translate-x-1 ${
        light ? "text-[#F8F3E7]" : "text-[#0B0B3B]"
      }`}
    >
      ‹
    </button>
  );
}
