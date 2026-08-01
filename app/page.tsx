import PinkButton from "@/components/PinkButton";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-pink-100 via-rose-50 to-white flex items-center justify-center px-6">

      {/* Background glow */}
      <div className="absolute top-20 h-72 w-72 rounded-full bg-pink-300/30 blur-3xl" />
      <div className="absolute bottom-10 right-0 h-72 w-72 rounded-full bg-rose-200/30 blur-3xl" />

      <div className="relative max-w-xl text-center">

        <div className="text-6xl mb-6 animate-pulse">
          ❤️
        </div>

        <h2 className="text-pink-500 font-semibold tracking-[0.35em] uppercase">
          Happy National Girlfriend's Day
        </h2>

        <h1 className="mt-6 text-6xl font-extrabold leading-tight text-pink-600">
          Hi Princess
        </h1>

        <p className="mt-8 text-xl leading-9 text-gray-700">
          I didn't want to buy you another ordinary gift.
        </p>

        <p className="mt-4 text-lg leading-8 text-gray-600">
          So I built something that tells our story.
          Every page is a memory.
          Every click is another reason why I love you.
        </p>

        <div className="mt-12">
          <PinkButton href="/password">
            Begin Our Story ❤️
          </PinkButton>
        </div>

        <p className="mt-8 text-sm text-gray-400 italic">
          Made with love, just for Amanda.
        </p>

      </div>

    </main>
  );
}