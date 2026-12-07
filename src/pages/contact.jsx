import { useState } from "react";
import {
  MapPin,
  Phone,
  Clock,
  Users,
  Church,
  HeartHandshake,
  CheckCircle2,
  Send,
} from "lucide-react";

import PageBanner from "../components/ui/PageBanner";
import SectionHeading from "../components/ui/SectionHeading";
import FeatureCard from "../components/ui/FeatureCard";
import NoticeStrip from "../components/ui/NoticeStrip";
import CalloutBanner from "../components/ui/CalloutBanner";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [enquiry, setEnquiry] = useState({
    name: "",
    contact: "",
    topic: "Joining a Jumuiya",
    message: "",
  });

  const contactCards = [
    {
      icon: <MapPin className="w-5 h-5" />,
      title: "Where to find us",
      description:
        "Kibabii University, Bungoma County, Kenya. Visit the Catholic Chaplaincy on campus during regular student hours.",
      tintedIcon: true,
    },
    {
      icon: <Phone className="w-5 h-5" />,
      title: "Official contacts",
      description:
        "Verified chaplaincy phone numbers, email addresses and committee contacts will be published here once confirmed.",
      tintedIcon: true,
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: "Office & visiting hours",
      description:
        "Confirmed chaplaincy office hours, Mass schedules and confession times will be listed after approval.",
      tintedIcon: true,
    },
  ];

  const enquiryTopics = [
    {
      icon: <Users className="w-5 h-5" />,
      title: "Join a Jumuiya",
      description:
        "New to campus or looking for a Small Christian Community? Connect with fellow Catholic students.",
      linkText: "Explore our community",
      to: "#community",
    },
    {
      icon: <Church className="w-5 h-5" />,
      title: "Sacraments & pastoral care",
      description:
        "Enquire about catechism, sacramental preparation, or speaking with the chaplaincy team.",
      linkText: "Explore spiritual life",
      to: "#spiritual-life",
    },
    {
      icon: <HeartHandshake className="w-5 h-5" />,
      title: "Church construction project",
      description:
        "Ask questions about pledges, materials or offering your skills to the building committee.",
      linkText: "View church project",
      to: "#construction",
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white">
      {/* 1. PAGE BANNER */}
      <PageBanner
        eyebrow="We would love to hear from you"
        title="Contact & visit."
        subtitle="Reach out to the Kibabii University Catholic Chaplaincy, ask a question, or plan your first visit."
      />

      {/* 2. THREE LOCATION & CONTACT CARDS */}
      <section className="max-w-6xl mx-auto px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactCards.map((card) => (
            <FeatureCard key={card.title} {...card} />
          ))}
        </div>
      </section>

      {/* 3. VERIFICATION NOTICE STRIP */}
      <section className="max-w-6xl mx-auto px-6 pb-14">
        <NoticeStrip
          icon={<Phone className="w-5 h-5" />}
          title="Contact details awaiting confirmation"
          text="Official telephone numbers, email addresses and leadership contacts are being verified and will appear here once approved."
        />
      </section>

      {/* 4. QUICK ENQUIRY FORM & CAMPUS GUIDANCE */}
      <section className="bg-soft-white border-y border-royal/10 py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-university">
              Reach out
            </p>
            <h2 className="font-serif text-3xl font-bold text-royal leading-tight">
              Have a question?
              <br />
              Let&apos;s connect.
            </h2>
            <p className="text-dark-text/80 text-sm md:text-base leading-relaxed">
              Whether you are a first-year student looking for a Jumuiya, a
              staff member, or a supporter of our church construction project,
              you are always welcome at the chaplaincy.
            </p>
            <div className="pt-2 space-y-2 text-sm text-dark-text/80">
              <p>
                <span className="font-semibold text-royal">Campus:</span>{" "}
                Kibabii University, Bungoma, Kenya
              </p>
              <p>
                <span className="font-semibold text-royal">Patron Saint:</span>{" "}
                St. Catherine of Siena
              </p>
            </div>
          </div>

          {/* Right Column: Form Card */}
          <div className="lg:col-span-7 bg-white border border-royal/10 rounded-2xl p-6 md:p-8 shadow-xs">
            {submitted ? (
              <div className="py-6 text-center space-y-3">
                <div className="w-11 h-11 rounded-full bg-gold/20 text-royal flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-royal">
                  Message note prepared
                </h3>
                <p className="text-sm text-dark-text/80 max-w-md mx-auto">
                  Thank you, <span className="font-semibold">{enquiry.name}</span>. Your message regarding{" "}
                  <span className="font-semibold">{enquiry.topic}</span> is ready. Once official chaplaincy email routing is connected, submissions will send directly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setEnquiry({
                      name: "",
                      contact: "",
                      topic: "Joining a Jumuiya",
                      message: "",
                    });
                  }}
                  className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-university hover:text-royal cursor-pointer"
                >
                  Prepare another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-royal mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={enquiry.name}
                      onChange={(e) =>
                        setEnquiry({ ...enquiry, name: e.target.value })
                      }
                      placeholder="Enter your name"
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
                      value={enquiry.contact}
                      onChange={(e) =>
                        setEnquiry({ ...enquiry, contact: e.target.value })
                      }
                      placeholder="e.g. 07XX XXX XXX"
                      className="w-full rounded-lg border border-royal/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-university"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-royal mb-1.5">
                    What can we help you with?
                  </label>
                  <select
                    value={enquiry.topic}
                    onChange={(e) =>
                      setEnquiry({ ...enquiry, topic: e.target.value })
                    }
                    className="w-full rounded-lg border border-royal/20 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-university"
                  >
                    <option value="Joining a Jumuiya">Joining a Jumuiya</option>
                    <option value="Mass & Sacraments">
                      Mass &amp; Sacraments
                    </option>
                    <option value="Church Construction Project">
                      Church Construction Project
                    </option>
                    <option value="General Chaplaincy Enquiry">
                      General Chaplaincy Enquiry
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-royal mb-1.5">
                    Your Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={enquiry.message}
                    onChange={(e) =>
                      setEnquiry({ ...enquiry, message: e.target.value })
                    }
                    placeholder="Write your question or message here..."
                    className="w-full rounded-lg border border-royal/20 px-3.5 py-2.5 text-sm focus:outline-none focus:border-university"
                  />
                </div>

                <div className="pt-1 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-royal hover:bg-university text-white font-semibold text-sm px-6 py-3 rounded-lg transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send enquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 5. QUICK WAYS TO GET STARTED */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-20">
        <SectionHeading
          eyebrow="Explore further"
          title="Looking for something specific?"
          subtitle="Jump straight to the part of our chaplaincy community you want to explore."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {enquiryTopics.map((item) => (
            <FeatureCard key={item.title} {...item} />
          ))}
        </div>
      </section>

      {/* 6. PRE-FOOTER CALLOUT BANNER */}
      <CalloutBanner
        eyebrow="United in Christ. Growing together."
        title="A faith community. A place to call home."
        buttonText="You belong here"
        to="#community"
      />
    </div>
  );
}