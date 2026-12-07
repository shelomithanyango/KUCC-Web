import {
  Cross,
  Users,
  HeartHandshake,
  BookOpen,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

import PageBanner from "../components/ui/PageBanner";
import SectionHeading from "../components/ui/SectionHeading";
import FeatureCard from "../components/ui/FeatureCard";
import CalloutBanner from "../components/ui/CalloutBanner";

// Replace with your verified St. Catherine of Siena asset in src/assets/
import stCatherineImg from "../assets/st-catherine.jpg";

export default function AboutUs() {
  const coreValues = [
    {
      icon: <Cross className="w-5 h-5" />,
      title: "Rooted in the Eucharist",
      description:
        "Everything we do flows from prayer, the sacraments, and gathering around the table of the Lord as one Catholic family.",
      tintedIcon: true,
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Fellowship & Belonging",
      description:
        "Through our Small Christian Communities (Jumuiyas) and student groups, no one walks their university journey alone.",
      tintedIcon: true,
    },
    {
      icon: <HeartHandshake className="w-5 h-5" />,
      title: "Faith in Service",
      description:
        "Inspired by Christ's call to love our neighbour, we serve both the campus community and Bungoma with humility and joy.",
      tintedIcon: true,
    },
  ];

  const patronHighlights = [
    {
      icon: <BookOpen className="w-5 h-5" />,
      title: "Doctor of the Church",
      description:
        "A fearless 14th-century mystic, theologian, and peacemaker whose letters and Dialogue continue to guide the Church.",
    },
    {
      icon: <Sparkles className="w-5 h-5" />,
      title: "Courage & Truth",
      description:
        "She invites students and young adults to live with integrity, intellectual depth, and wholehearted devotion to God.",
    },
    {
      icon: <ShieldCheck className="w-5 h-5" />,
      title: "Patroness of Our Chaplaincy",
      description:
        "Under her intercession, we seek to unite academic excellence with a vibrant, living Catholic faith.",
    },
  ];

  return (
    <div className="bg-white">
      {/* 1. PAGE BANNER */}
      <PageBanner
        eyebrow="Rooted in faith. Open to all."
        title="A home away from home."
        subtitle="Discover the faith, purpose and patron saint at the heart of our chaplaincy."
      />

      {/* 2. OUR CHAPLAINCY & ARCHED ST. CATHERINE SPLIT */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Mission & Vision */}
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-university">
              Our Chaplaincy
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-royal leading-tight">
              Faith that grows
              <br />
              with you.
            </h2>
            <p className="text-dark-text/80 text-base leading-relaxed">
              Kibabii University Catholic Chaplaincy is a spiritual home for the
              university&apos;s Catholic community — a place to pray, build
              friendships and serve others.
            </p>
            <p className="text-dark-text/80 text-base leading-relaxed">
              Our vision is a community united in Christ, where learning and
              faith enrich one another, and every person is welcomed with
              dignity.
            </p>

            {/* Mission & Vision Highlight Strip */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-soft-white rounded-xl p-5 border border-royal/10">
                <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-university mb-1.5">
                  Our Mission
                </p>
                <p className="text-sm text-dark-text/85 leading-relaxed">
                  To nurture holistic Christian formation through worship,
                  fellowship, and compassionate service on campus.
                </p>
              </div>

              <div className="bg-gold/10 rounded-xl p-5 border border-gold/40">
                <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-royal mb-1.5">
                  Our Motto
                </p>
                <p className="font-serif text-base font-bold text-royal">
                  Faith • Fellowship • Service
                </p>
                <p className="text-xs text-dark-text/75 mt-1">
                  United in Christ across Kibabii University.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Arched Portrait */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-md rounded-t-full rounded-b-2xl overflow-hidden border border-gold/50 bg-royal shadow-md">
              <img
                src={stCatherineImg}
                alt="St. Catherine of Siena"
                className="w-full h- 105 sm:h-115 object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE PILLARS */}
      <section className="bg-soft-white border-y border-royal/10 py-16 md:py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            eyebrow="What guides us"
            title="Grounded in faith, lived in community."
            subtitle="Three pillars shape our daily life together at Kibabii University."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {coreValues.map((value) => (
              <FeatureCard key={value.title} {...value} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. PATRON SAINT SECTION */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-20">
        <SectionHeading
          eyebrow="Our Patron Saint"
          title="Inspired by St. Catherine of Siena."
          subtitle="“Be who God meant you to be and you will set the world on fire.”"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {patronHighlights.map((item) => (
            <FeatureCard key={item.title} {...item} />
          ))}
        </div>
      </section>

      {/* 5. PRE-FOOTER CALLOUT BANNER */}
      <CalloutBanner
        eyebrow="United in Christ. Growing together."
        title="A faith community. A place to call home."
        buttonText="You belong here"
        to="/community"
      />
    </div>
  );
}