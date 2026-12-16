"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const clinicVideos = [
  {
    title: "Clinic Care Video",
    description:
      "A short look at care and rehabilitation support at the clinic.",
    videoSrc: "/videos/testimonial-1.mp4",
    poster: "/images/video-poster-1.jpg",
    originalUrl: "/videos/testimonial-2.mp4",
  },
  {
    title: "Services and Clinic Update",
    description:
      "An update from Complete Healthcare about available care and outpatient support.",
    videoSrc: "/videos/testimonial-2.mp4",
    poster: "/images/video-poster-2.jpg",
    originalUrl: "/videos/testimonial-2.mp4",
  },
  {
    title: "Recovery Care and Follow-up",
    description:
      "A clinic video about rehabilitation care, follow-up, and patient support.",
    videoSrc: "/videos/testimonial-3.mp4",
    poster: "/images/video-poster-3.jpg",
    originalUrl: "/videos/testimonial-3.mp4",
  },
];

export default function Testimonial() {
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

      tl.from(".videos-header", {
        opacity: 0,
        duration: 0.7,
      }).from(
        ".video-card",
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
      id="testimonials"
      ref={sectionRef}
      className="relative w-full bg-white py-20 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="videos-header flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#136f63]">
            FROM THE CLINIC
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-slate-900 leading-[1.15] tracking-tight">
              Clinic videos and patient care updates
            </h2>
          </div>

          <Link
            href="/videos"
            className="text-sm font-medium text-[#136f63] hover:underline self-start sm:self-auto"
          >
            Visit the video library →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {clinicVideos.map((item) => (
            <article
              key={item.title}
              className="video-card rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-2xs flex flex-col justify-between"
            >
              <div className="w-full h-56 bg-[#113a2e]">
                <video
                  controls
                  preload="metadata"
                  poster={item.poster}
                  className="w-full h-full object-contain bg-[#113a2e]"
                >
                  <source src={item.videoSrc} type="video/mp4" />
                  Your browser does not support HTML5 video.
                </video>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-xl text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5">
                  <a
                    href={item.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#136f63] hover:underline"
                  >
                    <span>Open original video</span>
                    <span>→</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}