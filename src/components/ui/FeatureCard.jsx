import { Link } from "react-router-dom";

export default function FeatureCard({
  icon,
  title,
  description,
  linkText,
  to,
  tintedIcon = false,
}) {
  return (
    <div className="bg-white border border-slate-200/80 rounded-xl p-6 md:p-7 flex flex-col justify-between hover:border-university/40 hover:bg-university/10 transition-colors">
      <div>
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center text- royal mb-5 ${
            tintedIcon ? "bg-[#EEF2F9]" : ""
          }`}
        >
          {icon}
        </div>
        <h3 className="font-serif text-lg font-bold text- royal mb-2.5">
          {title}
        </h3>
        <p className="text-slate-600 text-sm leading-relaxed mb-6">
          {description}
        </p>
      </div>

      {linkText && to && (
        <Link
          to={to}
          className="inline-flex items-center gap-2 text-sm font-semibold text- royal hover:text- university group"
        >
          <span>{linkText}</span>
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </Link>
      )}
    </div>
  );
}