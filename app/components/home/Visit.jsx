"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const serviceOptions = [
  "Physiotherapy",
  "Massage Therapy",
  "Steam Therapy",
  "Home Treatment",
  "OPD Consultation",
  "Laboratory Support",
];

export default function Visit() {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "Physiotherapy",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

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

      tl.from(".visit-container", {
        opacity: 0,
        scale: 0.98,
        duration: 0.75,
      }).from(
        ".visit-info-card",
        {
          opacity: 0,
          scale: 0.95,
          duration: 0.65,
        },
        "-=0.35"
      );
    },
    { scope: sectionRef }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="appointment"
      ref={sectionRef}
      className="relative w-full bg-white py-20 px-6 md:px-12"
    >
      <div
        id="contact"
        className="visit-container max-w-7xl mx-auto rounded-[2.25rem] bg-[#48776e] overflow-hidden shadow-lg grid grid-cols-1 lg:grid-cols-12"
      >
        <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 text-white flex flex-col justify-center">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#ffe659]">
            BOOK A VISIT
          </p>

          <h2 className="mt-3 font-serif text-4xl sm:text-5xl leading-[1.12] tracking-tight text-white">
            Request an appointment
          </h2>

          <p className="mt-4 text-sm sm:text-base text-white/85 leading-relaxed max-w-md">
            Send your details and the clinic team can confirm the next available
            visit.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="visit-name"
                  className="block text-xs font-semibold text-white mb-2"
                >
                  Your name
                </label>
                <input
                  id="visit-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Ram Shrestha"
                  className="w-full px-5 py-3.5 rounded-full bg-[#e3ecea] text-slate-900 placeholder:text-slate-500 text-sm outline-none focus:ring-2 focus:ring-[#ffe659]"
                />
              </div>

              <div>
                <label
                  htmlFor="visit-phone"
                  className="block text-xs font-semibold text-white mb-2"
                >
                  Phone number
                </label>
                <input
                  id="visit-phone"
                  name="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="e.g. +977 98XXXXXXXX"
                  className="w-full px-5 py-3.5 rounded-full bg-[#e3ecea] text-slate-900 placeholder:text-slate-500 text-sm outline-none focus:ring-2 focus:ring-[#ffe659]"
                />
              </div>
            </div>

            <div className="sm:w-1/2 sm:pr-2">
              <label
                htmlFor="visit-service"
                className="block text-xs font-semibold text-white mb-2"
              >
                Service
              </label>
              <select
                id="visit-service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full px-5 py-3.5 rounded-full bg-[#e3ecea] text-slate-900 text-sm font-medium outline-none focus:ring-2 focus:ring-[#ffe659]"
              >
                {serviceOptions.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="visit-notes"
                className="block text-xs font-semibold text-white"
              >
                How can we help?
              </label>
              <span className="block text-[11px] text-white/75 mt-0.5 mb-2">
                Optional
              </span>
              <textarea
                id="visit-notes"
                name="notes"
                rows={4}
                value={formData.notes}
                onChange={handleChange}
                placeholder="Tell us about pain, mobility concern, or treatment goal."
                className="w-full p-5 rounded-3xl bg-[#e3ecea] text-slate-900 placeholder:text-slate-500 text-sm outline-none resize-y focus:ring-2 focus:ring-[#ffe659]"
              />
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="px-7 py-3.5 rounded-full bg-white text-slate-900 text-sm font-semibold shadow-md hover:bg-slate-100 cursor-pointer"
              >
                Submit Request
              </button>

              {submitted && (
                <span className="text-xs sm:text-sm text-[#ffe659] font-medium">
                  Request received. Our team will contact you shortly.
                </span>
              )}
            </div>
          </form>
        </div>

        <div className="lg:col-span-6 relative min-h-[460px] lg:min-h-full">
          <img
            src="/images/appointment.webp"
            alt="Clinician consulting with patients at Complete Healthcare"
            className="w-full h-full object-cover object-center lg:rounded-l-[2.25rem]"
          />

          <div className="visit-info-card absolute top-[62%] sm:top-[64%] left-[6%] sm:left-[8%] w-[88%] sm:w-[84%] rounded-3xl bg-[#183831]/85 backdrop-blur-md border border-white/15 p-6 sm:p-8 text-white shadow-xl">
            <div className="flex items-center gap-3.5 pb-5 border-b border-white/15">
              <span className="w-8 h-8 shrink-0 rounded-full bg-white text-[#183831] flex items-center justify-center text-sm font-bold">
                +
              </span>
              <div>
                <div className="text-[10px] font-semibold tracking-[0.18em] uppercase text-white/70">
                  PHONE
                </div>
                <a
                  href="tel:+9779849762189"
                  className="text-base sm:text-lg font-medium text-white hover:underline"
                >
                  +977-9849762189
                </a>
              </div>
            </div>

            <div className="pt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <div className="text-[10px] font-semibold tracking-[0.18em] uppercase text-white/70">
                  ADDRESS
                </div>
                <div className="mt-1 text-sm sm:text-base font-medium text-white">
                  Kathmandu-16, Bypass
                </div>
                <a
                  href="https://maps.google.com/?q=Kathmandu-16+Bypass"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-block text-xs text-white/80 hover:text-white underline"
                >
                  Open Google Maps
                </a>
              </div>

              <div>
                <div className="text-[10px] font-semibold tracking-[0.18em] uppercase text-white/70">
                  OFFICE HOURS
                </div>
                <div className="mt-1 text-sm sm:text-base font-medium text-white leading-snug">
                  Daily: 8:00am - 7:00pm
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}