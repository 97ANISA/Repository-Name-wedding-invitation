"use client";

import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import Button from "@/components/ui/Button";
import { wedding } from "@/data/wedding";
import { useInvitation } from "@/contexts/InvitationContext";

export default function Cover() {
  const { openInvitation } = useInvitation();

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F8F6F2]">
      {/* Background Blur */}
      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-[#DDE6C7] opacity-40 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#EADFD4] opacity-50 blur-3xl" />

      <Container>
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 1,
          }}
          className="relative z-20 mx-auto max-w-xl text-center"
        >
          <p className="uppercase tracking-[10px] text-[#8A9A5B]">
            The Wedding Of
          </p>

          <h1 className="mt-8 text-6xl leading-tight md:text-8xl">
            {wedding.groom.nickname}

            <br />

            <span className="text-[#8A9A5B]">&</span>

            <br />

            {wedding.bride.nickname}
          </h1>

          <p className="mt-8 text-gray-500">
            Sabtu, 12 Desember 2026
          </p>

          <div className="mt-16">
            <p className="text-gray-500">
              Kepada Yth.
            </p>

            <h2 className="mt-3 text-3xl">
              {wedding.guest}
            </h2>
          </div>

          <div className="relative z-30 mt-12">
            <Button onClick={openInvitation}>
              Buka Undangan
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}