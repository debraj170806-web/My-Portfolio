"use client";
import React, { useEffect, useRef } from "react";

import { AnimatePresence, motion } from "motion/react";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Approach = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });

      tl.from(".approach-heading", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
      }).from(
        ".approach-card",
        {
          y: 80,
          opacity: 0,
          scale: 0.92,
          duration: 1,
          ease: "power3.out",
          stagger: 0.2,
        },
        "-=0.5"
      );

      // Badge float only runs while the section is on screen
      gsap.to(".approach-badge", {
        y: -8,
        duration: 1.6,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.3,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "bottom top",
          toggleActions: "play pause resume pause",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-20">
      <h1 className="approach-heading text-center font-bold text-4xl md:text-5xl">
        My <span className="text-purple-300">Approach</span>
      </h1>
      <div
        className="my-20 flex flex-col lg:flex-row items-center
       justify-center gap-4"
      >
        <Card
          title="Research & Inspiration"
          icon={<AceternityIcon order="Phase 1" />}
          description="Exploring ideas, gathering creative references, and understanding project requirements.
          Identifying the target audience, core objectives,
          and key functionalities to establish a strong foundation before moving forward."
        >
          <CanvasRevealEffect
            animationSpeed={5.1}
            containerClassName="bg-emerald-900"
          />
        </Card>
        <Card
          title="Planning & Design"
          icon={<AceternityIcon order="Phase 2" />}
          description="Structuring the project, defining essential features, and creating thoughtful layouts.
          Focusing on user experience, visual consistency, navigation, and overall design direction to build a clear roadmap."
        >
          <CanvasRevealEffect
            animationSpeed={4.1}
            containerClassName="bg-[#ff6347]"
            colors={[[255, 190, 175]]}
            dotSize={5}
          />
        </Card>
        <Card
          title="Development & Launch"
          icon={<AceternityIcon order="Phase 3" />}
          description="Transforming designs into functional experiences using modern technologies.
         Implementing features, optimizing performance, testing functionality, fixing issues, and deploying the final product for real-world use."
        >
          <CanvasRevealEffect
            animationSpeed={3.1}
            containerClassName="bg-sky-600"
            colors={[[125, 211, 252]]}
          />
        </Card>
      </div>
    </section>
  );
};

const Card = ({
  title,
  icon,
  children,
  description,
}: {
  title: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
  description: string;
}) => {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="approach-card border border-black/[0.2] group/canvas-card flex items-center
       justify-center dark:border-white/[0.2]  max-w-sm w-full mx-auto 
       p-4 relative lg:h-[35rem] rounded-3xl"
    >
      <Icon className="absolute h-6 w-6 -top-3 -left-3 dark:text-white text-black" />
      <Icon className="absolute h-6 w-6 -bottom-3 -left-3 dark:text-white text-black" />
      <Icon className="absolute h-6 w-6 -top-3 -right-3 dark:text-white text-black" />
      <Icon className="absolute h-6 w-6 -bottom-3 -right-3 dark:text-white text-black" />

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-full w-full absolute inset-0"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20">
        <div
          className="text-center group-hover/canvas-card:-translate-y-4
        absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]
         group-hover/canvas-card:opacity-0 transition duration-200 w-full
           mx-auto flex items-center justify-center"
        >
          {icon}
        </div>
        <h2 className="dark:text-white opacity-0 group-hover/canvas-card:opacity-100 relative z-10 text-black mt-4  font-bold group-hover/canvas-card:text-white group-hover/canvas-card:-translate-y-2 transition duration-200 text-center text-3xl">
          {title}
        </h2>
        <h2
          className="text-sm dark:text-white  opacity-0 group-hover/canvas-card:opacity-100 relative z-10 text-black mt-4  font-bold group-hover/canvas-card:text-white group-hover/canvas-card:-translate-y-2 transition duration-200 text-center"
          style={{ color: "#e4ecff" }}
        >
          {description}
        </h2>
      </div>
    </div>
  );
};

const AceternityIcon = ({ order }: { order: string }) => {
  return (
    <div className="approach-badge">
      <button className="relative inline-flex h-12 overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50">
        <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
        <span
          className="inline-flex h-full w-full cursor-pointer
         items-center justify-center rounded-full text-2xl font-bold
          bg-slate-950 px-5 py-2  font-medium text-white
           backdrop-blur-3xl"
        >
          {order}
        </span>
      </button>
    </div>
  );
};

export const Icon = ({ className, ...rest }: any) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className={className}
      {...rest}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
    </svg>
  );
};

export default Approach;