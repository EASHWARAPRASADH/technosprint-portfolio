import { useCallback, RefObject } from "react";
import { gsap } from "@/lib/gsap";

export const useMagnet = (ref: RefObject<HTMLElement | null>, strength: number = 0.4) => {
    const handleMouseMove = useCallback(
        (e: MouseEvent) => {
            if (!ref.current) return;
            const rect = ref.current.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(ref.current, {
                x: x * strength,
                y: y * strength,
                duration: 0.4,
                ease: "power2.out",
            });
        },
        [ref, strength]
    );

    const handleMouseLeave = useCallback(() => {
        if (!ref.current) return;
        gsap.to(ref.current, {
            x: 0,
            y: 0,
            duration: 0.6,
            ease: "elastic.out(1, 0.3)",
        });
    }, [ref]);

    return { handleMouseMove, handleMouseLeave };
};
