"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

const ParticleField: React.FC = () => {
    const ref = useRef<THREE.Points>(null);
    const mouseRef = useRef({ x: 0, y: 0 });

    const count = 2000;

    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 20;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
        }
        return pos;
    }, []);

    useFrame((state) => {
        if (!ref.current) return;
        ref.current.rotation.x = state.clock.elapsedTime * 0.02;
        ref.current.rotation.y = state.clock.elapsedTime * 0.03;

        // React to mouse
        const { x, y } = state.pointer;
        mouseRef.current.x += (x * 0.5 - mouseRef.current.x) * 0.05;
        mouseRef.current.y += (y * 0.5 - mouseRef.current.y) * 0.05;
        ref.current.rotation.x += mouseRef.current.y * 0.1;
        ref.current.rotation.y += mouseRef.current.x * 0.1;
    });

    return (
        <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
            <PointMaterial
                transparent
                color="#93c5fd"
                size={0.015}
                sizeAttenuation
                depthWrite={false}
                opacity={0.5}
            />
        </Points>
    );
};

export default ParticleField;
