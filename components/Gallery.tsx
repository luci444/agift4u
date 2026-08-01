"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
};

interface GalleryProps {
  images: GalleryImage[];
}

export default function Gallery({ images }: GalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const openImage = (index: number) => {
    setSelectedIndex(index);
    document.body.style.overflow = "hidden";
  };

  const closeImage = () => {
    setSelectedIndex(null);
    document.body.style.overflow = "";
  };

  const previousImage = () => {
    if (selectedIndex === null) return;
    setSelectedIndex(
      selectedIndex === 0 ? images.length - 1 : selectedIndex - 1
    );
  };

  const nextImage = () => {
    if (selectedIndex === null) return;
    setSelectedIndex(
      selectedIndex === images.length - 1 ? 0 : selectedIndex + 1
    );
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;

      if (e.key === "Escape") closeImage();
      if (e.key === "ArrowLeft") previousImage();
      if (e.key === "ArrowRight") nextImage();
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [selectedIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (
      touchStartX.current === null ||
      touchEndX.current === null
    )
      return;

    const distance = touchStartX.current - touchEndX.current;

    if (distance > 60) nextImage();
    if (distance < -60) previousImage();

    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-rose-950 via-black to-black px-5 py-16">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <h1 className="mb-4 text-5xl font-bold text-white">
            Our Memories ❤️
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-rose-200">
            Every picture tells a little piece of our story.
          </p>
        </motion.div>

        {/* Masonry */}
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4">
          {images.map((image, index) => (
            <motion.div
              key={image.src}
              layout
              whileHover={{
                y: -6,
                scale: 1.02,
              }}
              transition={{ duration: 0.25 }}
              className="mb-5 break-inside-avoid"
            >
              <button
                onClick={() => openImage(index)}
                className="group w-full overflow-hidden rounded-3xl bg-white/5 backdrop-blur-md transition"
              >
                <div className="relative overflow-hidden rounded-3xl">
                  <Image
                    src={image.src}
alt={image.alt || image.caption || `Memory ${index + 1}`}                    width={900}
                    height={1200}
                    className="h-auto w-full transition duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
                </div>

                <div className="px-4 py-4">
                  <p className="text-sm text-rose-100">
                    {image.caption}
                  </p>
                </div>
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <Link
            href="/songs"
            className="inline-flex rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-10 py-4 text-lg font-semibold text-white shadow-xl transition hover:scale-105 hover:shadow-pink-500/40"
          >
            Continue ❤️
          </Link>
        </motion.div>
      </div>

      {/* Lightbox */}

      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeImage}
          >
            {/* Close */}

            <button
              onClick={closeImage}
              className="absolute right-5 top-5 z-50 rounded-full bg-white/10 p-3 text-3xl text-white backdrop-blur hover:bg-white/20"
            >
              ✕
            </button>

            {/* Previous */}

            <button
              onClick={(e) => {
                e.stopPropagation();
                previousImage();
              }}
              className="absolute left-4 z-50 rounded-full bg-white/10 p-4 text-3xl text-white backdrop-blur transition hover:bg-white/20"
            >
              ‹
            </button>

            {/* Next */}

            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-4 z-50 rounded-full bg-white/10 p-4 text-3xl text-white backdrop-blur transition hover:bg-white/20"
            >
              ›
            </button>

            <motion.div
              key={selectedIndex}
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                scale: 0.95,
              }}
              transition={{
                duration: 0.25,
              }}
              onClick={(e) => e.stopPropagation()}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className="mx-auto flex w-full max-w-6xl flex-col items-center px-6"
            >
              <div className="relative max-h-[82vh] w-full">
                <Image
                  src={images[selectedIndex].src}
alt={
  images[selectedIndex].alt ||
  images[selectedIndex].caption ||
  `Memory ${selectedIndex + 1}`
}                  width={1600}
                  height={2000}
                  priority
                  className="mx-auto max-h-[82vh] w-auto rounded-3xl object-contain shadow-2xl"
                />
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6 text-center"
              >
                <p className="text-lg font-medium text-white">
                  {images[selectedIndex].caption}
                </p>

                <p className="mt-2 text-sm text-gray-400">
                  {selectedIndex + 1} / {images.length}
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}