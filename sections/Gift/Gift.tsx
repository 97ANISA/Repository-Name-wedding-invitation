"use client";

import { useState } from "react";
import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { Copy, Check } from "lucide-react";

export default function Gift() {
  const [copied, setCopied] = useState("");

  function copy(text: string, id: string) {
    navigator.clipboard.writeText(text);
    setCopied(id);

    setTimeout(() => {
      setCopied("");
    }, 2000);
  }

  return (
    <section id="gift" className="bg-white py-28">
      <Container>
        <SectionTitle
          title="Wedding Gift"
          subtitle="Doa Anda adalah hadiah terbaik. Namun jika ingin berbagi kebahagiaan, dapat melalui rekening berikut."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {/* BCA */}
          <div className="rounded-[40px] bg-[#F8F6F2] p-10 shadow-xl">
            <h3 className="text-3xl text-[#8A9A5B]">
              Bank BCA
            </h3>

            <p className="mt-6 text-2xl font-semibold tracking-wider">
              1234567890
            </p>

            <p className="mt-2 text-gray-600">
              a.n. Sadewa Bhumisara
            </p>

            <button
              onClick={() =>
                copy("1234567890", "bca")
              }
              className="mt-8 flex items-center gap-2 rounded-xl bg-[#8A9A5B] px-5 py-3 text-white"
            >
              {copied === "bca" ? (
                <>
                  <Check size={18} />
                  Copied
                </>
              ) : (
                <>
                  <Copy size={18} />
                  Copy Number
                </>
              )}
            </button>
          </div>

          {/* Mandiri */}
          <div className="rounded-[40px] bg-[#F8F6F2] p-10 shadow-xl">
            <h3 className="text-3xl text-[#8A9A5B]">
              Bank Mandiri
            </h3>

            <p className="mt-6 text-2xl font-semibold tracking-wider">
              9876543210
            </p>

            <p className="mt-2 text-gray-600">
              a.n. Kanaya Ayu Riswara
            </p>

            <button
              onClick={() =>
                copy("9876543210", "mandiri")
              }
              className="mt-8 flex items-center gap-2 rounded-xl bg-[#8A9A5B] px-5 py-3 text-white"
            >
              {copied === "mandiri" ? (
                <>
                  <Check size={18} />
                  Copied
                </>
              ) : (
                <>
                  <Copy size={18} />
                  Copy Number
                </>
              )}
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}