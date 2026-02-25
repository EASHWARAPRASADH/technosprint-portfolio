"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Float } from "@react-three/drei";
import * as THREE from "three";

interface FloatingShapeProps {
    position: [number, number, number];
    geometry: "torus" | "icosahedron" | "octahedron" | "torusKnot";
    color?: string;
    scale?: number;
}

const FloatingShape: React.FC<FloatingShapeProps> = ({
    position,
    geometry,
    color = "#5eadff",
    scale = 1,
}) => {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (!meshRef.current) return;
        meshRef.current.rotation.x = state.clock.elapsedTime * 0.15;
        meshRef.current.rotation.y = state.clock.elapsedTime * 0.1;

        // Subtle cursor follow
        meshRef.current.position.x =
            position[0] + state.pointer.x * 0.3;
        meshRef.current.position.y =
            position[1] + state.pointer.y * 0.3;
    });

    const renderGeometry = () => {
        switch (geometry) {
            case "torus":
                return <torusGeometry args={[1, 0.4, 16, 32]} />;
            case "icosahedron":
                return <icosahedronGeometry args={[1, 1]} />;
            case "octahedron":
                return <octahedronGeometry args={[1, 0]} />;
            case "torusKnot":
                return <torusKnotGeometry args={[0.8, 0.3, 64, 16]} />;
            default:
                return <icosahedronGeometry args={[1, 1]} />;
        }
    };

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <mesh ref={meshRef} position={position} scale={scale}>
                {renderGeometry()}
                <MeshDistortMaterial
                    color={color}
                    wireframe
                    speed={2}
                    distort={0.2}
                    transparent
                    opacity={0.15}
                />
            </mesh>
        </Float>
    );
};

const FloatingGeometry: React.FC = () => {
    return (
        <>
            <FloatingShape
                position={[-3, 1.5, -2]}
                geometry="torus"
                color="#5eadff"
                scale={0.6}
            />
            <FloatingShape
                position={[3, -1, -3]}
                geometry="icosahedron"
                color="#8ec8ff"
                scale={0.8}
            />
            <FloatingShape
                position={[0, 2.5, -4]}
                geometry="octahedron"
                color="#5eadff"
                scale={0.5}
            />
            <FloatingShape
                position={[-2, -2, -2.5]}
                geometry="torusKnot"
                color="#8ec8ff"
                scale={0.4}
            />
        </>
    );
};

export default FloatingGeometry;
