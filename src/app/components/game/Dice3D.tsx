"use client";

import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, Text } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

interface DiceProps {
  value?: number;
  isRolling?: boolean;
  onRollComplete?: () => void;
}

function DiceMesh({ value, isRolling, onRollComplete }: DiceProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const rollTimeRef = useRef(0);
  const initialRotation = useRef<THREE.Euler | null>(null);
  const targetRotation = useRef<THREE.Euler | null>(null);

  // Define the rotations for each dice face
  const faceRotations: { [key: number]: THREE.Euler } = {
    1: new THREE.Euler(0, 0, 0),           // Front face
    2: new THREE.Euler(0, Math.PI / 2, 0), // Right face
    3: new THREE.Euler(-Math.PI / 2, 0, 0), // Top face
    4: new THREE.Euler(Math.PI / 2, 0, 0),  // Bottom face
    5: new THREE.Euler(0, -Math.PI / 2, 0), // Left face
    6: new THREE.Euler(0, Math.PI, 0),      // Back face
  };

  useEffect(() => {
    if (isRolling && meshRef.current) {
      rollTimeRef.current = 0;
      initialRotation.current = meshRef.current.rotation.clone();
      // Add multiple rotations for dramatic effect
      const extraRotations = 4 + Math.random() * 4; // 4-8 extra full rotations
      targetRotation.current = new THREE.Euler(
        faceRotations[value || 1].x + extraRotations * Math.PI * 2,
        faceRotations[value || 1].y + extraRotations * Math.PI * 2,
        faceRotations[value || 1].z + extraRotations * Math.PI * 2
      );
    }
  }, [isRolling, value]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    if (isRolling && initialRotation.current && targetRotation.current) {
      rollTimeRef.current += delta;
      const duration = 1.5; // 1.5 seconds roll animation
      const progress = Math.min(rollTimeRef.current / duration, 1);
      
      // Easing function for smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 3);

      // Interpolate rotation
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        initialRotation.current.x,
        targetRotation.current.x,
        eased
      );
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        initialRotation.current.y,
        targetRotation.current.y,
        eased
      );
      meshRef.current.rotation.z = THREE.MathUtils.lerp(
        initialRotation.current.z,
        targetRotation.current.z,
        eased
      );

      // Add some bounce and scale effect
      const bounceScale = 1 + Math.sin(progress * Math.PI) * 0.1;
      meshRef.current.scale.setScalar(bounceScale);

      if (progress >= 1) {
        // Snap to final position
        meshRef.current.rotation.copy(faceRotations[value || 1]);
        meshRef.current.scale.setScalar(1);
        onRollComplete?.();
      }
    } else if (!isRolling) {
      // Gentle floating animation when not rolling
      const time = state.clock.getElapsedTime();
      meshRef.current.position.y = Math.sin(time * 2) * 0.05;
      meshRef.current.rotation.y += delta * 0.2;
    }
  });

  return (
    <Box
      ref={meshRef}
      args={[2, 2, 2]}
      position={[0, 0, 0]}
    >
      <meshStandardMaterial 
        color="#ffffff" 
        roughness={0.1}
        metalness={0.1}
      />
      
      {/* Dice dots for each face */}
      {/* Face 1 (1 dot) */}
      <Text
        position={[0, 0, 1.01]}
        fontSize={0.8}
        color="#000000"
        anchorX="center"
        anchorY="middle"
      >
        •
      </Text>
      
      {/* Face 2 (2 dots) */}
      <group rotation={[0, Math.PI / 2, 0]}>
        <Text
          position={[0, 0.3, 1.01]}
          fontSize={0.4}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          •
        </Text>
        <Text
          position={[0, -0.3, 1.01]}
          fontSize={0.4}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          •
        </Text>
      </group>
      
      {/* Face 3 (3 dots) */}
      <group rotation={[-Math.PI / 2, 0, 0]}>
        <Text
          position={[-0.3, 0, 1.01]}
          fontSize={0.3}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          •
        </Text>
        <Text
          position={[0, 0, 1.01]}
          fontSize={0.3}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          •
        </Text>
        <Text
          position={[0.3, 0, 1.01]}
          fontSize={0.3}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          •
        </Text>
      </group>
      
      {/* Face 4 (4 dots) */}
      <group rotation={[Math.PI / 2, 0, 0]}>
        <Text
          position={[-0.3, 0.3, 1.01]}
          fontSize={0.3}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          •
        </Text>
        <Text
          position={[0.3, 0.3, 1.01]}
          fontSize={0.3}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          •
        </Text>
        <Text
          position={[-0.3, -0.3, 1.01]}
          fontSize={0.3}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          •
        </Text>
        <Text
          position={[0.3, -0.3, 1.01]}
          fontSize={0.3}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          •
        </Text>
      </group>
      
      {/* Face 5 (5 dots) */}
      <group rotation={[0, -Math.PI / 2, 0]}>
        <Text
          position={[-0.3, 0.3, 1.01]}
          fontSize={0.25}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          •
        </Text>
        <Text
          position={[0.3, 0.3, 1.01]}
          fontSize={0.25}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          •
        </Text>
        <Text
          position={[0, 0, 1.01]}
          fontSize={0.25}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          •
        </Text>
        <Text
          position={[-0.3, -0.3, 1.01]}
          fontSize={0.25}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          •
        </Text>
        <Text
          position={[0.3, -0.3, 1.01]}
          fontSize={0.25}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          •
        </Text>
      </group>
      
      {/* Face 6 (6 dots) */}
      <group rotation={[0, Math.PI, 0]}>
        <Text
          position={[-0.3, 0.4, 1.01]}
          fontSize={0.25}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          •
        </Text>
        <Text
          position={[0.3, 0.4, 1.01]}
          fontSize={0.25}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          •
        </Text>
        <Text
          position={[-0.3, 0, 1.01]}
          fontSize={0.25}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          •
        </Text>
        <Text
          position={[0.3, 0, 1.01]}
          fontSize={0.25}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          •
        </Text>
        <Text
          position={[-0.3, -0.4, 1.01]}
          fontSize={0.25}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          •
        </Text>
        <Text
          position={[0.3, -0.4, 1.01]}
          fontSize={0.25}
          color="#000000"
          anchorX="center"
          anchorY="middle"
        >
          •
        </Text>
      </group>
    </Box>
  );
}

