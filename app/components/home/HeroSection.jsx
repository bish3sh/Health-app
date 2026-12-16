"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const highlights = [
  "SAME-DAY APPOINTMENTS",
  "HOME TREATMENT AVAILABLE",
  "OPD AND LAB SUPPORT",
];

export default function HeroSection() {
  const heroRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-heading", {
        opacity: 0,
        top: "30%",
        duration: 0.9,
      })
        .from(
          ".hero-cta",
          {
            opacity: 0,
            scale: 0.95,
            duration: 0.6,
            stagger: 0.12,
          },
          "-=0.45"
        )
        .from(
          ".glass-pill-bar",
          {
            opacity: 0,
            scale: 0.95,
            duration: 0.65,
          },
          "-=0.3"
        );
    },
    { scope: heroRef }
  );

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative w-full h-screen min-h-[700px] overflow-hidden"
    >
      <img
        src="/images/appointment.webp"
        alt="Physiotherapy and Rehabilitation Care in Kathmandu"
        className="absolute top-[0%] left-[0%] w-full h-full object-cover object-center"
      />

      <div className="absolute top-[0%] left-[0%] w-full h-full bg-gradient-to-r from-black/65 via-black/35 to-transparent" />

      <div className="hero-heading absolute top-[24%] md:top-[26%] left-[6%] md:left-[8%] max-w-2xl text-white">
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.15] tracking-tight">
          Physiotherapy and Rehabilitation Care in Kathmandu
        </h1>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="#appointment"
            className="hero-cta flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#ffe659] text-slate-900 font-semibold text-sm shadow-lg hover:bg-[#ffdf2b]"
          >
            <span>Book Appointment</span>
          </Link>

          <Link
            href="#services"
            className="hero-cta px-7 py-3.5 rounded-full bg-white text-slate-900 font-semibold text-sm shadow-lg hover:bg-slate-100"
          >
            View Services
          </Link>
        </div>
      </div>

      {/* <div className="glass-pill-bar absolute top-[82%] sm:top-[84%] left-[5%] md:left-[15%] lg:left-[18%] w-[90%] md:w-[70%] lg:w-[64%] rounded-full bg-white/20 backdrop-blur-md border border-white/35 shadow-lg text-white px-4 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between">
          {highlights.map((item, index) => (
            <div
              key={item}
              className="flex-1 w-full flex items-center justify-center relative py-1 sm:py-0"
            >
              <div className="flex items-center justify-center gap-2 px-3">
                
                <span className="text-[12px] font-semibold tracking-wider uppercase text-center leading-tight">
                  {item}
                </span>
              </div>

              {index < highlights.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute top-[18%] left-[100%] h-[64%] w-px bg-white/40"
                />
              )}
            </div>
          ))}
        </div>
      </div> */}

      {/* <a
        href="https://wa.me/9779849762189"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#136f63] text-white text-sm font-medium shadow-xl hover:bg-[#0f594f]"
      >
        <span>Chat on WhatsApp</span>
      </a> */}
    </section>
  );
}