import { Calendar, Cross, Users, HeartHandshake } from "lucide-react";

import PageBanner from "../components/ui/PageBanner";
import SectionHeading from "../components/ui/SectionHeading";
import EmptyStateBox from "../components/ui/EmptyStateBox";
import FeatureCard from "../components/ui/FeatureCard";
import CalloutBanner from "../components/ui/CalloutBanner";

export default function Events() {
  const regularGatherings = [
    {
      icon: <Cross className="w-5 h-5" />,
      title: "Sunday & weekday liturgy",
      description:
        "Gathering regularly around the Eucharist and the Word of God as one university family.",
      linkText: "Explore spiritual life",
      to: "#spiritual-life",
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Jumuiya gatherings",
      description:
        "Weekly Small Christian Community prayer, Bible sharing and fellowship across campus.",
      linkText: "Explore our Jumuiyas",
      to: "#community",
    },
    {
      icon: <HeartHandshake className="w-5 h-5" />,
      title: "Retreats, recollection & outreach",
      description:
        "Seasonal days of reflection, charity visits and campus-wide Catholic student celebrations.",
      linkText: "Ask at the chaplaincy",
      to: "#contact",
    },
  ];

  return (
    <div className="bg-white">
      {/* 1. PAGE BANNER */}
      <PageBanner
        eyebrow="Gather. Celebrate. Serve."
        title="Life together."
        subtitle="Stay connected with liturgies, fellowships, retreats and chaplaincy announcements."
      />

      {/* 2. UPCOMING EVENTS & NOTICES EMPTY STATE */}
      <section className="max-w-6xl mx-auto px-6 pt-14 pb-10">
        <EmptyStateBox
          icon={<Calendar className="w-6 h-6" />}
          title="Upcoming events & notices"
          description="Confirmed dates, venues and announcements for the semester will be published here once approved by the chaplaincy."
          buttonText="Enquire at the chaplaincy"
          to="#contact"
        />
      </section>

      {/* 3. RHYTHM OF OUR CHAPLAINCY LIFE */}
      <section className="max-w-6xl mx-auto px-6 pt-6 pb-20">
        <SectionHeading
          eyebrow="Throughout the semester"
          title="The rhythm of our life together."
          subtitle="Even when special events are being scheduled, our core community gatherings remain at the heart of campus life."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {regularGatherings.map((item) => (
            <FeatureCard key={item.title} {...item} />
          ))}
        </div>
      </section>

      {/* 4. PRE-FOOTER CALLOUT BANNER */}
      <CalloutBanner
        eyebrow="United in Christ. Growing together."
        title="A faith community. A place to call home."
        buttonText="You belong here"
        to="#contact"
      />
    </div>
  );
}