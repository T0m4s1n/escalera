"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface LadderProps {
  startPosition: number;
  endPosition: number;
  boardSize: number;
}

export default function Ladder({ startPosition, endPosition, boardSize }: LadderProps) {
  // Calculate grid positions for start and end
  const getGridPosition = (position: number) => {
    const row = Math.floor((position - 1) / boardSize);
    const col = (position - 1) % boardSize;
    
    // Adjust for snake pattern (odd rows go right to left)
    const adjustedRow = boardSize - 1 - row;
    const isOddRow = row % 2 === 1;
    const adjustedCol = isOddRow ? boardSize - 1 - col : col;
    
    return { row: adjustedRow, col: adjustedCol };
  };

  const startPos = getGridPosition(startPosition);
  const endPos = getGridPosition(endPosition);

  // Calculate ladder properties (updated for new square size)
  const startX = startPos.col * 72 + 36; // 72px = square width + gap, 36 = center
  const startY = startPos.row * 72 + 36;
  const endX = endPos.col * 72 + 36;
  const endY = endPos.row * 72 + 36;

  const length = Math.sqrt(Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2));
  const angle = Math.atan2(endY - startY, endX - startX) * (180 / Math.PI);

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: startX,
        top: startY,
        width: length,
        height: 8,
        transformOrigin: '0 50%',
        transform: `rotate(${angle}deg)`,
        zIndex: 10,
      }}
      initial={{ scaleX: 0, opacity: 0 }}
      animate={{ scaleX: 1, opacity: 1 }}
      transition={{ 
        duration: 0.8, 
        delay: Math.random() * 0.5,
        ease: "easeOut" 
      }}
    >
      {/* Ladder Main Structure */}
      <div className="relative w-full h-full">
        {/* Left Rail */}
        <div className="absolute left-0 top-0 w-full h-1 bg-gradient-to-r from-amber-600 to-amber-700 rounded-full shadow-md"></div>
        <div className="absolute left-0 bottom-0 w-full h-1 bg-gradient-to-r from-amber-600 to-amber-700 rounded-full shadow-md"></div>
        
        {/* Ladder Rungs */}
        {Array.from({ length: Math.floor(length / 12) }).map((_, index) => (
          <div
            key={index}
            className="absolute w-1 h-full bg-gradient-to-b from-amber-700 to-amber-800 rounded-full shadow-sm"
            style={{
              left: `${(index + 1) * (100 / (Math.floor(length / 12) + 1))}%`,
              transform: 'translateX(-50%)',
            }}
          />
        ))}
      </div>

      {/* Ladder Glow Effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-300 rounded-full opacity-30 blur-sm"
        animate={{
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Start Position Indicator */}
      <div 
        className="absolute w-3 h-3 bg-green-500 rounded-full shadow-lg border-2 border-green-300"
        style={{
          left: -6,
          top: '50%',
          transform: 'translateY(-50%)',
        }}
      >
        <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-40"></div>
      </div>

      {/* End Position Indicator */}
      <div 
        className="absolute w-3 h-3 bg-blue-500 rounded-full shadow-lg border-2 border-blue-300"
        style={{
          right: -6,
          top: '50%',
          transform: 'translateY(-50%)',
        }}
      >
        <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-40"></div>
      </div>
    </motion.div>
  );
}