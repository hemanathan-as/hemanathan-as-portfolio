"use client";

import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(
    ScrollTrigger,
    DrawSVGPlugin,
    ScrollToPlugin,
    useGSAP,
  );
}

export {
  gsap,
  ScrollTrigger,
  DrawSVGPlugin,
  ScrollToPlugin,
  useGSAP,
};
