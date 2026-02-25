"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Preload } from "@react-three/drei";

interface SceneProps {
    children: React.ReactNode;
    className?: string;
}

const Scene: React.FC<SceneProps> = ({ children, className = "" }) => {
    return (
        <div className={`absolute inset-0 ${className}`}>
            <Canvas
                camera={{ position: [0, 0, 5], fov: 75 }}
                dpr={[1, 1.5]}
                gl={{
                    antialias: true,
                    alpha: true,
                    powerPreference: "high-performance",
                }}
                style={{ pointerEvents: "none" }}
            >
                <Suspense fallback={null}>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={1} />
                    <pointLight position={[-5, -5, 5]} intensity={0.5} color="#5eadff" />
                    {children}
                    <Preload all />
                </Suspense>
            </Canvas>
        </div>
    );
};

export default Scene;
