"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

interface WebGLImageProps {
    url: string;
    scale?: [number, number, number];
    position?: [number, number, number];
}

const WebGLImage: React.FC<WebGLImageProps> = ({
    url,
    scale = [3, 4, 1],
    position = [0, 0, 0],
}) => {
    const meshRef = useRef<THREE.Mesh>(null);
    const texture = useTexture(url);

    useFrame((state) => {
        if (!meshRef.current) return;
        // Subtle hover distortion
        const material = meshRef.current.material as THREE.ShaderMaterial;
        if (material.uniforms?.time) {
            material.uniforms.time.value = state.clock.elapsedTime;
        }
    });

    return (
        <mesh ref={meshRef} position={position} scale={scale}>
            <planeGeometry args={[1, 1, 32, 32]} />
            <MeshDistortMaterial
                map={texture}
                speed={1}
                distort={0}
                transparent
                opacity={1}
            />
        </mesh>
    );
};

export default WebGLImage;
