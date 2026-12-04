
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Cursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [light, setLight] = useState(true);

  useEffect(() => {
    // Keep the normal mouse cursor visible
    document.body.style.cursor = "auto";

    const moveCursor = (e: MouseEvent) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });

      const element = document
        .elementFromPoint(e.clientX, e.clientY)
        ?.closest("[data-cursor]");

      if (element) {
        setLight(element.getAttribute("data-cursor") === "light");
      }
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.body.style.cursor = "";
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999]"
      style={{
        transform: `translate(${position.x - 18}px, ${position.y - 18}px)`,
      }}
    >
      <div
        className={`flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 ${
          light
            ? "border border-white/30 bg-white/10"
            : "border border-[#0B0B3B]/10 bg-[#F8F3E7]/30"
        }`}
      >
        <Image
          src={
            light
              ? "/logo/cursor-logo-white.png"
              : "/logo/cursor-logo-navy.png"
          }
          alt=""
          width={32}
          height={32}
          className="h-auto w-8 object-contain"
        />
      </div>
    </div>
  );
}
