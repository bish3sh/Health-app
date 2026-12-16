"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const careOptions = [
  {
    id: "physiotherapy",
    tabTitle: "Physiotherapy",
    tabSubtitle: "Pain, stiffness, or injury",
    eyebrow: "Physiotherapy",
    heading: "Physiotherapy",
    description:
      "Hands-on assessment, strengthening, and movement support for pain, stiffness, or an injury.",
    image: "/images/physio.webp",
    exploreHref: "/service?index=0",
  },
  {
    id: "rehabilitation",
    tabTitle: "Rehabilitation",
    tabSubtitle: "Recovery and everyday movement",
    eyebrow: "Rehabilitation",
    heading: "Rehabilitation",
    description:
      "Structured recovery programs to rebuild balance, endurance, and confidence after surgery or illness.",
    image: "/images/rehab.webp",
    exploreHref: "/service?index=0",
  },
  {
    id: "home-treatment",
    tabTitle: "Home treatment",
    tabSubtitle: "When travel is difficult",
    eyebrow: "Home treatment",
    heading: "Home treatment",
    description:
      "Personalized physiotherapy and mobility sessions brought directly to your home in Kathmandu.",
    image: "/images/clinic-home.webp",
    exploreHref: "/service?index=3",
  },
  {
    id: "opd-consultation",
    tabTitle: "OPD consultation",
    tabSubtitle: "Questions about where to start",
    eyebrow: "OPD consultation",
    heading: "OPD consultation",
    description:
      "Clear clinical evaluation, symptom review, and guidance on the right care path and lab support.",
    image: "/images/clinic-opd.webp",
    exploreHref: "/services",
  },
];

export default function FindCare() {
  const sectionRef = useRef(null);
  const [activeId, setActiveId] = useState(careOptions[0].id);

  const activeCare =
    careOptions.find((item) => item.id === activeId) || careOptions[0];

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      tl.from(".findcare-header", {
        opacity: 0,
        duration: 0.7,
      })
        .from(
          ".care-tab",
          {
            opacity: 0,
            scale: 0.97,
            duration: 0.5,
            stagger: 0.1,
          },
          "-=0.35"
        )
        .from(
          ".care-panel",
          {
            opacity: 0,
            scale: 0.98,
            duration: 0.65,
          },
          "-=0.25"
        );
    },
    { scope: sectionRef }
  );

  const handleSelectCare = (id) => {
    setActiveId(id);
    gsap.fromTo(
      ".care-image",
      { opacity: 0.65 },
      { opacity: 1, duration: 0.35, ease: "power2.out" }
    );
  };

  return (
    <section
      id="find-care"
      ref={sectionRef}
      className="relative w-full bg-white py-20 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="findcare-header flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#136f63]">
            FIND CARE
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-slate-900 tracking-tight">
              What brings you in?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-500">
              Compare ways to get care at the clinic or at home.
            </p>
          </div>

          <Link
            href="/services"
            className="text-sm font-medium text-[#136f63] hover:underline self-start sm:self-auto"
          >
            View all services →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {careOptions.map((option) => {
            const isSelected = option.id === activeCare.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleSelectCare(option.id)}
                className={`care-tab text-left rounded-2xl p-4 border flex items-start gap-3.5 ${
                  isSelected
                    ? "bg-[#eef7f4] border-[#136f63]/50 shadow-sm"
                    : "bg-white border-slate-200 hover:border-slate-300"
                }`}
              >
                
                <div>
                  <div className="text-sm font-semibold text-slate-900">
                    {option.tabTitle}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    {option.tabSubtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="care-panel rounded-3xl bg-[#f5f7f5] border border-slate-100 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 p-4 sm:p-5">
            <div className="w-full h-64 sm:h-72 rounded-2xl overflow-hidden bg-slate-200">
              <img
                src={activeCare.image}
                alt={activeCare.heading}
                className="care-image w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
            <span className="text-xs font-semibold text-[#136f63]">
              {activeCare.eyebrow}
            </span>
            <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-slate-900">
              {activeCare.heading}
            </h3>
            <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
              {activeCare.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={activeCare.exploreHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#136f63] text-white text-sm font-medium hover:bg-[#0f594f]"
              >
                <span>Explore care</span>

              </Link>

              <Link
                href="#appointment"
                className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-white border border-slate-200 text-slate-800 text-sm font-medium hover:bg-slate-50"
              >
                Book a visit
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}