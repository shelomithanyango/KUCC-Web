import { Cross, Heart, BookOpen, Clock } from "lucide-react";

import PageBanner from "../components/ui/PageBanner";
import FeatureCard from "../components/ui/FeatureCard";
import NoticeStrip from "../components/ui/NoticeStrip";
import CalloutBanner from "../components/ui/CalloutBanner";

export default function SpiritualLife() {
  const spiritualPillars = [
    {
      icon: <Cross className="w-5 h-5" />,
      title: "Holy Mass",
      description:
        "The Eucharist is the heart of our Catholic community. Join us as we gather around the table of the Lord.",
      linkText: "Enquire at the chaplaincy",
      to: "#contact",
    },
    {
      icon: <Heart className="w-5 h-5" />,
      title: "Sacraments & pastoral care",
      description:
        "Speak with the chaplaincy about reconciliation, sacramental preparation or a confidential pastoral conversation.",
      linkText: "Enquire at the chaplaincy",
      to: "#contact",
    },
    {
      icon: <BookOpen className="w-5 h-5" />,
      title: "Prayer & reflection",
      description:
        "Create a rhythm of prayer through Scripture, the Rosary and quiet moments in the presence of God.",
      linkText: "Enquire at the chaplaincy",
      to: "#contact",
    },
  ];

  return (
    <div className="bg-white">
      {/* 1. PAGE BANNER */}
      <PageBanner
        eyebrow="Prayer. Sacraments. Grace."
        title="Nourish your soul."
        subtitle="Walk closer with Christ through the Eucharist, the sacraments and daily prayer."
      />

      {/* 2. THREE SPIRITUAL PILLAR CARDS */}
      <section className="max-w-6xl mx-auto px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {spiritualPillars.map((pillar) => (
            <FeatureCard key={pillar.title} {...pillar} />
          ))}
        </div>
      </section>

      {/* 3. MASS & CONFESSION SCHEDULE NOTICE STRIP */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <NoticeStrip
          icon={<Clock className="w-5 h-5" />}
          title="Mass & confession schedule"
          text="Confirmed times and venues will be published here. Please check with the chaplaincy before planning a visit."
        />
      </section>

      {/* 4. SCRIPTURE REFLECTION QUOTE */}
      <section className="max-w-4xl mx-auto px-6 pb-20 text-center">
        <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-university mb-3">
          A moment to reflect
        </p>
        <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-royal leading-snug mb-4">
          “Where two or three gather in my name,
          <br className="hidden sm:inline" /> there am I with them.”
        </blockquote>
        <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-dark-text/60">
          Matthew 18:20
        </p>
      </section>

      {/* 5. PRE-FOOTER CALLOUT BANNER */}
      <CalloutBanner
        eyebrow="United in Christ. Growing together."
        title="A faith community. A place to call home."
        buttonText="You belong here"
        to="#contact"
      />
    </div>
  );
}