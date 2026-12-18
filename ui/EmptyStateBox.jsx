import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function EmptyStateBox({
  icon,
  title,
  description,
  buttonText,
  to,
}) {
  return (
    <div className="bg-soft-white border border-royal/10 rounded-2xl px-6 py-12 text-center max-w-3xl mx-auto">
      {icon && (
        <div className="w-12 h-12 rounded-xl bg-royal/10 text-royal flex items-center justify-center mx-auto mb-4">
          {icon}
        </div>
      )}

      <h3 className="font-serif text-xl md:text-2xl font-bold text-royal mb-2">
        {title}
      </h3>

      <p className="text-sm md:text-base text-dark-text/75 max-w-xl mx-auto leading-relaxed mb-6">
        {description}
      </p>

      {buttonText && to && (
        <Link
          to={to}
          className="inline-flex items-center gap-2 bg-royal hover:bg-university text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
        >
          <span>{buttonText}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}