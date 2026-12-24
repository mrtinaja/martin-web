"use client";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { reveal } from "../presets";
export function MarTwinReveal({children,className=""}:{children:ReactNode;className?:string}) {
  const reduced=useReducedMotion();
  return <motion.div className={className} initial={{y:reduced?0:reveal.offset}} whileInView={{y:0}} viewport={{once:true,amount:.12}} transition={{duration:reduced?0:reveal.duration,ease:reveal.ease}}>{children}</motion.div>;
}
