'use client'

import { cn } from "@/lib/utils";
import { BackgroundGradientAnimation } from "./background-gradient-animation";
import { relative } from "path";
import {GlobeDemo} from "./GridGlobe";
import { div } from "three/src/nodes/math/OperatorNode.js";
import { useState } from "react";
import animationData from '@/data/confetti.json';
import Lottie from "react-lottie";
import MagicButton from "./MagicButton";
import { IoCopyOutline } from "react-icons/io5";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "mx-auto grid max-w-7xl grid-cols-1 gap-7 md:auto-rows-[6rem] md:grid-cols-6 lg:grid-cols-5",
        className,
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  img,
  imgClassName,
  id,
  titleClassName,
  spareImg
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  img?: string;
  imgClassName?:string;
  titleClassName?:string;
  spareImg?:string;
  id?: number;
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () =>{
    navigator.clipboard.writeText('debraj170806@gmail.com');
    setCopied(true);
  }
  return (
    <div
      className={cn(
        `group/bento shadow-input row-span-1 flex flex-col justify-between space-y-4 relative overflow-hidden
         rounded-3xl transition duration-200 hover:shadow-xl  dark:shadow-none border border-white/[0.1]`,
        className,
      )}
      style={{
        background:'rgb(4,7,29)',
        backgroundColor: "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
      }}
    >

      <div className={cn(
        id === 6 && "flex justify-center h-full",
        id === 1 && "h-full"
      )}>
        <div className="w-full h-full absolute">
          {img && 
          <img
           src={img}
           alt={img}
           className={cn(imgClassName, 'object-cover, object-center')}
           />}
        </div>
        <div className={`absolute right-0 -bottom-5 ${id === 5 && 'w-full opacity-80'}`}>
            {spareImg &&(
              <img
              src={spareImg}
              alt={spareImg}
              className={'object-cover, object-center w-full h-full'}
              />
            )}
        </div>
        {id === 6 && (
          <BackgroundGradientAnimation>
            <div className="absolute z-50 flex items-center
            justify-center text-white font-bold " />
          </BackgroundGradientAnimation>
        )}

                        <div className={cn(
          titleClassName, 'group-hover/bento:translate-x-2 transition duration-200 relative md:h-full min-h-40 flex flex-col px-5 p-5 lg:p-10',
          id === 1 && 'h-full',
          id === 2 && 'pt-3 md:pt-3 lg:pt-5',
          id === 4 && 'lg:pt-4',
          id === 6 && 'items-center'
        )}>
          <div className="font-sans font-extralight md:max-w-32 lg:max-w-full md:text-xs lg:text-base text-sm text-[#c1c2d3] opacity-80 z-20">
            {description}
          </div>

          <div className={cn(
            "font-sans text-lg lg:text-2xl font-bold z-20",
            id === 6 ? "max-w-xs" : "max-w-96",
            id === 2 && "-mt-1 lg:-mt-2"
          )}>
            {title}
          </div>
        

        {id === 2 && <GlobeDemo />}
        {id === 3 && (
          <div className="flex gap-1 lg:gap-5 w-fit absolute -top-2 -right-3 lg:-right-2">
            <div className="flex flex-col gap-3 lg:gap-5">
              {['React.js', 'Next.js', 'JavaScript'].map((item) => (
                <span key={item} className="py-2 px-3 text-xs lg:text-base opacity-50 lg:opacity-100 rounded-lg text-center bg-[#10132E]">
                  {item}
                </span>
              ))}
              <span className="h-10 px-3 rounded-lg text-center bg-[#10132E]" />
            </div>
            <div className="flex flex-col gap-3 lg:gap-5 -mt-2">
              <span className="h-10 px-3 rounded-lg text-center bg-[#10132E]" />
              {['Python', 'OpenCV', 'MongoDB'].map((item) => (
                <span key={item} className="py-2 px-3 text-xs lg:text-base opacity-50 lg:opacity-100 rounded-lg text-center bg-[#10132E]">
                  {item}
                </span>
              ))}
              <span className="h-10 px-3 rounded-lg text-center bg-[#10132E]" />
            </div>
          </div>
        )}
        {id === 6 &&(
          <div className="mt-5 md:mt-0 relative">
              <div className ='absolute -bottom-5 right-0'>
                <Lottie key={copied ? 'copied' : 'idle'} options={{
                  loop: copied,
                  autoplay: copied,
                  animationData,
                  rendererSettings:{
                    preserveAspectRatio:'xMidYMid slice',
                  }
                }}/>
              </div>

              <MagicButton
                title={copied ? 'Email copied' : 'Copy my email'}
                icon={<IoCopyOutline/>}
                position="left"
                otherClasses="!bg-[#161a31]"
                handleClick={handleCopy}
              />
          </div>
        )}

      </div>
    </div>
    </div>
  );
};