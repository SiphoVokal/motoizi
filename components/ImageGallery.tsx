"use client";

import Image from "next/image";
import { useState } from "react";
import CarPlaceholder from "./CarPlaceholder";

type Props = {
  images: string[];
  name: string; // used for the alt text, e.g. "2019 Toyota Hilux"
};

export default function ImageGallery({ images, name }: Props) {
  const [selected, setSelected] = useState(0);

  // No photos yet: show the placeholder
  if (images.length === 0) {
    return (
      <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-xl bg-accent-50 text-accent-500">
        <CarPlaceholder size={96} />
        <p className="text-sm text-gray-500">No photos yet</p>
      </div>
    );
  }

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100">
        <Image
          src={images[selected]}
          alt={`${name}, photo ${selected + 1} of ${images.length}`}
          fill
          priority
          sizes="(min-width: 1024px) 700px, 100vw"
          className="object-cover"
        />
      </div>

      {images.length > 1 && (
        <ul className="mt-3 flex gap-2 overflow-x-auto">
          {images.map((src, index) => (
            <li key={src} className="shrink-0">
              <button
                type="button"
                onClick={() => setSelected(index)}
                aria-label={`Show photo ${index + 1}`}
                aria-current={index === selected}
                className={`relative block h-16 w-24 overflow-hidden rounded-lg border-2 ${
                  index === selected ? "border-accent-600" : "border-transparent"
                }`}
              >
                <Image src={src} alt="" fill sizes="96px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
