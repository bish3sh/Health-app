"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  // { label: "Conditions", href: "#conditions" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const navRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(navRef.current, {
        top: "-8%",
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      });

      ScrollTrigger.create({
        start: 10,
        onEnter: () => {
          gsap.to(navRef.current, {
            backgroundColor: "#ffffff",
            color: "#1e293b",
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(".nav-link", {
            color: "#1e293b",
            duration: 0.3,
          });
          gsap.to(".brand-text", {
            color: "#1e293b",
            duration: 0.3,
          });
          gsap.to(".phone-icon-btn", {
            backgroundColor: "#f1f5f9",
            borderColor: "#cbd5e1",
            color: "#1e293b",
            duration: 0.3,
          });
        },
        onLeaveBack: () => {
          gsap.to(navRef.current, {
            backgroundColor: "rgba(255, 255, 255, 0)",
            color: "#ffffff",
            boxShadow: "none",
            duration: 0.3,
            ease: "power2.out",
          });
          gsap.to(".nav-link", {
            color: "#ffffff",
            duration: 0.3,
          });
          gsap.to(".brand-text", {
            color: "#ffffff",
            duration: 0.3,
          });
          gsap.to(".phone-icon-btn", {
            backgroundColor: "rgba(255, 255, 255, 0.15)",
            borderColor: "rgba(255, 255, 255, 0.35)",
            color: "#ffffff",
            duration: 0.3,
          });
        },
      });
    },
    { scope: navRef }
  );

  return (
    <header
      ref={navRef}
      className="fixed top-[0%] left-[0%] z-50 w-full bg-transparent text-white px-6 md:px-12 py-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="#home" className="flex items-center gap-3">
          <img
            src="/images/clinic-logo.webp"
            alt="Complete Healthcare Logo"
            className="w-auto h-10 object-cover"
          />
          <span className="brand-text font-serif text-xl tracking-tight text-white">
            Complete Healthcare
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="nav-link text-sm font-medium text-white hover:opacity-80"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+9779849762189"
            aria-label="Call clinic"
            className="phone-icon-btn w-11 h-11 rounded-full bg-white/15 backdrop-blur-md border border-white/35 flex items-center justify-center text-white shadow-md hover:opacity-90"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </a>

          <Link
            href="#appointment"
            className="flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#ffe659] text-slate-900 font-semibold text-sm shadow-lg hover:bg-[#ffdf2b]"
          >
            <span>Book Appointment</span>
          </Link>
        </div>
      </div>
    </header>
  );
}