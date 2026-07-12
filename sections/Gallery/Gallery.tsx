"use client";

import { useState } from "react";
import Image from "next/image";

import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { wedding } from "@/data/wedding";

const images = wedding.gallery;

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
      className="bg-[#F8F6F2] py-28 pb-40"
    >
      <Container>
        <SectionTitle
          title="Our Gallery"
          subtitle="Momen-momen indah yang kami abadikan."
        />

        <div className="mt-16 space-y-4">
          {images.map((image, index) => (
            <div
              key={index}
              onClick={() => setSelectedIndex(index)}
              className={`
                group
                relative
                cursor-pointer
                overflow-hidden
                rounded-[32px]
                ${
                  index % 5 === 0
                    ? "h-[420px]"
                    : "h-[260px]"
                }
              `}
            >
              <Image
                src={image}
                alt={`Gallery ${index + 1}`}
                fill
                sizes="100vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

              <div className="absolute bottom-6 left-6 translate-y-4 text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="text-lg font-medium">
                  View Photo
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>

      {selectedIndex !== null && (
        <div
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/90 p-6"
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
              alt={`Gallery ${selectedIndex + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
            />

            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute right-5 top-5 rounded-full bg-white/20 px-4 py-2 text-white backdrop-blur transition hover:bg-white/40"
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