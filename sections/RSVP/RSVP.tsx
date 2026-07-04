"use client";

import { useState } from "react";
import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";

export default function RSVP() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="rsvp" className="bg-white py-28">
      <Container>
        <SectionTitle
          title="RSVP"
          subtitle="Konfirmasi kehadiran dan kirim doa terbaik untuk kami."
        />

        <div className="mx-auto mt-16 max-w-2xl rounded-[40px] bg-[#F8F6F2] p-10 shadow-xl">
          {submitted ? (
            <div className="py-10 text-center">
              <h3 className="text-3xl text-[#8A9A5B]">
                Terima Kasih ❤️
              </h3>

              <p className="mt-4 text-gray-600">
                Kehadiran dan doa Anda sangat berarti bagi kami.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <input
                type="text"
                placeholder="Nama Lengkap"
                required
                className="w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 outline-none transition focus:border-[#8A9A5B]"
              />

              <input
                type="number"
                min={1}
                placeholder="Jumlah Tamu"
                required
                className="w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 outline-none transition focus:border-[#8A9A5B]"
              />

              <select
                required
                className="w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 outline-none transition focus:border-[#8A9A5B]"
              >
                <option value="">
                  Konfirmasi Kehadiran
                </option>

                <option>Hadir</option>

                <option>Tidak Hadir</option>
              </select>

              <textarea
                rows={5}
                placeholder="Ucapan & Doa"
                className="w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 outline-none transition focus:border-[#8A9A5B]"
              />

              <button
                type="submit"
                className="w-full rounded-2xl bg-[#8A9A5B] py-4 text-white transition hover:opacity-90"
              >
                Kirim RSVP
              </button>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}