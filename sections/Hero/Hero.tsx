"use client";

import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import { wedding } from "@/data/wedding";

export default function Hero() {
  return (
    <section className="flex min-h-screen items-center bg-[#F8F6F2]">
      <Container>
        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="uppercase tracking-[8px] text-gray-500">
            The Wedding Of
          </p>

          <h1 className="mt-6 text-5xl leading-tight md:text-8xl">
            {wedding.groom.nickname}
            <br />
            <span className="text-[#8A9A5B]">&</span>
            <br />
            {wedding.bride.nickname}
          </h1>

          <p className="mt-8 text-lg text-gray-600">
            Dengan memohon rahmat dan ridho Allah SWT,
            kami mengundang Bapak/Ibu/Saudara/i
            untuk hadir dalam acara pernikahan kami.
          </p>

          <div className="mt-10">
            <p className="text-2xl font-semibold text-[#8A9A5B]">
              {wedding.event.date}
            </p>

            <p className="mt-2 text-gray-600">
              {wedding.event.time}
            </p>

            <p className="text-gray-600">
              {wedding.event.venue}
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}