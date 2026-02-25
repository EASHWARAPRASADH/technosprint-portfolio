"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useLenis } from "@/hooks/useLenis";
import Navbar from "@/components/layout/Navbar";
import CustomCursor from "@/components/layout/CustomCursor";

const ClientLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const pathname = usePathname();
    useLenis();

    return (
        <>
            {/* Custom cursor (hidden on touch) */}
            <div className="hidden lg:block">
                <CustomCursor />
            </div>

            {/* Navbar */}
            <Navbar />

            {/* Noise overlay */}
            <div className="noise-overlay" />

            {/* Page transitions */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={pathname}
                    initial="initial"
                    animate="enter"
                    exit="exit"
                >
                    {/* Curtain wipe overlay */}
                    <motion.div
                        className="fixed inset-0 bg-white z-[300] origin-top pointer-events-none"
                        variants={{
                            initial: { scaleY: 1 },
                            enter: {
                                scaleY: 0,
                                transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] },
                            },
                            exit: {
                                scaleY: 1,
                                transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] },
                            },
                        }}
                        style={{ transformOrigin: "bottom" }}
                    />

                    <motion.main
                        className="page-content"
                        variants={{
                            initial: { opacity: 0 },
                            enter: {
                                opacity: 1,
                                transition: { delay: 0.3, duration: 0.5 },
                            },
                            exit: {
                                opacity: 0,
                                transition: { duration: 0.3 },
                            },
                        }}
                    >
                        {children}
                    </motion.main>
                </motion.div>
            </AnimatePresence>
        </>
    );
};

export default ClientLayout;
