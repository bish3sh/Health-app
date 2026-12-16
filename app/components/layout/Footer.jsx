"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const quickLinks = [
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Doctors", href: "#team" },
  { label: "Departments", href: "#find-care" },
  { label: "Clinic & Facilities", href: "#conditions" },
  { label: "Contact", href: "#contact" },
];

const patientServices = [
  { label: "Book Appointment", href: "#appointment" },
  { label: "Patient Portal", href: "/portal" },
  { label: "Laboratory Reports", href: "/sample-reports" },
  { label: "Patient Resources", href: "/resources" },
  { label: "Blog", href: "#blog" },
  { label: "Clinic Videos", href: "#testimonials" },
];

export default function Footer() {
  const footerRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".footer-col", {
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 88%",
          once: true,
        },
      });
    },
    { scope: footerRef }
  );

  return (
    <footer
      ref={footerRef}
      className="relative w-full bg-[#0c3526] text-emerald-50 pt-14 pb-7 px-6 md:px-14"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
        <div className="footer-col lg:col-span-4 space-y-5">
          <Link href="#home" className="inline-flex items-center gap-3.5">
            <div className="w-16 h-11 rounded-lg bg-white p-1 flex items-center justify-center shrink-0 shadow-xs">
              <img
                src="/images/clinic-logo.webp"
                alt="Complete Healthcare Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="text-base font-bold text-white leading-tight">
                Complete Healthcare
              </div>
              <div className="text-xs text-emerald-100/80 mt-0.5">
                Physiotherapy &amp; Rehabilitation
              </div>
            </div>
          </Link>

          <p className="text-sm text-emerald-100/85 max-w-xs leading-relaxed">
            Personalized healthcare and rehabilitation support for individuals and
            families in Kathmandu.
          </p>

          
        </div>

        <div className="footer-col lg:col-span-2">
          <h3 className="text-sm font-bold text-white">Quick Links</h3>
          <ul className="mt-4 space-y-3 text-sm text-emerald-100/80">
            {quickLinks.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col lg:col-span-3">
          <h3 className="text-sm font-bold text-white">Patient Services</h3>
          <ul className="mt-4 space-y-3 text-sm text-emerald-100/80">
            {patientServices.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col lg:col-span-3">
          <h3 className="text-sm font-bold text-white">Get in Touch</h3>
          <ul className="mt-4 space-y-3.5 text-sm text-emerald-100/85">
            <li>
              <a
                href="tel:+9779849762189"
                className="inline-flex items-center gap-2.5 hover:text-white"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4 shrink-0 text-emerald-200/85"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>+977-9849762189</span>
              </a>
            </li>

            <li>
              <a
                href="mailto:completehealthcare20@gmail.com"
                className="inline-flex items-center gap-2.5 hover:text-white break-all"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-4 h-4 shrink-0 text-emerald-200/85"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>completehealthcare20@gmail.com</span>
              </a>
            </li>

            <li className="inline-flex items-center gap-2.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 shrink-0 text-emerald-200/85"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>Kathmandu-16, Bypass</span>
            </li>

            <li className="inline-flex items-center gap-2.5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 shrink-0 text-emerald-200/85"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span>Daily: 8 AM–7 PM</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-100/75">
        <p>© 2026 Complete Healthcare and Rehabilitation Center Pvt. Ltd.</p>
        <div className="flex flex-wrap items-center gap-5">
          <Link href="/privacy" className="hover:text-white">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-white">
            Terms
          </Link>
          <Link href="/design-system" className="hover:text-white">
            Design System
          </Link>
          <Link href="/content-editor-demo" className="hover:text-white">
            Content Editor Demo
          </Link>
        </div>
      </div>
    </footer>
  );
}
