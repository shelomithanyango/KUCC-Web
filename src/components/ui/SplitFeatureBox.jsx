import { Link } from "react-router-dom";

export default function SplitFeatureBox({
  imageSrc,
  imageBadge,
  imageCaption,
  eyebrow,
  title,
  description,
  highlightTitle,
  highlightSub,
  buttonText,
  to,
  footnote,
}) {
  return (
    <div className="bg-[#EEF2F9] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-slate-200/70">
      <div className="lg:col-span-6 relative min-h-75git bg-slate-200">
        {imageSrc && (
          <img src={imageSrc} alt={title} className="w-full h-full object-cover" />
        )}
        {imageBadge && (
          <span className="absolute top-4 left-4 bg-white/95 text- royal text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded">
            {imageBadge}
          </span>
        )}
        {imageCaption && (
          <span className="absolute bottom-3 left-4 bg-black/60 text-white text-[10px] px-2.5 py-1 rounded">
            {imageCaption}
          </span>
        )}
      </div>

      <div className="lg:col-span-6 p-8 md:p-12 flex flex-col justify-center">
        {eyebrow && (
          <p className="text-[10px] font-bold tracking-[0.18em] uppercase text- university mb-2">
            ● {eyebrow}
          </p>
        )}
        <h3 className="font-serif text-2xl md:text-3xl font-bold text- royal mb-3">
          {title}
        </h3>
        <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-6">
          {description}
        </p>

        {highlightTitle && (
          <div className="mb-6 text-xs text-slate-600">
            <p className="font-semibold text- university">{highlightTitle}</p>
            <p>{highlightSub}</p>
          </div>
        )}

        <div>
          <Link
            to={to}
            className="inline-flex items-center gap-2 bg-[#15286B] hover:bg- royal text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            <span>{buttonText}</span>
            <span>→</span>
          </Link>
        </div>

        {footnote && (
          <p className="text-[11px] text-slate-400 mt-4">{footnote}</p>
        )}
      </div>
    </div>
  );
}