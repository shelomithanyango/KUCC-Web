import { Link } from "react-router-dom";

export default function CalloutBanner({
  eyebrow,
  title,
  description,
  buttonText,
  to,
  icon,
  contained = false,
}) {
  const wrapperClass = contained
    ? "max-w-6xl mx-auto rounded-xl px-8 py-9"
    : "w-full border-t-2 border-[#D8B45A] px-6 md:px-16 py-10";

  return (
    <div className={`bg-[#15286B] text-white ${wrapperClass}`}>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          {icon && <div className="text- gold mt-1 shrink-0">{icon}</div>}
          <div>
            {eyebrow && (
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text- gold mb-2">
                {eyebrow}
              </p>
            )}
            <h2 className="font-serif text-2xl md:text-3xl font-bold leading-snug">
              {title}
            </h2>
            {description && (
              <p className="text-slate-200 text-sm mt-1.5 max-w-xl">
                {description}
              </p>
            )}
          </div>
        </div>

        <Link
          to={to}
          className="inline-flex items-center justify-center gap-2 bg-[#E3C15A] hover:bg- gold text- royal font-semibold text-sm px-6 py-3 rounded-lg shrink-0 transition-colors"
        >
          <span>{buttonText}</span>
          <span>→</span>
        </Link>
      </div>
    </div>
  );
}