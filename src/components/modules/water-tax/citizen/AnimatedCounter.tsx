"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";

interface AnimatedCounterProps {
    value: number;
    suffix?: string;
    duration?: number;
}

export function AnimatedCounter({
    value,
    suffix = "",
    duration = 2,
}: AnimatedCounterProps) {
    const count = useMotionValue(0);
    const rounded = useTransform(count, Math.round);
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        const animation = animate(count, value, {
            duration,
            ease: "easeOut",
        });

        const unsubscribe = rounded.on("change", (latest) => {
            setDisplayValue(latest);
        });

        return () => {
            animation.stop();
            unsubscribe();
        };
    }, [value, count, rounded, duration]);

    return (
        <>
            {displayValue}
            {suffix}
        </>
    );
}
