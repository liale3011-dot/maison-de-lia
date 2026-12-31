
"use client";

import { useState } from "react";

type Props = {
  images: string[];
  title: string;
};

export default function ProductGallery({ images, title }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const previousImage = () => {
    setCurrentIndex((current) =>
      current === 0 ? images.length - 1 : current - 1
    );
  };

  const nextImage = () => {
    setCurrentIndex((current) =>
      current === images.length - 1 ? 0 : current + 1
    );
  };

  if (!images.length) return null;

  return (
    <div className="relative">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#E9E3D8]">
        <img
          src={images[currentIndex]}
          alt={`${title} - Image ${currentIndex + 1}`}
          className="h-full w-full object-cover"
        />

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={previousImage}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#F8F3E7]/85 text-[#0B0B3B] shadow-sm transition hover:bg-[#F8F3E7]"
            >
              <span className="text-2xl leading-none">‹</span>
            </button>

            <button
              type="button"
              onClick={nextImage}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#F8F3E7]/85 text-[#0B0B3B] shadow-sm transition hover:bg-[#F8F3E7]"
            >
              <span className="text-2xl leading-none">›</span>
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-[#0B0B3B]/65 px-4 py-2 text-[10px] tracking-widest text-[#F8F3E7]">
              {currentIndex + 1} / {images.length}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
