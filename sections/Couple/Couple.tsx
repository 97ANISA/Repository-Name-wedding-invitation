"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import { wedding } from "@/data/wedding";

export default function Couple() {
  return (
    <section id="couple" className="bg-[#F8F6F2] py-28">
      <Container>
        <SectionTitle
          title="Bride & Groom"
          subtitle="Dengan memohon rahmat Allah SWT kami mengundang Anda."
        />

        <div className="relative mt-20 grid gap-12 md:grid-cols-2">
          {/* Simbol & */}
          <div className="absolute left-1/2 top-1/2 z-10 hidden h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-[#8A9A5B]/20 bg-white shadow-xl md:flex">
            <span className="text-5xl text-[#D4AF37]">&</span>
          </div>

          {/* Groom */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="text-center transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
              <div className="relative mx-auto mb-8 h-52 w-52 overflow-hidden rounded-full border-[5px] border-[#8A9A5B] shadow-2xl">
                <Image
                  src="/images/couple/groom.jpg"
                  alt="Sadewa Bhumisara"
                  fill
                  sizes="208px"
                  className="object-cover"
                  style={{ objectPosition: "center 20%" }}
                />
              </div>

              <h3 className="text-5xl">
                {wedding.groom.fullName}
              </h3>

              <p className="mt-2 italic text-[#8A9A5B]">
                ✦ The Groom ✦
              </p>

              <p className="mt-6 text-gray-600">
                Putra dari
              </p>

              <p className="font-medium">
                {wedding.groom.father}
              </p>

              <p className="font-medium">
                {wedding.groom.mother}
              </p>
            </Card>
          </motion.div>

          {/* Bride */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="text-center transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl">
              <div className="relative mx-auto mb-8 h-52 w-52 overflow-hidden rounded-full border-[5px] border-[#8A9A5B] shadow-2xl">
                <Image
                  src="/images/couple/bride.jpg"
                  alt="Kanaya Ayu Riswara"
                  fill
                  sizes="208px"
                  className="object-cover"
                />
              </div>

              <h3 className="text-5xl">
                {wedding.bride.fullName}
              </h3>

              <p className="mt-2 italic text-[#8A9A5B]">
                ✦ The Bride ✦
              </p>

              <p className="mt-6 text-gray-600">
                Putri dari
              </p>

              <p className="font-medium">
                {wedding.bride.father}
              </p>

              <p className="font-medium">
                {wedding.bride.mother}
              </p>
            </Card>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}