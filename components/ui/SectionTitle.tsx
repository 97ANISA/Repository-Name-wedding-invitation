interface Props {
  title: string;
  subtitle?: string;
}

export default function SectionTitle({
  title,
  subtitle,
}: Props) {
  return (
    <div className="mb-16 text-center">
      <p className="uppercase tracking-[8px] text-[#8A9A5B]">
        Wedding
      </p>

      <h2 className="mt-3 text-5xl">
        {title}
      </h2>

      {subtitle && (
        <p className="mx-auto mt-5 max-w-xl text-gray-500">
          {subtitle}
        </p>
      )}
    </div>
  );
}