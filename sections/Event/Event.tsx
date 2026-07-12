"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock3,
  MapPin,
} from "lucide-react";

import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";

import { wedding } from "@/data/wedding";

export default function Event() {
  return (
    <section
      id="event"
      className="bg-[#F8F6F2] py-24"
    >
      <Container>
        <SectionTitle
          title="Wedding Event"
          subtitle="Dengan penuh rasa syukur kami mengundang Anda untuk hadir."
        />

        <div
          className={`mt-16 grid gap-8 ${
            wedding.events.length > 1
              ? "grid-cols-1 md:grid-cols-2"
              : "grid-cols-1"
          }`}
        >
          {wedding.events.map((event, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                x: index % 2 === 0 ? -40 : 40,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <Card className="h-full rounded-[32px] p-8">
                <h3 className="mb-8 text-center text-4xl leading-tight">
                  {event.title}
                </h3>

                <div className="space-y-6 text-[15px] leading-7 text-gray-700">
                  <div className="flex items-start gap-3">
                    <CalendarDays
                      size={20}
                      className="mt-1 shrink-0 text-[#8A9A5B]"
                    />

                    <p>{event.date}</p>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock3
                      size={20}
                      className="mt-1 shrink-0 text-[#8A9A5B]"
                    />

                    <p>{event.time}</p>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin
                      size={20}
                      className="mt-1 shrink-0 text-[#8A9A5B]"
                    />

                    <div>
                      <p>{event.venue}</p>
                      <p>{event.city}</p>
                    </div>
                  </div>
                </div>

                {event.maps && (
                  <a
                    href={event.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-10 block w-full rounded-2xl bg-[#8A9A5B] py-4 text-center font-medium text-white transition duration-300 hover:opacity-90"
                  >
                    Lihat Maps
                  </a>
                )}
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}