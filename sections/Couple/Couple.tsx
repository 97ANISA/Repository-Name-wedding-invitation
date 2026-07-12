"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";

import { wedding } from "@/data/wedding";

const couples = [
  {
    ...wedding.groom,
    role: "The Groom",
    parentLabel: "Putra dari",
  },
  {
    ...wedding.bride,
    role: "The Bride",
    parentLabel: "Putri dari",
  },
];

export default function Couple() {
  return (
    <section
      id="couple"
      className="bg-[#F8F6F2] py-24"
    >
      <Container>
        <SectionTitle
          title="Bride & Groom"
          subtitle="Dengan memohon rahmat Allah SWT kami mengundang Anda."
        />

        <div className="mt-16 flex flex-col gap-10">
          {couples.map((person, index) => (
            <div key={person.fullName}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.15,
                }}
              >
                <Card className="overflow-hidden rounded-[36px] px-8 pt-12 pb-10 text-center">

                  {/* Foto */}
                  <div className="relative mx-auto h-56 w-56 overflow-hidden rounded-full border-[7px] border-[#8A9A5B] shadow-[0_15px_35px_rgba(0,0,0,.18)]">
                    <Image
                      src={person.photo}
                      alt={person.fullName}
                      fill
                      sizes="224px"
                      className="object-cover"
                      style={{
                        objectPosition:
                          person.role === "The Groom"
                            ? "center 35%"
                            : "center 28%",
                      }}
                    />
                  </div>

                  {/* Nama */}
                  <h3 className="mt-8 text-[2.8rem] leading-tight">
                    {person.fullName}
                  </h3>

                  {/* Role */}
                  <p className="mt-3 italic text-[#8A9A5B]">
                    ✦ {person.role} ✦
                  </p>

                  {/* Divider */}
                  <div className="mx-auto my-6 h-px w-20 bg-[#D4AF37]" />

                  {/* Orang Tua */}
                  <p className="text-gray-500">
                    {person.parentLabel}
                  </p>

                  <p className="mt-3 font-medium">
                    {person.father}
                  </p>

                  <p className="font-medium">
                    {person.mother}
                  </p>
                </Card>
              </motion.div>

              {/* Tanda & di tengah */}
              {index === 0 && (
                <div className="my-8 flex justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#8A9A5B]/20 bg-white shadow-[0_10px_30px_rgba(0,0,0,.15)]">
                    <span className="text-5xl text-[#D4AF37]">
                      &
                    </span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}