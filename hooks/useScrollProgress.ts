import { useState, useEffect, RefObject } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const useScrollProgress = (ref: RefObject<HTMLElement | null>) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        if (!ref.current) return;

        const trigger = ScrollTrigger.create({
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            onUpdate: (self) => {
                setProgress(self.progress);
            },
        });

        return () => {
            trigger.kill();
        };
    }, [ref]);

    return progress;
};
