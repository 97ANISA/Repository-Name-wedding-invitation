import Container from "@/components/layout/Container";
import SectionDivider from "@/components/ui/Divider";

export default function Quote() {
  return (
    <section className="bg-white py-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-8 text-6xl">
            ﷽
          </div>

          <p className="text-lg leading-9 italic text-gray-700">
            "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia
            menciptakan pasangan-pasangan untukmu dari jenismu sendiri,
            agar kamu merasa tenteram kepadanya, dan Dia menjadikan
            di antaramu rasa kasih dan sayang."
          </p>

          <p className="mt-8 font-semibold text-[#8A9A5B]">
            QS. Ar-Rum : 21
          </p>
        </div>

        <SectionDivider />
      </Container>
    </section>
  );
}