import Container from "@/components/layout/Container";
import SectionTitle from "@/components/ui/SectionTitle";

const stories = [
  {
    year: "2019",
    title: "Pertama Bertemu",
    description:
      "Awal pertemuan kami yang sederhana menjadi awal dari perjalanan panjang penuh cerita.",
  },
  {
    year: "2021",
    title: "Menjalin Hubungan",
    description:
      "Kami mulai saling mengenal lebih dekat dan tumbuh bersama dalam suka maupun duka.",
  },
  {
    year: "2025",
    title: "Lamaran",
    description:
      "Dengan restu keluarga, kami memutuskan untuk melangkah ke jenjang yang lebih serius.",
  },
  {
    year: "2026",
    title: "Hari Bahagia",
    description:
      "InsyaAllah kami akan mengikat janji suci dalam pernikahan.",
  },
];

export default function Story() {
  return (
    <section
  id="story"
  className="bg-white py-28"
>
      <Container>

        <SectionTitle
          title="Love Story"
          subtitle="Perjalanan kami hingga akhirnya dipertemukan dalam ikatan suci."
        />

        <div className="mx-auto max-w-3xl">

          {stories.map((story) => (
            <div
              key={story.year}
              className="mb-12 flex gap-6"
            >
              <div className="flex flex-col items-center">

                <div className="h-5 w-5 rounded-full bg-[#8A9A5B]" />

                <div className="mt-2 h-full w-[2px] bg-gray-300" />

              </div>

              <div>

                <p className="text-[#8A9A5B] font-semibold">
                  {story.year}
                </p>

                <h3 className="mt-1 text-2xl">
                  {story.title}
                </h3>

                <p className="mt-3 text-gray-500 leading-8">
                  {story.description}
                </p>

              </div>

            </div>
          ))}

        </div>

      </Container>
    </section>
  );
}