"use client";

import PinkButton from "@/components/PinkButton";
import { motion } from "framer-motion";

const songs = [
  {
    title: "Hayami Hana",
    artist: "Rauw Alejandro",
    color: "from-pink-400 to-rose-500",
    embed: "https://open.spotify.com/embed/track/1G7dT2vBltjqflkUEHwRoX",
    link: "https://open.spotify.com/track/1G7dT2vBltjqflkUEHwRoX",
    note: "A song that always reminds me of us."
  },
  {
    title: "Carita Linda",
    artist: "Rauw Alejandro",
    color: "from-purple-400 to-pink-500",
    embed: "https://open.spotify.com/embed/track/5u5gkOBTv48cpXVMqkPkpK",
    link: "https://open.spotify.com/track/5u5gkOBTv48cpXVMqkPkpK",
    note: "One of my favorite memories every time it plays."
  },
  {
    title: "Todo de Ti",
    artist: "Rauw Alejandro",
    color: "from-cyan-400 to-blue-500",
    embed: "https://open.spotify.com/embed/track/3rdAz1fbUfZxYgaCviYhRo",
    link: "https://open.spotify.com/track/3rdAz1fbUfZxYgaCviYhRo",
    note: "Pure happiness wrapped into a song."
  },
  {
    title: "Amor de Nuevo",
    artist: "Rauw Alejandro",
    color: "from-red-400 to-pink-500",
    embed: "https://open.spotify.com/embed/track/4jjFjbqCTkaN1mGb0BMYl2",
    link: "https://open.spotify.com/track/4jjFjbqCTkaN1mGb0BMYl2",
    note: "A reminder that every chapter with you is my favorite."
  },
];

export default function SongsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-50 via-pink-50 to-white px-6 py-16">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{opacity:0,y:30}}
          animate={{opacity:1,y:0}}
          transition={{duration:0.7}}
          className="text-center"
        >
          <h1 className="text-5xl font-bold text-rose-600">The Soundtrack of Us ❤️</h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
            Every one of these songs reminds me of a different part of our story.
            Press play and relive our memories.
          </p>
        </motion.div>

        <div className="mt-14 space-y-8">
          {songs.map((song, index) => (
            <motion.section
              key={song.title}
              initial={{opacity:0,y:40}}
              whileInView={{opacity:1,y:0}}
              viewport={{once:true}}
              transition={{delay:index*0.12,duration:0.55}}
              className="rounded-3xl border border-white/60 bg-white/70 p-6 shadow-2xl backdrop-blur-xl"
            >
              <div className="mb-5 flex items-center gap-4">
                <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${song.color} text-3xl text-white shadow-lg`}>
                  🎵
                </div>

                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-800">{song.title}</h2>
                  <p className="text-gray-500">{song.artist}</p>
                </div>

                <a
                  href={song.link}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[#1DB954] px-5 py-2 font-semibold text-white transition hover:scale-105"
                >
                  Spotify
                </a>
              </div>

              <p className="mb-5 text-gray-600">{song.note}</p>

              <iframe
                src={song.embed}
                width="100%"
                height="152"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                className="overflow-hidden rounded-2xl border-0"
              />
            </motion.section>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <PinkButton href="/timer">
            Continue ❤️
          </PinkButton>
        </div>
      </div>
    </main>
  );
}