"use client";

import React, { useRef, useEffect, useState } from "react";
import { gsap } from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface CountUpProps {
    end: number;
    duration?: number;
    prefix?: string;
    suffix?: string;
    className?: string;
}

const CountUp: React.FC<CountUpProps> = ({
    end,
    duration = 2,
    prefix = "",
    suffix = "",
    className = "",
}) => {
    const ref = useRef<HTMLSpanElement>(null);
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
        if (!ref.current || hasAnimated) return;

        const obj = { val: 0 };

        const trigger = ScrollTrigger.create({
            trigger: ref.current,
            start: "top 85%",
            onEnter: () => {
                if (hasAnimated) return;
                gsap.to(obj, {
                    val: end,
                    duration,
                    ease: "power2.out",
                    onUpdate: () => {
                        if (ref.current) {
                            ref.current.innerText = `${prefix}${Math.round(obj.val)}${suffix}`;
                        }
                    },
                    onComplete: () => {
                        setHasAnimated(true);
                    },
                });
            },
        });

        return () => {
            trigger.kill();
        };
    }, [end, duration, prefix, suffix, hasAnimated]);

    return (
        <span ref={ref} className={className}>
            {prefix}0{suffix}
        </span>
    );
};

export default CountUp;
