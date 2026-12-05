
export default function ComingSoon({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0B0B3B] px-6 text-center text-[#F8F3E7]">

      <p className="mb-8 text-[10px] uppercase tracking-[0.4em] text-[#A58A5E]">
        MAISON DE LIA · FLORAL ATELIER
      </p>

      <h1 className="font-heading text-5xl md:text-7xl">
        {title}
      </h1>

      <div className="my-8 h-px w-16 bg-[#A58A5E]" />

      <p className="max-w-md text-sm leading-8 text-[#D6D1C5]">
        {subtitle}
      </p>

      <p className="mt-12 font-heading text-2xl italic">
        Coming Soon.
      </p>

      <a
        href="/"
        className="mt-12 border border-[#F8F3E7]/50 px-8 py-4 text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 hover:bg-[#F8F3E7] hover:text-[#0B0B3B]"
      >
        Back to Home ↗
      </a>

    </main>
  );
}
