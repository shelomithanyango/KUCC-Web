import { useState } from "react";
import { X } from "lucide-react";
import JumuiyaCard from "./ui/JumuiyaCard";

import standrewImg from "../assets/andrewkaagwaa.jpeg";
import stanneImg from "../assets/stanne.jpeg";
import stantonyImg from "../assets/stanthony.jpeg";
import staugustineImg from "../assets/staugustine.jpeg";
import stcamillusImg from "../assets/stcamillus.jpeg";
import stcharlesImg from "../assets/stcharleslwanga.jpeg";
import stfrancisImg from "../assets/stfrancis.jpeg";
import stgyaviraImg from "../assets/stgyavira.jpeg";
import stjosephImg from "../assets/stjoseph.jpeg";
import stmaryImg from "../assets/stmary.jpeg";

const jumuiyasList = [
  {
    id: "jumuiya-01",
    name: "St. Andrew Kaagwa",
    feastDay: "June 13",
    image: standrewImg,
  },
  {
    id: "jumuiya-02",
    name: "St. Anne",
    feastDay: "July 26",
    image: stanneImg,
  },
  {
    id: "jumuiya-03",
    name: "St. Anthony of Padua",
    feastDay: "June 13",
    image: stantonyImg,
  },
  {
    id: "jumuiya-04",
    name: "St. Augustine of Hippo",
    feastDay: "August 28",
    image: staugustineImg,
  },
  {
    id: "jumuiya-05",
    name: "St. Camillus de Lellis",
    feastDay: "January 14",
    image: stcamillusImg,
  },
  {
    id: "jumuiya-06",
    name: "St. Charles Lwanga",
    feastDay: "January 14",
    image: stcharlesImg,
  },
  {
    id: "jumuiya-07",
    name: "St. Francis of Assisi",
    feastDay: "October 4",
    image: stfrancisImg,
  },
  {
    id: "jumuiya-08",
    name: "St. Gyavira",
    feastDay: "March 18",
    image: stgyaviraImg,
  },
  {
    id: "jumuiya-09",
    name: "St. Joseph the Worker",
    feastDay: "March 19",
    image: stjosephImg,
  },
  {
    id: "jumuiya-10",
    name: "St. Mary Magdalene",
    feastDay: "July 22",
    image: stmaryImg,
  },
];

export default function JumuiyasSection() {
  const [activeJumuiya, setActiveJumuiya] = useState(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {jumuiyasList.map((item) => (
          <JumuiyaCard
            key={item.id}
            name={item.name}
            feastDay={item.feastDay}
            imageSrc={item.image}
            onViewDetails={() => setActiveJumuiya(item)
              
            }
          />
        ))}
      </div>

      {/* Floating Modal — renders only pasted details */}
      {activeJumuiya && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark-text/60 backdrop-blur-xs p-4"
          onClick={() => setActiveJumuiya(null)}
        >
          <div
            className="relative w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveJumuiya(null)}
              aria-label="Close details"
              className="absolute top-3.5 right-3.5 z-10 p-2 rounded-full bg-white/90 text-slate-600 hover:text-royal shadow-xs transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="h-60 bg-linear-to-b from-[#F5F3EA] to-[#EAE5D3] flex flex-col items-center justify-center overflow-hidden">
              {activeJumuiya.image ? (
                <img
                  src={activeJumuiya.image}
                  alt={activeJumuiya.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <>
                  <span className="text-3xl text-[#B8963E] mb-2">✠</span>
                  <span className="text-xs text-slate-500">
                    Patron portrait coming soon
                  </span>
                </>
              )}
            </div>

            <div className="p-6 sm:p-7">
              {activeJumuiya.name && (
                <h3 className="font-serif text-2xl font-bold text-royal mb-1">
                  {activeJumuiya.name}
                </h3>
              )}

              {activeJumuiya.feastDay && (
                <p className="text-sm text-slate-600 mb-6">
                  Feast Day: {activeJumuiya.feastDay}
                </p>
              )}

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setActiveJumuiya(null)}
                  className="bg-royal hover:bg-university text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}