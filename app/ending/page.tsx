import PinkButton from "@/components/PinkButton";

export default function EndingPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-20">

      <div className="max-w-2xl rounded-[40px] bg-white shadow-2xl p-10 text-center">

        <div className="text-6xl">
          ❤️
        </div>

        <h1 className="mt-6 text-5xl font-bold text-pink-600">
          Happy National Girlfriend's Day
        </h1>

        <p className="mt-8 text-xl leading-9 text-gray-700">
          Thank you for taking the time to go through
          this little gift.

          <br /><br />

          I hope it reminded you how much I love you,
          how thankful I am for you,
          and how lucky I feel every single day that
          I get to call you mine.

          <br /><br />

          I love you more than words could ever explain.

        </p>

        <h2 className="mt-12 text-3xl font-semibold text-pink-500">
          Forever & Always ❤️
        </h2>

        <p className="mt-4 text-gray-500">
          Christopher
        </p>

        <div className="mt-12">
          <PinkButton href="/">
            Read It Again ❤️
          </PinkButton>
        </div>

      </div>

    </main>
  );
}