"use client";

import { useState } from "react";

const reasons = [
  "I love how cute you are when you're upset.",
  "I love how you suck at Roblox.",
  "I love how much you love me.",
  "I love your kisses.",
  "I love your smile.",
  "I love how you randomly break out into dance.",
  "I love how you think you can sing.",
  "I love your laugh.",
  "I love your eyes.",
  "I love the way you look at me.",
  "I love your hugs.",
  "I love holding your hand.",
  "I love cuddling with you.",
  "I love your hair.",
  "I love how pretty you are without even trying.",
  "I love that you're my best friend.",
  "I love spending time with you.",
  "I love making you laugh.",
  "I love hearing your voice.",
  "I love how your eyes light up when you're happy.",
  "I love calling you baby.",
  "I love calling you princess.",
  "I love how happy Mongolian beef makes you.",
  "I love how excited you get when it's your favorite food.",
  "I love hearing you laugh until you can't breathe.",
  "I love when you look at me and smile for no reason.",
  "I love the way you make me feel loved.",
  "I love every hug you give me.",
  "I love when you get excited to see me.",
  "I love our late-night conversations.",
  "I love that I can tell you anything.",
  "I love every memory we've made together.",
  "I love the little life we're building together.",
  "I love seeing you dressed up.",
  "I love seeing you in comfy clothes.",
  "I love how gorgeous you are without even trying.",
  "I love hearing you say my name.",
  "I love how you make my bad days better.",
  "I love how caring you are.",
  "I love how lucky I am to have you.",
  "I love watching you cheer.",
  "I love how dedicated you are to cheer.",
  "I love how hard you work.",
  "I love seeing you in your cheer uniform.",
  "I love how confident you look when you perform.",
  "I love how passionate you are about cheer.",
  "I love how you never give up.",
  "I love how proud I am to call you my girlfriend.",
  "I love cheering for my favorite cheerleader.",
  "I love seeing you do what you love."
];

export default function ReasonBook() {
  const [page, setPage] = useState(0);

  const previous = () => {
    if (page > 0) setPage(page - 1);
  };

  const next = () => {
    if (page < reasons.length - 1) setPage(page + 1);
  };

  return (
    <div className="mx-auto w-full max-w-xl">

      <div className="rounded-[35px] bg-white shadow-2xl p-10 text-center">

        <p className="text-pink-500 font-semibold">
          Reason {page + 1} of {reasons.length}
        </p>

        <div className="mt-10 min-h-[180px] flex items-center justify-center">

          <h2 className="text-3xl font-semibold leading-relaxed text-gray-700">
            {reasons[page]}
          </h2>

        </div>

        <div className="mt-10 flex justify-between">

          <button
            onClick={previous}
            disabled={page === 0}
            className="rounded-full bg-gray-200 px-6 py-3 disabled:opacity-40"
          >
            Previous
          </button>

          <button
            onClick={next}
            disabled={page === reasons.length - 1}
            className="rounded-full bg-pink-500 px-6 py-3 text-white disabled:opacity-40"
          >
            Next
          </button>

        </div>

      </div>

    </div>
  );
}