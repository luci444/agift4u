"use client";

import { useEffect, useState } from "react";
import PinkButton from "@/components/PinkButton";

export default function TimerPage() {
  const startDate = new Date("2026-06-13T18:29:00");

  const [time, setTime] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();

      let years = now.getFullYear() - startDate.getFullYear();
      let months = now.getMonth() - startDate.getMonth();
      let days = now.getDate() - startDate.getDate();
      let hours = now.getHours() - startDate.getHours();
      let minutes = now.getMinutes() - startDate.getMinutes();
      let seconds = now.getSeconds() - startDate.getSeconds();

      if (seconds < 0) {
        seconds += 60;
        minutes--;
      }

      if (minutes < 0) {
        minutes += 60;
        hours--;
      }

      if (hours < 0) {
        hours += 24;
        days--;
      }

      if (days < 0) {
        const previousMonth = new Date(
          now.getFullYear(),
          now.getMonth(),
          0
        ).getDate();

        days += previousMonth;
        months--;
      }

      if (months < 0) {
        months += 12;
        years--;
      }

      setTime({
        years: Math.max(0, years),
        months: Math.max(0, months),
        days: Math.max(0, days),
        hours: Math.max(0, hours),
        minutes: Math.max(0, minutes),
        seconds: Math.max(0, seconds),
      });
    };

    updateTimer();

    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="w-full max-w-5xl rounded-[40px] bg-white p-10 text-center shadow-2xl">
        <h1 className="text-5xl font-bold text-pink-600">
          Every Second With You ❤️
        </h1>

        <p className="mt-5 text-gray-600">
          Since June 13, 2026 at 6:29 PM
        </p>

        <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-3">
          <TimeCard value={time.years} label="Years" />
          <TimeCard value={time.months} label="Months" />
          <TimeCard value={time.days} label="Days" />
          <TimeCard value={time.hours} label="Hours" />
          <TimeCard value={time.minutes} label="Minutes" />
          <TimeCard value={time.seconds} label="Seconds" />
        </div>

        <p className="mt-12 text-xl leading-8 text-gray-600">
          Every second with you has been worth it.
          <br />
          Here's to millions more. ❤️
        </p>

        <div className="mt-12">
          <PinkButton href="/puzzle">
            Continue ❤️
          </PinkButton>
        </div>
      </div>
    </main>
  );
}

function TimeCard({
  value,
  label,
}: {
  value: number;
  label: string;
}) {
  return (
    <div className="rounded-3xl bg-pink-50 p-8">
      <h2 className="text-5xl font-bold text-pink-600">
        {value}
      </h2>

      <p className="mt-3 text-gray-500">
        {label}
      </p>
    </div>
  );
}