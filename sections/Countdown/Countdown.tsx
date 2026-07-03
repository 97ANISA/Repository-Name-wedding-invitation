"use client";

import { useEffect, useState } from "react";
import Container from "@/components/layout/Container";

export default function Countdown() {
  const targetDate = new Date("2026-12-12T09:00:00").getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance <= 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((distance / (1000 * 60)) % 60),
        seconds: Math.floor((distance / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  const Item = ({
    value,
    label,
  }: {
    value: number;
    label: string;
  }) => (
    <div className="flex h-28 w-24 flex-col items-center justify-center rounded-3xl bg-white shadow-lg">
      <span className="text-4xl font-bold text-[#8A9A5B]">
        {String(value).padStart(2, "0")}
      </span>

      <span className="mt-2 text-sm text-gray-500">
        {label}
      </span>
    </div>
  );

  return (
    <section className="bg-[#F8F6F2] py-24">
      <Container>

        <div className="text-center">

          <h2 className="text-5xl">
            Menuju Hari Bahagia
          </h2>

          <p className="mt-4 text-gray-600">
            Kami menantikan kehadiran Anda.
          </p>

          <div className="mt-14 flex flex-wrap justify-center gap-6">

            <Item value={timeLeft.days} label="Hari" />
            <Item value={timeLeft.hours} label="Jam" />
            <Item value={timeLeft.minutes} label="Menit" />
            <Item value={timeLeft.seconds} label="Detik" />

          </div>

        </div>

      </Container>
    </section>
  );
}