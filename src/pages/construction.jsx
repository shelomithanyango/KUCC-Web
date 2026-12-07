import { useState } from "react";
import {
  Heart,
  Blocks,
  HandHeart,
  Church,
  Calendar,
  Users,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import PageBanner from "../components/ui/PageBanner";
import SectionHeading from "../components/ui/SectionHeading";
import SplitFeatureBox from "../components/ui/SplitFeatureBox";
import FeatureCard from "../components/ui/FeatureCard";
import CalloutBanner from "../components/ui/CalloutBanner";

// Replace with your verified conceptual church image in src/assets/
import constructionConceptImg from "../assets/construction.jpeg";

export default function Construction() {
  const [activeTab, setActiveTab] = useState("financial");
  const [showPledgeForm, setShowPledgeForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    contact: "",
    supportType: "Financial contribution",
    details: "",
  });

  const tabs = [
    {
      id: "financial",
      label: "Financial contributions",
      icon: <Heart className="w-4 h-4" />,
      heading: "Help lay the foundation.",
      description:
        "Every contribution brings our community closer to a dedicated place of worship. Official M-Pesa Paybill or Till details will appear here after verification.",
      buttonText: "Prepare a pledge",
    },
    {
      id: "materials",
      label: "Building materials",
      icon: <Blocks className="w-4 h-4" />,
      heading: "Contribute essential materials.",
      description:
        "Cement, ballast, timber, roofing sheets, and fittings directly advance each construction phase. Indicate the materials you wish to offer below.",
      buttonText: "Offer building materials",
    },
    {
      id: "skills",
      label: "Skills & services",
      icon: <HandHeart className="w-4 h-4" />,
      heading: "Build with your God-given gifts.",
      description:
        "Engineering, architecture, masonry, logistics, or student volunteer support — share your time and expertise with the project committee.",
      buttonText: "Offer skills or services",
    },
  ];

  const currentTab = tabs.find((tab) => tab.id === activeTab);

  const infoCards = [
    {
      icon: <Blocks className="w-5 h-5" />,
      title: "Materials currently needed",
      description:
        "The approved materials list and quantities will be published after confirmation by the construction committee.",
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      title: "Progress & project updates",
      description:
        "Actual site photographs and dated construction updates will be added here. The image above is conceptual.",
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Speak with the committee",
      description:
        "Visit the chaplaincy at Kibabii University to ask about the construction project and the designated committee.",
      linkText: "Contact information",
      to: "#contact",
    },
  ];

  const handleOpenPledge = () => {
    setFormData((prev) => ({
      ...prev,
      supportType: currentTab.label,
    }));
    setSubmitted(false);
    setShowPledgeForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white">
      {/* 1. PAGE BANNER */}
      <PageBanner
        eyebrow="Faith in action"
        title="Building a home for worship."
        subtitle="A shared vision. A lasting legacy. A place for every member of our faith community."
      />

      {/* 2. ONGOING PROJECT SHOWCASE */}
      <section className="max-w-6xl mx-auto px-6 pt-14 pb-10">
        <SplitFeatureBox
          imageSrc={constructionConceptImg}
          imageBadge="A vision we can build together"
          imageCaption="Concept image - not the actual project"
          eyebrow="Our ongoing project"
          title="Building a home for worship."
          description="More than bricks and mortar. A place to gather, grow in faith and belong — for generations to come."
          highlightTitle="One community. One faith."
          highlightSub="A shared vision for our church."
          buttonText="Prepare a pledge"
          to="#ways-to-build"
          footnote="Give financially, donate materials, share your skills."
        />
      </section>

      {/* 3. INTERACTIVE WAYS TO BUILD TOGETHER */}
      <section id="ways-to-build" className="max-w-6xl mx-auto px-6 py-12">
        <SectionHeading
          eyebrow="Every gift makes a difference"
          title="Many ways to build together."
          subtitle="No registration needed to prepare a pledge or an offer of support."
        />

        {/* Tab Selector */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setShowPledgeForm(false);
                }}
                className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-lg text-sm font-semibold border transition-colors cursor-pointer ${
                  isActive
                    ? "bg-royal text-white border-royal shadow-xs"
                    : "bg-white text-dark-text border-royal/15 hover:border-university/40"
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Card + Transparency Split */}
        <div className="bg-soft-white border border-royal/10 rounded-2xl p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Tab Details */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="font-serif text-2xl font-bold text-royal">
              {currentTab.heading}
            </h3>
            <p className="text-dark-text/80 text-sm md:text-base leading-relaxed">
              {currentTab.description}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={handleOpenPledge}
                className="inline-flex items-center gap-2 bg-royal hover:bg-university text-white text-sm font-semibold px-6 py-3 rounded-lg transition-colors cursor-pointer"
              >
                <span>{currentTab.buttonText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Side: Transparency Box */}
          <div className="lg:col-span-6 lg:border-l lg:border-royal/10 lg:pl-8 space-y-3">
            <div className="w-9 h-9 rounded-lg bg-gold/15 text-royal flex items-center justify-center">
              <Church className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-lg font-bold text-royal">
              Transparency at every step
            </h4>
            <p className="text-dark-text/80 text-sm leading-relaxed">
              Verified fundraising totals, project milestones and committee
              contacts are awaiting confirmation. No payments are collected on
              this website.
            </p>
          </div>

          {/* Inline No-Registration Pledge Form */}
          {showPledgeForm && (
            <div className="lg:col-span-12 pt-6 border-t border-royal/10">
              {submitted ? (
                <div className="bg-white border border-gold/50 rounded-xl p-6 flex items-start gap-3.5">
                  <CheckCircle2 className="w-5 h-5 text-university mt-0.5 shrink-0" />
                  <div>
                    <h4 className="font-serif text-base font-bold text-royal">
                      Pledge summary prepared
                    </h4>
                    <p className="text-sm text-dark-text/80 mt-1">
                      Thank you, <span className="font-semibold">{formData.fullName}</span>. Your offer under{" "}
                      <span className="font-semibold">{formData.supportType}</span> has been recorded locally for follow-up once official committee contacts are published.
                    </p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-white border border-royal/10 rounded-xl p-6 grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  <div>
                    <label className="block text-xs font-semibold text-royal mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      placeholder="e.g. Jane Wanjiku"
                      className="w-full rounded-lg border border-royal/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-university"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-royal mb-1.5">
                      Phone or Email
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.contact}
                      onChange={(e) =>
                        setFormData({ ...formData, contact: e.target.value })
                      }
                      placeholder="e.g. 07XX XXX XXX"
                      className="w-full rounded-lg border border-royal/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-university"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-royal mb-1.5">
                      Pledge or Offer Details ({formData.supportType})
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={formData.details}
                      onChange={(e) =>
                        setFormData({ ...formData, details: e.target.value })
                      }
                      placeholder="Share your intended pledge amount, materials, or skills..."
                      className="w-full rounded-lg border border-royal/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-university"
                    />
                  </div>

                  <div className="md:col-span-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setShowPledgeForm(false)}
                      className="px-4 py-2 text-sm text-dark-text/70 hover:text-royal cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="bg-gold hover:bg-gold/90 text-royal font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
                    >
                      Save pledge summary
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 4. THREE PROJECT INFO CARDS */}
      <section className="max-w-6xl mx-auto px-6 pt-4 pb-16 md:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {infoCards.map((card) => (
            <FeatureCard key={card.title} {...card} />
          ))}
        </div>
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