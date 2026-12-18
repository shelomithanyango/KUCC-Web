export default function NoticeStrip({ icon, title, text }) {
  return (
    <div className="bg-[#EEF2F9] rounded-xl px-6 py-5 flex items-start gap-3.5 border border-slate-200/60">
      {icon && <div className="text- university mt-0.5 shrink-0">{icon}</div>}
      <div>
        <h4 className="font-serif text-base font-bold text- royal mb-1">
          {title}
        </h4>
        <p className="text-sm text-slate-600">{text}</p>
      </div>
    </div>
  );
}