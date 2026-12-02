"use client";

import React from "react";
import { FaLocationArrow } from "react-icons/fa6";
import { BentoGrid, BentoGridItem } from "./ui/bento-grid";
import MagicButton from "./ui/MagicButton";
import { gridItems } from "@/data";

const Grid = () => {
  const handleViewResume = () => {
    window.open("/Debraj_Sil_Resume.pdf", "_blank", "noopener,noreferrer");
  };

  return (
    <section id="about">
      <BentoGrid>
        {gridItems.map(
          ({ id, title, description, className, img, imgClassName, titleClassName, spareImg }) => (
            <BentoGridItem
              id={id}
              key={id}
              title={title}
              description={description}
              className={className}
              img={img}
              imgClassName={imgClassName}
              titleClassName={titleClassName}
              spareImg={spareImg}
            />
          )
        )}
      </BentoGrid>

      
      <div className="flex justify-center mt-10">
        <MagicButton
          title="View my Resume"
          icon={<FaLocationArrow />}
          position="right"
          handleClick={handleViewResume}
        />
      </div>
    </section>
  );
};

export default Grid;