"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";
import { Code2 } from "lucide-react";
import { VscVscode } from "react-icons/vsc";
import {
  SiGit,
  SiGithub,
  SiPython,
  SiMysql,
  SiMongodb,
  SiReact,
  SiNodedotjs,
  SiNextdotjs,
  SiTypescript,
  SiJavascript, 
  SiVercel,
} from "react-icons/si";

const iconMap: Record<string, React.ElementType> = {
  vscode: VscVscode,
  git: SiGit,
  github: SiGithub,
  python: SiPython,
  mysql: SiMysql,
  mongodb: SiMongodb,
  react: SiReact,
  node: SiNodedotjs,
  next: SiNextdotjs,
  ts: SiTypescript,
  js: SiJavascript,
  vercel: SiVercel,
   
};

type Item = {
  name: string;
  icon: string;
  color: string;
};

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "slow",
  pauseOnHover = true,
  className,
}: {
  items: Item[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const scrollerRef = React.useRef<HTMLUListElement>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    if (containerRef.current && scrollerRef.current) {
      Array.from(scrollerRef.current.children).forEach((item) => {
        scrollerRef.current?.appendChild(item.cloneNode(true));
      });

      containerRef.current.style.setProperty(
        "--animation-direction",
        direction === "left" ? "forwards" : "reverse"
      );
      containerRef.current.style.setProperty(
        "--animation-duration",
        speed === "fast" ? "20s" : speed === "normal" ? "40s" : "60s"
      );
      setStart(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)]",
        className
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-4",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {items.map((tool, idx) => {
          const Icon = iconMap[tool.icon] ?? Code2;
          return (
            <li
              key={`${tool.name ?? "tool"}-${idx}`}
              className="group flex h-[120px] w-[120px] shrink-0 flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-[linear-gradient(145deg,#1a1a2e,#0b0b14)] transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/50 hover:shadow-[0_0_30px_-8px_rgba(168,85,247,0.5)] md:h-[130px] md:w-[130px]"
            >
              <Icon
                size={36}
                style={{ color: tool.color }}
                className="transition-transform duration-300 group-hover:scale-110"
              />
              <span className="text-sm font-medium text-neutral-300">
                {tool.name}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};