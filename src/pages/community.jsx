import { Users, BookOpen, HandHeart } from "lucide-react";

import PageBanner from "../components/ui/PageBanner";
import SectionHeading from "../components/ui/SectionHeading";
import FeatureCard from "../components/ui/FeatureCard";
import JumuiyaCard from "../components/ui/JumuiyaCard";
import CalloutBanner from "../components/ui/CalloutBanner";

export default function OurCommunity() {
  const communityMinistries = [
    {
      icon: <Users className="w-5 h-5" />,
      title: "Jumuiyas",
      description:
        "Small Christian communities bring faith closer to everyday life through shared prayer, Scripture and friendship.",
      linkText: "Explore our ten Jumuiyas",
      to: "#jumuiyas",
    },
    {
      icon: <BookOpen className="w-5 h-5" />,
      title: "Choir & liturgical ministries",
      description:
        "Use your gifts in music, reading and the service of the liturgy. Discover a meaningful way to participate.",
      linkText: "Ask how to get involved",
      to: "#contact",
    },
    {
      icon: <HandHeart className="w-5 h-5" />,
      title: "Service & outreach",
      description:
        "Put faith into action through compassion, practical help and a commitment to the dignity of our neighbours.",
      linkText: "Ask how to get involved",
      to: "#contact",
    },
  ];

  // Generated cleanly for Jumuiya 01 through Jumuiya 10 — easy to update once confirmed
  const jumuiyas = Array.from({ length: 10 }, (_, index) => {
    const number = String(index + 1).padStart(2, "0");
    return {
      id: number,
      status: "Name awaiting confirmation",
      name: `Jumuiya ${number}`,
      patron: "Patron saint to be confirmed",
      to: `#jumuiya-${number}`,
    };
  });

  return (
    <div className="bg-white">
      {/* 1. PAGE BANNER */}
      <PageBanner
        eyebrow="Belong. Grow. Serve."
        title="There is a place for you here."
        subtitle="University is a journey. Share it with a community rooted in faith and friendship."
      />

      {/* 2. THREE COMMUNITY PILLAR CARDS */}
      <section className="max-w-6xl mx-auto px-6 pt-14 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {communityMinistries.map((item) => (
            <FeatureCard key={item.title} {...item} />
          ))}
        </div>
      </section>

      {/* 3. TEN JUMUIYAS GRID */}
      <section id="jumuiyas" className="max-w-6xl mx-auto px-6 py-12">
        <SectionHeading
          eyebrow="Small Christian Communities"
          title="Our ten Jumuiyas."
          subtitle="Each Jumuiya gathers students in prayer, Bible sharing and mutual support across campus."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {jumuiyas.map((jumuiya) => (
            <JumuiyaCard
              key={jumuiya.id}
              status={jumuiya.status}
              name={jumuiya.name}
              patron={jumuiya.patron}
              to={jumuiya.to}
            />
          ))}
        </div>
      </section>

      {/* 4. CONTAINED "NEW TO THE CHAPLAINCY?" BANNER */}
      <section className="px-6 pt-6 pb-16">
        <CalloutBanner
          contained
          icon={<Users className="w-6 h-6" />}
          title="New to the chaplaincy?"
          description="Start by joining a gathering or visiting the chaplaincy. You don't need to have it all figured out."
          buttonText="Let's connect"
          to="#contact"
        />
        <p className="text-center text-xs text-dark-text/60 mt-4">
          Specific Jumuiya names, group leaders and meeting times will be
          published once verified.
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