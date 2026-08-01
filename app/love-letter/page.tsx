import PinkButton from "@/components/PinkButton";

export default function LoveLetterPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-50 via-pink-50 to-white flex items-center justify-center px-6 py-20">

      <div className="max-w-3xl rounded-[40px] bg-white shadow-2xl p-12 border border-pink-100">

        <p className="text-center text-pink-500 font-semibold tracking-widest uppercase">
          Happy National Girlfriend's Day ❤️
        </p>

        <h1 className="mt-4 text-center text-5xl font-bold text-pink-600">
          To My Beautiful Princess
        </h1>

        <div className="mt-10 space-y-8 text-lg leading-9 text-gray-700">

          <p>
            hey princess i know we haven’t been the best recently but i wanted
            to make you something special that will hopefully show you how much
            i love you i hope i got close but anyway i love you so much my love
            and i cant wait to live out the rest of my life with you i promise i
            will try to change and be better and try to trust you more cause u
            mean the world to me your the greatest thing thats ever happened to
            me and you make me feel so happy your love makes me feel so full and
            i really just love you so much and i hope you can begin to be more
            honest with me cause i really want us to work out i love you
            mostest ❤️
          </p>

          <p>
            happy national girlfriend's day my beautiful princess. thank you
            for loving me, putting up with me, and making every day better just
            by being in it. i hope this little website shows even a tiny bit of
            how much you mean to me. no matter what we've been through, i choose
            you every single day, and i'll keep choosing you for the rest of my
            life. i love you more than words could ever explain. ❤️
          </p>

        </div>

        <div className="mt-14 border-t border-pink-100 pt-8">

          <p className="text-lg text-gray-600">
            Forever & Always,
          </p>

          <h2
            className="mt-2 text-4xl text-pink-500"
            style={{ fontFamily: "cursive" }}
          >
            Christopher ❤️
          </h2>

        </div>

        <div className="mt-12 flex justify-center">
          <PinkButton href="/reasons">
            Continue ❤️
          </PinkButton>
        </div>

      </div>

    </main>
  );
}