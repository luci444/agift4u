import PinkButton from "@/components/PinkButton";
import ReasonBook from "@/components/ReasonBook";

export default function ReasonsPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-rose-50 via-pink-50 to-white px-6 py-20">
      {/* Background Glow */}
      <div className="absolute -left-32 top-0 h-72 w-72 rounded-full bg-pink-300/30 blur-3xl" />
      <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-rose-300/30 blur-3xl" />

      <div className="relative mx-auto w-full max-w-5xl">
        <div className="text-center">
          <p className="font-semibold uppercase tracking-[0.3em] text-pink-500">
            A Little Reminder
          </p>

          <h1 className="mt-4 text-5xl font-bold text-pink-600 md:text-6xl">
            50 Reasons I Love You ❤️
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            There are thousands of reasons I love you, but these are fifty that
            came straight from my heart.
          </p>
        </div>

        <div className="mt-14">
          <ReasonBook />
        </div>

        <div className="mt-12 text-center">
          <p className="mb-6 text-gray-500">
            Ready to look back at some of our favorite memories?
          </p>

          <PinkButton href="/gallery">
            Continue to Our Gallery ❤️
          </PinkButton>
        </div>
      </div>
    </main>
  );
}