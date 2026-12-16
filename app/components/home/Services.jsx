"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const servicesData = [
  {
    title: "Physiotherapy",
    description:
      "Movement recovery, strengthening, mobility support, and pain-focused rehabilitation.",
    image: "/images/physio.webp",
    href: "/service?index=0",
    highlighted: false,
  },
  {
    title: "Massage Therapy",
    description:
      "Hands-on muscle relief and relaxation therapy for stiffness, strain, and stress.",
    image: "/images/massage.webp",
    href: "/service?index=1",
    highlighted: true,
  },
  {
    title: "Steam Therapy",
    description:
      "Warmth-based wellness support designed to ease tension and promote comfort.",
    image: "/images/steam.webp",
    href: "/service?index=2",
    highlighted: false,
  },
  {
    title: "Home Treatment",
    description:
      "Therapy care arranged for patients who need support at home.",
    image: "/images/clinic-home.webp",
    href: "/service?index=3",
    highlighted: false,
  },
];

export default function Services() {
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

      tl.from(".services-header", {
        opacity: 0,
        duration: 0.7,
      }).from(
        ".service-card",
        {
          opacity: 0,
          scale: 0.96,
          duration: 0.65,
          stagger: 0.14,
        },
        "-=0.35"
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full bg-[#fafaf7] py-20 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="services-header text-center max-w-2xl mx-auto mb-14">
          <h2 className="font-serif text-4xl sm:text-5xl text-slate-900 leading-[1.15] tracking-tight">
            Begin your journey to better health.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-500">
            Choose clinic-based care or home treatment, with clear next steps and
            practical follow-up.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesData.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className={`service-card group rounded-3xl p-4 flex flex-col items-center text-center border ${
                service.highlighted
                  ? "bg-[#e3f1ed] border-[#cde4dd]"
                  : "bg-white border-slate-100 shadow-sm"
              }`}
            >
              <div className="relative w-full h-72 rounded-2xl overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105"
                />
                
              </div>

              <h3 className="mt-7 font-serif text-xl text-slate-900">
                {service.title}
              </h3>

              <p className="mt-2.5 px-2 text-xs sm:text-sm text-slate-500 leading-relaxed">
                {service.description}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/services"
            className="px-6 py-2.5 rounded-full bg-[#e3f1ed] text-slate-700 text-xs sm:text-sm font-medium hover:bg-[#d3e8e2]"
          >
            See more services
          </Link>
        </div>
      </div>
    </section>
  );
}