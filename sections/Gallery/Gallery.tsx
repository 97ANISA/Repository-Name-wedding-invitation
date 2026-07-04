"use client";

import { useState } from "react";
import Image from "next/image";

import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";

const images = [
  "/images/gallery/1.jpg",
  "/images/gallery/2.jpg",
  "/images/gallery/3.jpg",
  "/images/gallery/4.jpg",
  "/images/gallery/5.jpg",
  "/images/gallery/6.jpeg",
  "/images/gallery/7.jpeg",
];

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const nextImage = () => {
  if (selectedIndex === null) return;

  setSelectedIndex((selectedIndex + 1) % images.length);
};

const prevImage = () => {
  if (selectedIndex === null) return;

  setSelectedIndex(
    (selectedIndex - 1 + images.length) % images.length
  );
};

  return (
    <section
      id="gallery"
      className="bg-[#F8F6F2] py-28"
    >
      <Container>
        <SectionTitle
          title="Our Gallery"
          subtitle="Momen-momen indah yang kami abadikan."
        />

        <div className="mt-16 grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-4">
          {images.map((image, index) => (
            <div
              key={index}
              onClick={() => setSelectedIndex(index)}
              className={`group relative cursor-pointer overflow-hidden rounded-3xl ${
                index === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <Image
                src={image}
                alt={`Gallery ${index + 1}`}
                fill
                sizes="(max-width:768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/0 transition-all duration-500 group-hover:bg-black/20" />
            </div>
          ))}
        </div>
      </Container>

      {selectedIndex !== null && (
        <div
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 p-8"
        >
          <div
            className="relative h-[85vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
  onClick={prevImage}
  className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-4 text-2xl text-white backdrop-blur transition hover:bg-white/40"
>
  ←
</button>

<button
  onClick={nextImage}
  className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/20 p-4 text-2xl text-white backdrop-blur transition hover:bg-white/40"
>
  →
</button>
            <Image
              src={images[selectedIndex]}
              alt="Gallery"
              fill
              sizes="100vw"
              className="object-contain"
            />

            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute right-5 top-5 rounded-full bg-white/20 px-4 py-2 text-white backdrop-blur"
            >
              ✕
            </button>
            <p className="absolute left-1/2 top-6 -translate-x-1/2 text-white">
  {selectedIndex + 1} / {images.length}
</p>
          </div>
        </div>
      )}
    </section>
  );
}