"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

import Container from "@/components/layout/Container";
import { wedding } from "@/data/wedding";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <Image
        src="/images/cover/cover.png"
        alt="Wedding Cover"
        fill
        priority
        sizes="100vw"
        className="object-cover scale-105"
        style={{
          objectPosition: "center 30%",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/70" />

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 mx-auto max-w-3xl rounded-[40px] border border-white/20 bg-white/10 px-10 py-14 text-center text-white shadow-2xl backdrop-blur-md"
        >
          <p className="uppercase tracking-[12px] text-white/70">
            The Wedding Of
          </p>

          <div className="mx-auto mt-6 h-px w-24 bg-[#D4AF37]" />

          <h1 className="mt-8 text-5xl font-semibold leading-tight drop-shadow-2xl md:text-8xl">
            {wedding.groom.nickname}
            <br />
            &
            <br />
            {wedding.bride.nickname}
          </h1>

          <div className="mx-auto mt-8 h-px w-32 bg-[#D4AF37]" />

          <p className="mt-10 text-xl tracking-[4px] text-white/90">
            {wedding.event.akad.date}
          </p>

          <p className="mt-3 text-base tracking-[3px] text-white/70">
            {wedding.event.reception.venue},{" "}
            {wedding.event.reception.city}
          </p>

          {/* Scroll Indicator */}
          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
            }}
            className="mt-16 flex flex-col items-center"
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