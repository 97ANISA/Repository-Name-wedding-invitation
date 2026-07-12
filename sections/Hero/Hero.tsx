"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

import Container from "@/components/layout/Container";
import { wedding } from "@/data/wedding";

export default function Hero() {
  const firstEvent = wedding.events[0];

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5 py-16 sm:px-6 lg:px-8"
    >
      {/* Background */}
      <Image
        src="/images/cover/hero.png"
        alt="Wedding Cover"
        fill
        priority
        sizes="100vw"
        className="object-cover scale-110 animate-[heroZoom_30s_linear_infinite_alternate]"
        style={{
          objectPosition: "center 30%",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/60" />

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="
            relative
            z-10
            mx-auto
            w-full
            max-w-2xl
            rounded-[32px]
            border
            border-white/30
            bg-white/15
            px-6
            py-10
            sm:px-8
            sm:py-12
            lg:px-10
            lg:py-14
            text-center
            text-white
            shadow-2xl
            backdrop-blur-md
          "
        >
          <p className="text-xs uppercase tracking-[6px] text-white/70 sm:text-sm sm:tracking-[10px]">
            {wedding.info.title}
          </p>

          <div className="mx-auto mt-6 h-px w-24 bg-[#D4AF37]" />

          <h1
            className="
              mt-8
              font-semibold
              leading-none
              drop-shadow-2xl
              text-[clamp(2.6rem,8vw,5rem)]
            "
          >
            {wedding.groom.nickname}
            <br />
            <span className="text-[0.8em]">&</span>
            <br />
            {wedding.bride.nickname}
          </h1>

          <div className="mx-auto mt-8 h-px w-24 sm:w-32 bg-[#D4AF37]" />

          <p className="mt-8 text-lg tracking-[2px] text-white/90 sm:mt-10 sm:text-xl sm:tracking-[4px]">
            {firstEvent.date}
          </p>

          <p className="mt-3 text-sm text-white/70 sm:text-base">
            {firstEvent.venue}, {firstEvent.city}
          </p>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
            }}
            className="mt-12 flex flex-col items-center sm:mt-16 md:mt-20"
          >
            <ChevronDown
              size={34}
              className="text-white/80"
            />

            <span className="mt-2 text-xs uppercase tracking-[6px] text-white/70">
              Scroll
            </span>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}