"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const conditionsList = [
  {
    name: "Headaches & Migraines",
    slug: "headaches-migraines",
    spotTop: "14%",
    spotLeft: "58%",
    summary:
      "Targeted neck mobility, muscle release, and posture correction for tension headaches and cervicogenic symptoms.",
  },
  {
    name: "Neck Pain",
    slug: "neck-pain",
    spotTop: "25%",
    spotLeft: "61%",
    summary:
      "Relief for cervical stiffness, desk strain, and restricted neck rotation through manual therapy and guided exercises.",
  },
  {
    name: "Injuries",
    slug: "injuries",
    spotTop: "41%",
    spotLeft: "49%",
    summary:
      "Structured rehabilitation for sports strains, sprains, and soft-tissue recovery with progressive loading.",
  },
  {
    name: "Back Pain & Sciatica",
    slug: "back-pain-sciatica",
    spotTop: "44%",
    spotLeft: "65%",
    summary:
      "Core stability, decompression guidance, and movement retraining for lower back discomfort and radiating nerve pain.",
  },
  {
    name: "Knee Pain",
    slug: "knee-pain",
    spotTop: "65%",
    spotLeft: "54%",
    summary:
      "Joint support, quadriceps and hip strengthening, and mobility work for everyday and post-injury knee pain.",
  },
  {
    name: "Feet & Ankle Pain",
    slug: "feet-ankle-pain",
    spotTop: "85%",
    spotLeft: "82%",
    summary:
      "Balance retraining, ankle stability work, and targeted care for heel, arch, and ankle stiffness.",
  },
];

export default function Condition() {
  const sectionRef = useRef(null);
  const [selectedSlug, setSelectedSlug] = useState(conditionsList[0].slug);

  const activeCondition =
    conditionsList.find((item) => item.slug === selectedSlug) ||
    conditionsList[0];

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

      tl.from(".condition-copy", {
        opacity: 0,
        duration: 0.7,
      })
        .from(
          ".condition-pill",
          {
            opacity: 0,
            scale: 0.95,
            duration: 0.5,
            stagger: 0.08,
          },
          "-=0.35"
        )
        .from(
          ".condition-figure",
          {
            opacity: 0,
            scale: 0.96,
            duration: 0.8,
          },
          "-=0.5"
        );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="conditions"
      ref={sectionRef}
      className="relative w-full bg-[#dff0eb] py-16 px-6 md:px-12 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="condition-copy lg:col-span-5">
          <h2 className="font-serif text-4xl sm:text-5xl text-slate-900 leading-[1.12] tracking-tight">
            Common areas and symptoms we help.
          </h2>

          <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-md">
            We support everyday pain, sports injuries, mobility problems, and
            recovery needs with physiotherapy, home treatment, OPD
            consultation, and follow-up care.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {conditionsList.map((condition) => {
              const isActive = condition.slug === activeCondition.slug;
              return (
                <button
                  key={condition.slug}
                  type="button"
                  onClick={() => setSelectedSlug(condition.slug)}
                  className={`condition-pill flex items-center gap-2.5 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium shadow-sm ${
                    isActive
                      ? "bg-[#136f63] text-white"
                      : "bg-white text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-slate-900 text-white"
                    }`}
                  >
                    +
                  </span>
                  <span>{condition.name}</span>
                </button>
              );
            })}
          </div>

          <p className="mt-5 text-xs sm:text-sm text-slate-700 bg-white/75 rounded-2xl p-4 border border-white">
            <strong className="font-semibold text-slate-900">
              {activeCondition.name}:
            </strong>{" "}
            {activeCondition.summary}
          </p>

          <div className="mt-6">
            <Link
              href="#appointment"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white text-slate-900 text-xs sm:text-sm font-semibold shadow-sm hover:bg-slate-50"
            >
              Discuss Your Symptoms
            </Link>
          </div>
        </div>

        <div className="condition-figure lg:col-span-7 relative">
          <div className="relative w-full h-[460px] sm:h-[540px] rounded-[2.25rem] overflow-hidden bg-[#cbe3dc] shadow-sm">
            <img
              src="/images/conditions.webp"
              alt="Common pain areas and mobility points across the body"
              className="w-full h-full object-cover object-center"
            />

            {conditionsList.map((spot) => {
              const isSelected = spot.slug === activeCondition.slug;
              return (
                <button
                  key={spot.slug}
                  type="button"
                  aria-label={spot.name}
                  onClick={() => setSelectedSlug(spot.slug)}
                  style={{ top: spot.spotTop, left: spot.spotLeft }}
                  className={`absolute w-6 h-6 rounded-full border-2 flex items-center justify-center shadow-md ${
                    isSelected
                      ? "bg-[#136f63] border-white scale-110"
                      : "bg-white border-[#136f63]/60"
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isSelected ? "bg-white" : "bg-[#136f63]"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}