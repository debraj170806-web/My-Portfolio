import React from 'react'
import { Spotlight } from './ui/spotlight'
import { cn } from "@/lib/utils";
import { TextGenerateEffect } from './ui/text-generate-effect';
import MagicButton from './ui/MagicButton';
import { FaLocationArrow } from "react-icons/fa";

const Hero = () => {
  return (
    <div className='pb-20 pt-36'>
      
      <div>
        <Spotlight className='-top-40 -left-10 md:-left-32 md:-top-20 h-screen' fill='#a855f7'/>
        <Spotlight className='top-10 left-full h-[80vh] w-[50vw]' fill='#6366f1'/>
        <Spotlight className='top-28 left-80 h-[80vh] w-[50vw]' fill='#7c3aed'/>
      </div>

      
      <div className="flex h-[50rem] w-full items-center justify-center bg-[#030014] dark:bg-[#030014] absolute top-0 left-0 overflow-hidden">
        
        <div
          className={cn(
            "absolute inset-0",
            "[background-size:40px_40px]",
            "[background-image:linear-gradient(to_right,rgba(228,228,231,0.35)_1px,transparent_1px),linear-gradient(to_bottom,rgba(228,228,231,0.35)_1px,transparent_1px)]",
            "dark:[background-image:linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)]",
          )}
        />

       
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-purple-600/30 blur-[120px] animate-pulse" />
        <div className="pointer-events-none absolute right-[10%] top-1/4 h-60 w-60 rounded-full bg-indigo-500/20 blur-[110px] animate-pulse" />
        <div className="pointer-events-none absolute left-[8%] bottom-1/4 h-52 w-52 rounded-full bg-fuchsia-500/15 blur-[100px] animate-pulse" />

        
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#030014] [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-[#030014]" />

        
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#030014] to-transparent" />
      </div>

      {/* Content */}
      <div className='flex justify-center relative my-20 z-10'>
        <div className='max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center'>

          
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
            </span>
            <span className="text-xs font-medium text-purple-100">
              Open to freelance &amp; opportunities
            </span>
          </div>

          <h2 className='uppercase tracking-widest text-xs text-center text-blue-100 max-w-80'>
            WELCOME TO MY DIGITAL SPACE
          </h2>

          <TextGenerateEffect
            className="text-center text-[40px] md:text-5xl lg:text-6xl"
            words="Transforming Concepts into seamless User Experiences"
          />

          <p className='text-center md:tracking-wider mb-8 text-sm md:text-lg lg:text-2xl text-neutral-200'>
            Hi, I&apos;m Debraj, a curious mind building beyond the ordinary.
          </p>

          <a href='#about'>
            <MagicButton
              title="Discover My Work"
              icon={<FaLocationArrow />}
              position='right'
            />
          </a>
        </div>
      </div>
    </div>
  )
}

export default Hero