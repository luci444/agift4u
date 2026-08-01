"use client";

import { useState } from "react";
import Image from "next/image";
import Confetti from "react-confetti";
import { motion, AnimatePresence } from "framer-motion";
import { JigsawPuzzle } from "react-jigsaw-puzzle/lib";
import "react-jigsaw-puzzle/lib/jigsaw-puzzle.css";
import PinkButton from "@/components/PinkButton";

export default function PuzzlePage() {
  const [solved, setSolved] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-rose-50 via-pink-50 to-white px-6 py-16">
      {/* Background Glows */}
      <div className="absolute -left-32 top-0 h-72 w-72 rounded-full bg-pink-300/30 blur-3xl" />
      <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-rose-300/30 blur-3xl" />

      {solved && <Confetti recycle={false} numberOfPieces={300} />}

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
        <motion.h1
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center text-5xl font-bold text-pink-600"
        >
          One Last Thing ❤️
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-4 mb-10 max-w-xl text-center text-lg text-gray-600"
        >
          Before we reach the end, I have one last little challenge...
          <br />
          Put one of our favorite memories back together. ❤️
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="w-full max-w-2xl rounded-[40px] border border-pink-100 bg-white/80 p-6 shadow-2xl backdrop-blur-xl"
        >
          <JigsawPuzzle
            imageSrc="/puzzle/restaurant.jpeg"
            rows={4}
            columns={4}
            onSolved={() => {
              setTimeout(() => {
                setSolved(true);
              }, 0);
            }}
          />
        </motion.div>

        <AnimatePresence>
          {solved && (
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-14 w-full max-w-2xl text-center"
            >
              <h2 className="text-4xl font-bold text-pink-500">
                You Did It ❤️
              </h2>

              <p className="mt-4 text-lg leading-8 text-gray-600">
                Just like this picture, every piece of my life feels complete
                with you.
              </p>

              <div className="mx-auto mt-8 overflow-hidden rounded-3xl shadow-2xl">
                <Image
                  src="/puzzle/restaurant.jpeg"
                  alt="Our Favorite Memory"
                  width={900}
                  height={700}
                  className="w-full object-cover"
                />
              </div>

              <p className="mt-8 text-xl leading-9 text-gray-700">
                One of my favorite memories will always be this day with you.
                <br />
                No matter where we go or what we do, as long as I'm with you,
                I'm home.
                <br />
                ❤️
              </p>

              <div className="mt-12">
                <PinkButton href="/ending">
                  Finish My Gift ❤️
                </PinkButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}