export default function SectionHeading({ eyebrow, title, subtitle, align = "center" }) {
  const alignment = align === "left" ? "text-left" : "text-center mx-auto";
  return (
    <div className={`max-w-2xl mb-10 ${alignment}`}>
      {eyebrow && (
        <p className="text-[11px] font-bold tracking-[0.2em] uppercase text- university mb-2">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-2xl md:text-4xl font-bold text- royal mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-600 text-sm md:text-base leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}