"use client";

import { useState } from "react";
import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";

const dummyWishes = [
  {
    id: 1,
    name: "Anisa",
    message: "Semoga menjadi keluarga yang sakinah, mawaddah, warahmah ❤️",
  },
  {
    id: 2,
    name: "Rizky",
    message: "Happy Wedding! Semoga selalu diberikan kebahagiaan.",
  },
  {
    id: 3,
    name: "Dinda",
    message: "Selamat menempuh hidup baru 🥰",
  },
];

export default function Wishes() {
  const [wishes] = useState(dummyWishes);

  return (
    <section
      id="wishes"
      className="bg-[#F8F6F2] py-28"
    >
      <Container>
        <SectionTitle
          title="Wedding Wishes"
          subtitle="Ucapan dan doa dari keluarga serta sahabat."
        />

        <div className="mx-auto mt-16 max-w-3xl space-y-6">
          {wishes.map((wish) => (
            <div
              key={wish.id}
              className="rounded-3xl bg-white p-8 shadow-lg"
            >
              <h3 className="text-xl font-semibold text-[#8A9A5B]">
                {wish.name}
              </h3>

              <p className="mt-4 leading-8 text-gray-600">
                {wish.message}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}