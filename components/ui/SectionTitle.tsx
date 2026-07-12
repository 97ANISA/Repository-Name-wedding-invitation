interface Props {
  title: string;
  subtitle?: string;
}

export default function SectionTitle({
  title,
  subtitle,
}: Props) {
  return (
    <div className="mx-auto max-w-xl text-center">
      <p className="mb-2 text-sm uppercase tracking-[8px] text-[#8A9A5B]">
        Wedding
      </p>

      <h2 className="text-4xl leading-tight md:text-6xl">
        {title}
      </h2>

      {subtitle && (
        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-gray-600 md:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}