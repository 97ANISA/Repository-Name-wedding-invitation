import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Card from "@/components/ui/Card";
import { wedding } from "@/data/wedding";

export default function Couple() {
  return (
    <section className="bg-[#F8F6F2] py-28">
      <Container>

        <SectionTitle
          title="Bride & Groom"
          subtitle="Dengan memohon rahmat Allah SWT kami mengundang Anda."
        />

        <div className="grid gap-10 md:grid-cols-2">

          <Card>

            <div className="mx-auto mb-8 h-40 w-40 rounded-full bg-gray-200" />

            <h3 className="text-center text-4xl">
              {wedding.groom.fullName}
            </h3>

          </Card>

          <Card>

            <div className="mx-auto mb-8 h-40 w-40 rounded-full bg-gray-200" />

            <h3 className="text-center text-4xl">
              {wedding.bride.fullName}
            </h3>

          </Card>

        </div>

      </Container>
    </section>
  );
}