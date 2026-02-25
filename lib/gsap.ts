import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register GSAP plugins
if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, useGSAP);
    // SplitText is a Club GreenSock plugin. 
    // We will need to use a custom solution or the Splitting.js library, 
    // as SplitText is not available for free via npm without a token.
    // The user requested SplitText but we installed `splitting` as a workaround/fallback for free tier.
}

export { gsap, ScrollTrigger, useGSAP };
