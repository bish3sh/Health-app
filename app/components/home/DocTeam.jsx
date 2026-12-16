"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function DocTeam() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".doc-card", {
        opacity: 0,
        scale: 0.97,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="team"
      ref={sectionRef}
      className="relative w-full bg-white py-16 px-6 md:px-12"
    >
      <div className="max-w-6xl mx-auto">
        <div className="doc-card rounded-3xl bg-[#f5f7f5] border border-slate-100 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5">
            <div className="rounded-2xl overflow-hidden bg-white h-72 sm:h-80">
              <img
                src="/images/clinic-profile.webp"
                alt="Sudeep Dhital - Physiotherapy & Rehabilitation Care"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="md:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#136f63]">
              — MEET THE TEAM
            </p>

            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-slate-900">
              Sudeep Dhital
            </h2>

            <p className="mt-1 text-sm font-medium text-[#136f63]">
              Physiotherapy &amp; Rehabilitation Care
            </p>

            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
              Sudeep Dhital supports patients in Kathmandu with hands-on
              physiotherapy, rehabilitation guidance, OPD consultation, home
              treatment planning, acupuncture, cupping, dry needling, and
              follow-up care.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="#appointment"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#136f63] text-white text-sm font-medium hover:bg-[#0f594f]"
              >
                Book a visit
              </Link>

              <Link
                href="/doctors/sudeep-dhital"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-800 text-sm font-medium hover:bg-slate-50"
              >
                View profile
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}