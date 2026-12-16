"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function HeroAbout() {
  const sectionRef = useRef(null);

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

      tl.from(".about-photo", {
        opacity: 0,
        scale: 0.96,
        duration: 0.75,
      }).from(
        ".about-content",
        {
          opacity: 0,
          duration: 0.7,
        },
        "-=0.4"
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full bg-[#fafaf7] py-20 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="about-photo lg:col-span-6">
          <div className="rounded-3xl overflow-hidden shadow-sm bg-white">
            <img
              src="/images/heroAb.webp"
              alt="Clinician consulting with patients on their first visit"
              className="w-full h-[360px] sm:h-[440px] object-cover object-center"
            />
          </div>
        </div>

        <div className="about-content lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#136f63]">
          ABOUT THE CLINIC
          </p>

          <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-slate-900 leading-[1.15] tracking-tight">
            What happens on your first visit?
          </h2>

          <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed">
            We start by asking what&apos;s bothering you and which activities
            have become harder. The team checks how you move, then talks you
            through your options and what you can do between visits.
          </p>

          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            Complete Healthcare and Rehabilitation Center is in Kathmandu-16,
            Bypass. Alongside physiotherapy and rehabilitation, the clinic offers
            OPD consultations, home treatment, and laboratory support.
          </p>

          <div className="mt-7">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white border border-slate-200 text-slate-800 text-sm font-medium shadow-2xs hover:bg-slate-50"
            >
              <span>About Complete Healthcare</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}