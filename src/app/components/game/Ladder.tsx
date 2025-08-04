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

  // Calculate ladder properties - Force vertical orientation
  // Account for padding (16px) + square size (64px) + gap (8px)
  const SQUARE_SIZE = 64; // w-16 h-16
  const GAP_SIZE = 8;     // gap-2
  const BOARD_PADDING = 16; // p-4
  
  const startX = startPos.col * (SQUARE_SIZE + GAP_SIZE) + SQUARE_SIZE / 2 + BOARD_PADDING;
  const startY = startPos.row * (SQUARE_SIZE + GAP_SIZE) + SQUARE_SIZE / 2 + BOARD_PADDING;
  const endX = endPos.col * (SQUARE_SIZE + GAP_SIZE) + SQUARE_SIZE / 2 + BOARD_PADDING;
  const endY = endPos.row * (SQUARE_SIZE + GAP_SIZE) + SQUARE_SIZE / 2 + BOARD_PADDING;

  // For vertical ladder display, use the average X position and connect vertically
  const centerX = (startX + endX) / 2;
  const topY = Math.min(startY, endY);
  const bottomY = Math.max(startY, endY);
  const height = Math.abs(bottomY - topY);
  
  // Ensure minimum height for visibility
  const minHeight = SQUARE_SIZE;
  const ladderHeight = Math.max(height, minHeight);

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: centerX - 15, // Center the ladder horizontally
        top: topY,
        width: 30, // Fixed width for vertical ladder
        height: ladderHeight,
        zIndex: 10,
      }}
      initial={{ scaleY: 0, opacity: 0 }}
      animate={{ scaleY: 1, opacity: 1 }}
      transition={{ 
        duration: 0.8, 
        delay: Math.random() * 0.5,
        ease: "easeOut" 
      }}
    >
      {/* Ladder Main Structure - Vertical */}
      <div className="relative w-full h-full">
        {/* Left Rail */}
        <div className="absolute left-2 top-0 w-2 h-full bg-gradient-to-b from-amber-600 to-amber-800 rounded-full shadow-md"></div>
        {/* Right Rail */}
        <div className="absolute right-2 top-0 w-2 h-full bg-gradient-to-b from-amber-600 to-amber-800 rounded-full shadow-md"></div>
        
        {/* Ladder Rungs - Horizontal bars */}
        {Array.from({ length: Math.max(3, Math.floor(ladderHeight / 20)) }).map((_, index) => (
          <motion.div
            key={index}
            className="absolute left-2 right-2 h-1.5 bg-gradient-to-r from-amber-700 via-amber-600 to-amber-700 rounded-full shadow-sm"
            style={{
              top: `${((index + 1) * (100 / (Math.max(3, Math.floor(ladderHeight / 20)) + 1)))}%`,
            }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ 
              duration: 0.3,
              delay: 0.8 + (index * 0.1),
              ease: "easeOut" 
            }}
          />
        ))}
      </div>

      {/* Ladder Glow Effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-yellow-400 to-yellow-300 rounded-lg opacity-20 blur-sm"
        animate={{
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Start Position Indicator (Bottom) */}
      <div 
        className="absolute w-4 h-4 bg-green-500 rounded-full shadow-lg border-2 border-green-300"
        style={{
          left: '50%',
          bottom: -8,
          transform: 'translateX(-50%)',
        }}
      >
        <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-40"></div>
      </div>

      {/* End Position Indicator (Top) */}
      <div 
        className="absolute w-4 h-4 bg-blue-500 rounded-full shadow-lg border-2 border-blue-300"
        style={{
          left: '50%',
          top: -8,
          transform: 'translateX(-50%)',
        }}
      >
        <div className="absolute inset-0 bg-blue-400 rounded-full animate-ping opacity-40"></div>
      </div>

      {/* Climbing Animation Effect */}
      <motion.div
        className="absolute w-2 h-2 bg-yellow-400 rounded-full shadow-lg"
        style={{
          left: '50%',
          transform: 'translateX(-50%)',
        }}
        animate={{
          bottom: ["0%", "100%", "0%"],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
    </motion.div>
  );
}