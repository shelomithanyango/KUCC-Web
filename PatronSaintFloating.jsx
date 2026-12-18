import { useState } from "react";
import { X, Sparkles, BookOpen, HeartHandshake, Quote } from "lucide-react";
// import stCatherineImg from "../assets/stcatherine.jpeg"; // Uncomment when portrait is ready

const stCatherineImage = null; // Replace with stCatherineImg when ready

export default function PatronSaintFloating() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Action Button on Home Page */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 bg-royal hover:bg-university text-white border border-gold/60 shadow-xl hover:shadow-2xl px-5 py-3.5 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer group"
      >
        <span className="w-7 h-7 rounded-full bg-gold/20 border border-gold/50 text-gold flex items-center justify-center text-xs font-bold group-hover:scale-105 transition-transform">
          ✠
        </span>
        <span>Meet Our Patron Saint</span>
      </button>

      {/* Floating Modal Page */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark-text/70 backdrop-blur-xs p-3 sm:p-6"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Top Bar with Close Button */}
            <div className="sticky top-0 z-20 flex items-center justify-between bg-royal text-white px-6 py-4 border-b border-gold/30">
              <div className="flex items-center gap-2.5">
                <span className="text-gold text-lg">✠</span>
                <span className="text-xs font-bold tracking-[0.16em] uppercase text-gold">
                  Patroness of KUCC
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close patron saint story"
                className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Hero Header */}
            <div className="bg-linear-to-b from-[#F5F3EA] to-white px-6 sm:px-8 pt-7 pb-6 border-b border-slate-200/80">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                {/* Portrait Frame */}
                <div className="w-28 h-32 shrink-0 rounded-xl bg-linear-to-b from-[#F5F3EA] to-[#EAE5D3] border border-gold/40 flex flex-col items-center justify-center p-2 text-center shadow-xs overflow-hidden">
                  {stCatherineImage ? (
                    <img
                      src={stCatherineImage}
                      alt="St. Catherine of Siena"
                      className="max-w-full max-h-full object-contain"
                    />
                  ) : (
                    <>
                      <span className="text-3xl text-[#B8963E] mb-1">✠</span>
                      <span className="text-[11px] text-slate-600 font-medium leading-tight">
                        St. Catherine of Siena
                      </span>
                    </>
                  )}
                </div>

                {/* Title & Intro */}
                <div className="text-center sm:text-left">
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-royal leading-snug">
                    St. Catherine of Siena: Our Patroness at KUCC
                  </h2>
                  <p className="text-xs font-bold uppercase tracking-wider text-university mt-1.5 mb-3">
                    Feast Day: April 29 • Doctor of the Church (1347 – 1380)
                  </p>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    St. Catherine of Siena is the Patroness of Kibabii
                    University Catholic Chaplaincy, and she is more than a name
                    on our chapel. She is a friend, a teacher, and a model for
                    every student at KUCC. To understand why she matters, we
                    must ask who she was, why KUCC chose her, and what our life
                    as students looks like today.
                  </p>
                </div>
              </div>
            </div>

            {/* Structured Content Sections */}
            <div className="p-6 sm:p-8 space-y-8 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              {/* SECTION 1: FAMOUS QUOTES */}
              <section className="bg-soft-white border border-gold/40 rounded-2xl p-5 sm:p-6">
                <div className="flex items-center gap-2 text-royal mb-3">
                  <Quote className="w-5 h-5 text-gold" />
                  <h3 className="font-serif text-lg font-bold">
                    Famous Words to Live By
                  </h3>
                </div>

                <blockquote className="border-l-4 border-gold pl-4 py-1 italic font-serif text-base sm:text-lg text-royal font-semibold mb-3">
                  “Be who God meant you to be, and you will set the world on
                  fire.”
                  <span className="block not-italic font-sans text-xs font-bold uppercase tracking-wider text-university mt-1">
                    — St. Catherine of Siena
                  </span>
                </blockquote>

                <p className="text-sm text-slate-600">
                  God did not create you by accident. He did not bring you to
                  Kibabii by accident. You were not meant to be a copy of
                  another person. You were meant to be who God meant you to
                  be—a catechist, a singer, a leader, a student, a builder of
                  the chapel, a friend to the hungry. When you become who God
                  created you to be, your life catches fire—and a life on fire
                  lights other lives.
                </p>
              </section>

              {/* SECTION 2: HISTORY OF ST. CATHERINE */}
              <section className="space-y-3">
                <div className="flex items-center gap-2 text-royal border-b border-slate-200 pb-2">
                  <BookOpen className="w-5 h-5 text-university" />
                  <h3 className="font-serif text-xl font-bold">
                    History of St. Catherine of Siena
                  </h3>
                </div>
                <p>
                  Catherine was born in Siena, Italy, in 1347, into a poor
                  family. She did not go to university. She did not become a
                  nun. She lived at home as a lay Dominican, praying and serving
                  the poor. Yet by twenty-five, she was writing to Popes and
                  kings, calling them to reform.
                </p>
                <p>
                  Her book, <em className="font-medium text-royal">The Dialogue</em>,
                  records her conversation with God. She died in 1380, at
                  thirty-three. In 1970, the Church declared her a Doctor of the
                  Church, one of only four women to receive that title. A young
                  girl with no degree became a teacher of Popes.
                </p>
              </section>

              {/* SECTION 3: WHY KUCC CHOSE HER */}
              <section className="space-y-3">
                <div className="flex items-center gap-2 text-royal border-b border-slate-200 pb-2">
                  <Sparkles className="w-5 h-5 text-gold" />
                  <h3 className="font-serif text-xl font-bold">
                    Why KUCC Chose Her
                  </h3>
                </div>
                <p>
                  KUCC did not choose her by accident. It chose her because she
                  fits who we are:
                </p>
                <ul className="space-y-2.5 pl-1">
                  <li className="flex gap-2.5">
                    <span className="text-gold font-bold">•</span>
                    <span>
                      <strong className="text-royal">Faith & Study:</strong>{" "}
                      Kibabii is a university, and Catherine is a Doctor of the
                      Church. She shows that faith and study belong together.
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="text-gold font-bold">•</span>
                    <span>
                      <strong className="text-royal">Holiness in Youth:</strong>{" "}
                      Most of our students are eighteen to twenty-five, and
                      Catherine did her greatest work between twenty and thirty.
                      We do not need to wait until we are old to be holy.
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="text-gold font-bold">•</span>
                    <span>
                      <strong className="text-royal">A Place of Dialogue:</strong>{" "}
                      Catherine wrote <em>The Dialogue</em>. She teaches us to be
                      a community where a student can ask a hard question about
                      God, suffering, or the Church, and be heard, not silenced.
                    </span>
                  </li>
                  <li className="flex gap-2.5">
                    <span className="text-gold font-bold">•</span>
                    <span>
                      <strong className="text-royal">Service & Courage:</strong>{" "}
                      She nursed plague victims, fed the hungry, visited
                      prisoners, and spoke truth to Popes with love. She teaches
                      our students never to sell their conscience.
                    </span>
                  </li>
                </ul>
              </section>

              {/* SECTION 4: RELATION TO STUDENT LIFE AT KUCC */}
              <section className="space-y-3">
                <div className="flex items-center gap-2 text-royal border-b border-slate-200 pb-2">
                  <HeartHandshake className="w-5 h-5 text-university" />
                  <h3 className="font-serif text-xl font-bold">
                    Relation to Student Life at KUCC
                  </h3>
                </div>

                <p>
                  This is our life at KUCC. Comrades suffer. Some nights a
                  student sleeps on an empty stomach, with no food, no HELB, no
                  money from home, and only prayer to hold onto. School becomes
                  heavy, assignments pile up, exams fail, fees are missing, and a
                  student asks, <em>does God still see me?</em> In our
                  jumuiyas, we see this face to face—brothers and sisters tired,
                  broke, homesick, and tempted to give up on faith.
                </p>

                <p>
                  Yet in the middle of this hardship, something beautiful is
                  happening. Stone by stone, we are constructing our chapel with
                  our own sacrifices. Recently, each jumuiya raised{" "}
                  <strong className="text-royal">
                    thirty-five thousand shillings
                  </strong>{" "}
                  for the construction—from students who sometimes sleep hungry.
                  That is not just money. That is faith. That is Catherine’s
                  spirit alive in Kibabii.
                </p>

                <p>
                  And while we build, we also sing through our vibrant KUCC
                  choir, grow deeply through catechism classes, and care for one
                  another through dedicated jumuiya leaders who visit the sick,
                  organise contributions, and encourage a brother or sister who
                  wants to quit.
                </p>

                <p>
                  Above all this, God has given us an encouraging and
                  no-nonsense Chaplain,{" "}
                  <strong className="text-royal">
                    Rev. Fr. Dr. Leonard Jumah Wafula
                  </strong>
                  . He encourages us when we are down, tells us the truth,
                  corrects us when we go wrong, and pushes us to pray, study,
                  sing, give, and build. Like Catherine—gentle in love, firm in
                  truth—he reminds us that faith works, faith gives, and faith
                  builds.
                </p>

                {/* Key Takeaways Box */}
                <div className="bg-soft-white border border-slate-200/90 rounded-xl p-5 mt-4 space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-royal">
                    Lessons for Every Comrade at Kibabii
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    <li>
                      • <strong>Be holy now, not later:</strong> In the hostel,
                      in class, in exams, and in friendship.
                    </li>
                    <li>
                      • <strong>Pray and study together:</strong> Kneel before
                      you open your book, and open your book after you kneel.
                    </li>
                    <li>
                      • <strong>Love and serve:</strong> Stay to build up the
                      Church, and never ignore a suffering neighbour.
                    </li>
                    <li>
                      • <strong>Offer your suffering to God:</strong> A failed
                      exam, a delayed HELB loan, or a night without food, when
                      offered to God, becomes prayer.
                    </li>
                  </ul>
                </div>

                <p className="font-medium text-dark-text pt-1">
                  Catherine does not ask us to escape university life—she asks
                  us to sanctify it: to keep building our chapel even when we
                  are hungry, to keep singing even when we are tired, and to keep
                  loving one another in our jumuiyas. That is how a poor student
                  in Kibabii can also set the world on fire.
                </p>
              </section>
            </div>

            {/* Footer Close Button */}
            <div className="bg-soft-white border-t border-slate-200 px-6 sm:px-8 py-4 flex justify-end">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="bg-royal hover:bg-university text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}