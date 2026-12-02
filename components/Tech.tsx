import React from "react";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";
import { techStack } from "@/data";

const Tech = () => {
  return (
    <div className="py-20 scroll-mt-20" id="tech" >
      <h1 className="text-center font-bold text-4xl md:text-5xl">
        My
        <span className="text-purple-300"> Tech Stack</span>
      </h1>
      <p className="mx-auto mt-4 max-w-xl px-4 text-center text-sm text-neutral-400 md:text-base">
        The tools and technologies I use every day to build and ship.
      </p>

      <div className="mt-10 flex flex-col items-center">
        <InfiniteMovingCards items={techStack} direction="left" speed="slow" />
      </div>
    </div>
  );
};

export default Tech;