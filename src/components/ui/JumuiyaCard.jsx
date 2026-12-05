import { Link } from "react-router-dom";

export default function JumuiyaCard({
  status = "Name awaiting confirmation",
  name,
  patron,
  imageSrc,
  to = "#",
}) {
  return (
    <div className="bg-white border border-slate-200/80 rounded-xl overflow-hidden flex flex-col">
      <div className="h-44 bg-linear-to-b from-[#F5F3EA] to-[#EAE5D3] flex flex-col items-center justify-center p-4 text-center">
        {imageSrc ? (
          <img src={imageSrc} alt={patron} className="w-full h-full object-cover" />
        ) : (
          <>
            <span className="text-2xl text-[#B8963E] mb-2">✙</span>
            <span className="text-xs text-slate-500">Patron portrait coming soon</span>
          </>
        )}
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[10px] font-bold tracking-[0.16em] uppercase text- university mb-1.5">
            {status}
          </p>
          <h3 className="font-serif text-lg font-bold text- royal mb-1">
            {name}
          </h3>
          <p className="text-sm text-slate-500 mb-5">{patron}</p>
        </div>

        <Link
          to={to}
          className="inline-flex items-center gap-2 text-sm font-semibold text- royal hover:text- university"
        >
          <span>View details</span>
          <span>→</span>
        </Link>
      </div>
    </div>
  );
}