export default function Dice3D({ value, isRolling, onRollComplete }: DiceProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Error boundary for Three.js issues
  useEffect(() => {
    const handleError = (error: ErrorEvent) => {
      if (error.message.includes('three') || error.message.includes('Three') || error.message.includes('WebGL')) {
        setHasError(true);
      }
    };

    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  // Fallback 2D dice if 3D fails
  if (hasError) {
    return (
      <div className="w-24 h-24 flex items-center justify-center bg-white rounded-xl shadow-lg border-2 border-gray-300">
        <motion.div
          className="text-4xl"
          animate={isRolling ? { rotate: [0, 360, 720, 1080] } : {}}
          transition={{ duration: 1.5, ease: "easeOut" }}
          onAnimationComplete={onRollComplete}
        >
          {value === 1 && '⚀'}
          {value === 2 && '⚁'}
          {value === 3 && '⚂'}
          {value === 4 && '⚃'}
          {value === 5 && '⚄'}
          {value === 6 && '⚅'}
        </motion.div>
      </div>
    );
  }

  try {
    return (
      <div className="w-24 h-24 relative">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white rounded-xl shadow-lg border-2 border-gray-300">
            <div className="animate-spin text-2xl">🎲</div>
          </div>
        )}
        <Canvas 
          camera={{ position: [0, 0, 8], fov: 45 }}
          onCreated={(state) => {
            try {
              // Test if WebGL is working
              if (!state.gl.getContext()) {
                setHasError(true);
              } else {
                setIsLoading(false);
              }
            } catch (error) {
              console.warn('WebGL test failed:', error);
              setHasError(true);
            }
          }}
          fallback={
            <div className="w-24 h-24 flex items-center justify-center bg-white rounded-xl shadow-lg border-2 border-gray-300">
              <div className="text-2xl animate-pulse">🎲</div>
            </div>
          }
        >
          <ambientLight intensity={0.6} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, 10]} intensity={0.5} />
          <DiceMesh 
            value={value} 
            isRolling={isRolling} 
            onRollComplete={onRollComplete}
          />
        </Canvas>
      </div>
    );
  } catch (error) {
    console.warn('3D Dice failed to load, using 2D fallback:', error);
    setHasError(true);
    return null; // Will render fallback on next render
  }
}