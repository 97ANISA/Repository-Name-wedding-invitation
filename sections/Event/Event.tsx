import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { CalendarDays, Clock3, MapPin } from "lucide-react";

export default function Event() {
  return (
    <section className="bg-[#F8F6F2] py-28">
      <Container>
        <SectionTitle
          title="Wedding Event"
          subtitle="Dengan penuh rasa syukur kami mengundang Anda untuk hadir."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {/* Akad */}
          <div className="rounded-[32px] bg-white p-10 shadow-xl">
            <h3 className="text-3xl font-semibold text-center">
              Akad Nikah
            </h3>

            <div className="mt-8 space-y-5">
              <div className="flex items-center gap-3">
                <CalendarDays size={22} />
                <span>Sabtu, 12 Desember 2026</span>
              </div>

              <div className="flex items-center gap-3">
                <Clock3 size={22} />
                <span>09.00 WIB</span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={22} />
                <span>
                  Masjid Istiqlal
                  <br />
                  Jakarta
                </span>
              </div>
            </div>

            <button className="mt-8 w-full rounded-full bg-[#8A9A5B] py-3 text-white transition hover:opacity-90">
              Lihat Maps
            </button>
          </div>

          {/* Resepsi */}
          <div className="rounded-[32px] bg-white p-10 shadow-xl">
            <h3 className="text-3xl font-semibold text-center">
              Resepsi
            </h3>

            <div className="mt-8 space-y-5">
              <div className="flex items-center gap-3">
                <CalendarDays size={22} />
                <span>Sabtu, 12 Desember 2026</span>
              </div>

              <div className="flex items-center gap-3">
                <Clock3 size={22} />
                <span>11.00 WIB</span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={22} />
                <span>
                  Ballroom Nusantara
                  <br />
                  Jakarta
                </span>
              </div>
            </div>

            <button className="mt-8 w-full rounded-full bg-[#8A9A5B] py-3 text-white transition hover:opacity-90">
              Lihat Maps
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}