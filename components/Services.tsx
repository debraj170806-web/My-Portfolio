"use client";

import { services } from "@/data";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "./ui/moving-border";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const [durations, setDurations] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDurations(
      services.map(() => Math.floor(Math.random() * 15000) + 5000)
    );
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });

      tl.from(".services-heading", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
      }).from(
        ".services-grid > *",
        {
          y: 70,
          opacity: 0,
          scale: 0.92,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.15,
        },
        "-=0.5"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="py-20" id="services">
      <h1 className="services-heading text-center font-bold text-4xl md:text-5xl">
        What I
        <span className="text-purple-200"> Bring</span>
      </h1>

      <div className="services-grid w-full mt-12 grid lg:grid-cols-4 grid-cols-1 gap-10">
        {services.map((card, i) => (
          <Button
            key={card.id}
            duration={durations[i] ?? 10000}
            borderRadius="1.75rem"
            className="flex-1 text-white border-neutral-200 dark:border-slate-800"
          >
            <div className="flex lg:flex-row flex-col lg:items-center p-3 py-6 md:p-5 lg:p-10 gap-2">
              <img
                src={card.thumbnail}
                alt={card.title}
                className="lg:w-32 md:w-20 w-16"
              />
              <div className="lg:ms-5">
                <h1 className="text-start text-xl md:text-2xl font-bold">
                  {card.title}
                </h1>
                <p className="text-start text-gray-300 mt-3 font-semibold">
                  {card.desc}
                </p>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default Services;