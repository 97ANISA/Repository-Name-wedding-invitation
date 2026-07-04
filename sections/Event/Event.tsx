"use client";

import { CalendarDays, Clock3, MapPin } from "lucide-react";
import { motion } from "framer-motion";

import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";

import { wedding } from "@/data/wedding";

export default function Event() {
  return (
    <section
      id="event"
      className="bg-[#F8F6F2] py-28"
    >
      <Container>
        <SectionTitle
          title="Wedding Event"
          subtitle="Dengan penuh rasa syukur kami mengundang Anda untuk hadir."
        />

        <div className="mt-16 grid gap-10 md:grid-cols-2">
          {/* Akad */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="rounded-[40px] p-10">
              <h3 className="mb-10 text-center text-5xl">
                Akad Nikah
              </h3>

              <div className="space-y-7">
                <div className="flex items-start gap-4">
                  <CalendarDays className="mt-1 text-[#8A9A5B]" />

                  <p>{wedding.event.akad.date}</p>
                </div>

                <div className="flex items-start gap-4">
                  <Clock3 className="mt-1 text-[#8A9A5B]" />

                  <p>{wedding.event.akad.time}</p>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 text-[#8A9A5B]" />

                  <div>
                    <p>{wedding.event.akad.venue}</p>
                    <p>{wedding.event.akad.city}</p>
                  </div>
                </div>
              </div>

              <a
                href={wedding.event.akad.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-12 block rounded-2xl bg-[#8A9A5B] py-4 text-center text-white transition hover:opacity-90"
              >
               Lihat Maps
              </a>
            </Card>
          </motion.div>

          {/* Resepsi */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="rounded-[40px] p-10">
              <h3 className="mb-10 text-center text-5xl">
                Resepsi
              </h3>

              <div className="space-y-7">
                <div className="flex items-start gap-4">
                  <CalendarDays className="mt-1 text-[#8A9A5B]" />

                  <p>{wedding.event.reception.date}</p>
                </div>

                <div className="flex items-start gap-4">
                  <Clock3 className="mt-1 text-[#8A9A5B]" />

                  <p>{wedding.event.reception.time}</p>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 text-[#8A9A5B]" />

                  <div>
                    <p>{wedding.event.reception.venue}</p>
                    <p>{wedding.event.reception.city}</p>
                  </div>
                </div>
              </div>

              <a
                href={wedding.event.reception.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-12 block rounded-2xl bg-[#8A9A5B] py-4 text-center text-white transition hover:opacity-90"
              >
               Lihat Maps
              </a>
            </Card>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}