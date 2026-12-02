import Grid from "@/components/Grid";
import Hero from "@/components/Hero";
import { FloatingNav } from "@/components/ui/floating-navbar";
import { FaHome } from "react-icons/fa";

import { Suspense } from "react";
import RecentProjects from "@/components/RecentProjects";
import { navItems } from "@/data";
import Approach from "@/components/Approach";
import Tech from "@/components/Tech";
import Footer from "@/components/Footer";
import Services from "@/components/Services";
export default function Home() {
  return (
    <main className="relative w-full dark:bg-[#030014] flex justify-center
     items-center flex-col  mx-auto sm:px-10 px-5 overflow-clip">
      <div className="max-w-7xl w-full">
        <FloatingNav navItems={navItems}/>
        <Hero/>
        <Suspense
    fallback={
      <div className="w-full min-h-[40rem] bg-[#030014] rounded-xl animate-pulse" />
    }
  >
        <Grid/>
        </Suspense>
        <RecentProjects/>
        <Tech/>
        <Services/>
        <Approach/>
        <Footer/>
      </div>
    </main>
  );
}