export default function PageBanner({ eyebrow, title, subtitle }) {
  return (
    <section className="bg-[#EEF2F9] py-16 md:py-20 px-6 text-center border-b border-slate-200/60">
      <div className="max-w-3xl mx-auto">
        {eyebrow && (
          <p className="text-[11px] font-bold tracking-[0.2em] uppercase text- university mb-3">
            {eyebrow}
          </p>
        )}
        <h1 className="font-serif text-3xl md:text-5xl font-bold text- royal tracking-tight mb-4">
          {title}
        </h1>
        {subtitle && (
          <p className="text-slate-600 text-base md:text-lg leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}