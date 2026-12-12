import { ArrowRight } from "lucide-react";

export default function JumuiyaCard({
  status,
  name,
  feastDay,
  imageSrc,
  onViewDetails,
}) {
  return (
    <div className="bg-white border border-slate-200/80 rounded-xl overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-shadow">
      {/* Top Portrait Area */}
      <div className="h-44 bg-linear-to-b from-[#F5F3EA] to-[#EAE5D3] flex flex-col items-center justify-center p-4 text-center">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={name || "Jumuiya patron"}
            className="w-full h-full object-cover"
          />
        ) : (
          <>
            <span className="text-2xl text-[#B8963E] mb-2">✠</span>
            <span className="text-xs text-slate-500">
              Patron portrait coming soon
            </span>
          </>
        )}
      </div>

      {/* Card Body — displays only fields pasted in jumuiyasList */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          {status && (
            <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-university mb-1.5">
              {status}
            </p>
          )}

          {name && (
            <h3 className="font-serif text-xl font-bold text-royal mb-1">
              {name}
            </h3>
          )}

          {feastDay && (
            <p className="text-sm text-slate-600 mb-5">{feastDay}</p>
          )}
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={onViewDetails}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal hover:text-university transition-colors cursor-pointer"
          >
            <span>View details</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}