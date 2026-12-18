import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Church,
  Users,
  Calendar,
  BookOpen,
  Clock,
  Cross,
  HeartHandshake,
} from "lucide-react";

import SectionHeading from "../components/ui/SectionHeading";
import FeatureCard from "../components/ui/FeatureCard";
import SplitFeatureBox from "../components/ui/SplitFeatureBox";
import CalloutBanner from "../components/ui/CalloutBanner";

// Replace these paths with your verified assets in src/assets/
import stCatherineImg from "../assets/stcatherine.jpeg";
import constructionConceptImg from "../assets/construction.jpeg";
import PatronSaintFloating from "../components/PatronSaintFloating";

export default function Home() {
  const communityPillars = [
    {
      icon: <Church className="w-5 h-5" />,
      title: "Our identity",
      description:
        "Rooted in the Catholic faith. Inspired by St. Catherine of Siena.",
      linkText: "Get to know us",
      to: "/about",
      tintedIcon: true,
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Find your community",
      description:
        "A small Christian community. A lifelong sense of belonging.",
      linkText: "Explore our Jumuiyas",
      to: "/community",
      tintedIcon: true,
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      title: "Life together",
      description:
        "Come together in worship, friendship and joyful celebration.",
      linkText: "See what's happening",
      to: "/events",
      tintedIcon: true,
    },
    {
      icon: <BookOpen className="w-5 h-5" />,
      title: "Nourish your faith",
      description:
        "Make room for prayer, reflection and a deeper life in Christ.",
      linkText: "Explore spiritual life",
      to: "/spiritual-life",
      tintedIcon: true,
    },
  ];

  return (
    <div className="bg-white text-dark-text">
      {/* 1. ROYAL BLUE HERO SECTION */}
      <section className="bg-[#15286B] text-white pt-14 pb-24 md:pt-20 md:pb-28 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Mission & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-gold" />
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold">
                Welcome to our faith community
              </p>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] tracking-tight">
              Faith. Fellowship.
              <br />
              Service.
            </h1>

            <p className="text-slate-200 text-base md:text-lg max-w-md leading-relaxed">
              Growing together in Christ, united in faith and called to make a
              difference.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Link
                to="/community"
                className="inline-flex items-center gap-2.5 bg-[#E3C15A] hover:bg-gold text-royal font-semibold text-sm px-6 py-3.5 rounded-lg transition-colors"
              >
                <span>Find your place with us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-gold transition-colors"
              >
                <span>Discover our chaplaincy</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="pt-4 flex items-center gap-3.5 text-xs text-slate-300">
              <div className="w-8 h-8 rounded-full border border-white/25 flex items-center justify-center text-gold shrink-0">
                <Cross className="w-3.5 h-3.5" />
              </div>
              <div>
                <p className="font-semibold text-white">A place to belong.</p>
                <p className="text-slate-300">
                  Students, staff and friends — all are welcome.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Arched Patron Saint Card */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              {/* Subtle offset decorative frame */}
              <div className="hidden sm:block absolute -bottom-3 -right-3 w-full h-full rounded-t-full rounded-b-2xl border border-gold/30 pointer-events-none" />

              <div className="relative rounded-t-full rounded-b-2xl overflow-hidden border border-gold/40 bg-[#0D1E54] shadow-xl">
                <img
                  src={stCatherineImg}
                  alt="St. Catherine of Siena"
                  className="w-full h-105 sm:h-115 object-cover object-top"
                />

                {/* Bottom Gradient Overlay */}
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t  from-black/85 via-black/45 to-transparent p-6 pt-16 text-white">
                  <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-gold mb-1">
                    Our Patron Saint
                  </p>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold">
                    St. Catherine of Siena
                  </h2>
                  <p className="text-xs sm:text-sm italic text-slate-200 mt-0.5">
                    “Be who God meant you to be.”
                  </p>
                  <p className="text-[10px] text-slate-400 text-right mt-2">
                    Devotional illustration
                  </p>
                  <PatronSaintFloating />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OVERLAPPING WORSHIP QUICK-STRIP */}
      <section className="px-6 -mt-10 relative z-10">
        <div className="max-w-6xl mx-auto bg-white rounded-xl border border-slate-200/80 shadow-sm px-6 py-5 md:px-8 md:py-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Intro */}
          <div className="md:col-span-4 flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#F5F0DF] text-[#B8963E] flex items-center justify-center shrink-0">
              <Cross className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-serif text-base md:text-lg font-bold text- royal">
                Come, let us worship.
              </h2>
              <p className="text-xs text-slate-500">
                There is a place for you here.
              </p>
            </div>
          </div>

          {/* Holy Mass */}
          <div className="md:col-span-3 md:border-l md:border-slate-200 md:pl-6 flex items-start gap-3">
            <Church className="w-4 h-4 text- university mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-bold text- royal">
                Holy Mass
              </p>
              <p className="text-[11px] text-slate-500">
                Gather with our faith community
              </p>
            </div>
          </div>

          {/* Prayer & fellowship */}
          <div className="md:col-span-3 md:border-l md:border-slate-200 md:pl-6 flex items-start gap-3">
            <Clock className="w-4 h-4 text- university mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-bold text- royal">
                Prayer &amp; fellowship
              </p>
              <p className="text-[11px] text-slate-500">
                Make faith part of your week
              </p>
            </div>
          </div>

          {/* Action Link */}
          <div className="md:col-span-2 md:text-right">
            <Link
              to="/spiritual-life"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text- royal hover:text- university transition-colors"
            >
              <span>Explore spiritual life</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. FOUR COMMUNITY PILLAR CARDS */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-20">
        <SectionHeading
          eyebrow="Faith finds a home here"
          title="One faith. A beautiful community."
          subtitle="A home for spiritual growth, meaningful friendships and a life of service."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {communityPillars.map((pillar) => (
            <FeatureCard key={pillar.title} {...pillar} />
          ))}
        </div>
      </section>

      {/* 4. ONGOING CHURCH CONSTRUCTION SHOWCASE */}
      <section className="max-w-6xl mx-auto px-6 pb-16 md:pb-20">
        <SplitFeatureBox
          imageSrc={constructionConceptImg}
          imageBadge="A vision we can build together"
          imageCaption="Concept image - not the actual project"
          eyebrow="Our ongoing project"
          title="Building a home for worship."
          description="More than bricks and mortar. A place to gather, grow in faith and belong — for generations to come."
          highlightTitle="One community. One faith."
          highlightSub="A shared vision for our church."
          buttonText="Be part of the journey"
          to="/construction"
          footnote="Give financially, donate materials, share your skills."
        />
      </section>

      {/* 5. PURPOSE & PATRON SAINT QUOTE SECTION */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-university">
              You don't have to walk alone
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text- royal leading-tight">
              Your university years.
              <br />A deeper sense of purpose.
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-md">
              Find friendship in a Jumuiya, discover the joy of service, and
              grow into the person God is calling you to be.
            </p>
            <div className="pt-2">
              <Link
                to="/community"
                className="inline-flex items-center gap-2 text-sm font-semibold text- royal hover:text- university transition-colors"
              >
                <span>Meet your community</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Cream Quote Card */}
          <div className="lg:col-span-6">
            <div className="bg-[#FAF7EE] border border-[#EAE2C8] rounded-2xl p-8 md:p-12 text-center">
              <span className="block font-serif text-4xl text- gold leading-none mb-4">
                 “
              </span>
              <blockquote className="font-serif text-xl md:text-2xl font-bold text- royal leading-snug mb-5">
                "Be who God meant you to be
                <br />
                and you will set the world on fire."
              </blockquote>
              <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#B8963E]">
                St. Catherine of Siena &nbsp;•&nbsp; Our Patron Saint
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PRE-FOOTER CALLOUT BANNER */}
      <CalloutBanner
        eyebrow="United in Christ. Growing together."
        title="A faith community. A place to call home."
        buttonText="You belong here"
        to="/contact"
      />
    </div>
  );
}