"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface SlideProps {
  startPosition: number;
  endPosition: number;
  boardSize: number;
}

export default function Slide({ startPosition, endPosition, boardSize }: SlideProps) {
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

  // Calculate slide properties with correct positioning
  // Account for padding (16px) + square size (64px) + gap (8px)
  const SQUARE_SIZE = 64; // w-16 h-16
  const GAP_SIZE = 8;     // gap-2
  const BOARD_PADDING = 16; // p-4
  
  const startX = startPos.col * (SQUARE_SIZE + GAP_SIZE) + SQUARE_SIZE / 2 + BOARD_PADDING;
  const startY = startPos.row * (SQUARE_SIZE + GAP_SIZE) + SQUARE_SIZE / 2 + BOARD_PADDING;
  const endX = endPos.col * (SQUARE_SIZE + GAP_SIZE) + SQUARE_SIZE / 2 + BOARD_PADDING;
  const endY = endPos.row * (SQUARE_SIZE + GAP_SIZE) + SQUARE_SIZE / 2 + BOARD_PADDING;

  const length = Math.sqrt(Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2));
  const angle = Math.atan2(endY - startY, endX - startX) * (180 / Math.PI);

  // Create curved path for slide
  const midX = (startX + endX) / 2;
  const midY = (startY + endY) / 2 + 20; // Add curve

  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{
        left: Math.min(startX, endX) - 10,
        top: Math.min(startY, endY, midY) - 10,
        width: Math.abs(endX - startX) + 20,
        height: Math.abs(endY - startY) + Math.abs(midY - Math.min(startY, endY)) + 20,
        zIndex: 10,
      }}
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ 
        duration: 1, 
        delay: Math.random() * 0.5,
        ease: "easeOut" 
      }}
    >
      {/* SVG for curved slide path */}
      <svg 
        className="absolute inset-0 w-full h-full"
        viewBox={`0 0 ${Math.abs(endX - startX) + 20} ${Math.abs(endY - startY) + Math.abs(midY - Math.min(startY, endY)) + 20}`}
      >
        <defs>
          <linearGradient id={`slideGradient-${startPosition}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="50%" stopColor="#f87171" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>
          <filter id={`glow-${startPosition}`}>
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Slide Path */}
        <motion.path
          d={`M ${startX - Math.min(startX, endX) + 10} ${startY - Math.min(startY, endY, midY) + 10} 
              Q ${midX - Math.min(startX, endX) + 10} ${midY - Math.min(startY, endY, midY) + 10} 
              ${endX - Math.min(startX, endX) + 10} ${endY - Math.min(startY, endY, midY) + 10}`}
          stroke={`url(#slideGradient-${startPosition})`}
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          filter={`url(#glow-${startPosition})`}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />

        {/* Slide Rails */}
        <motion.path
          d={`M ${startX - Math.min(startX, endX) + 10} ${startY - Math.min(startY, endY, midY) + 10 - 3} 
              Q ${midX - Math.min(startX, endX) + 10} ${midY - Math.min(startY, endY, midY) + 10 - 3} 
              ${endX - Math.min(startX, endX) + 10} ${endY - Math.min(startY, endY, midY) + 10 - 3}`}
          stroke="#b91c1c"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        />
        
        <motion.path
          d={`M ${startX - Math.min(startX, endX) + 10} ${startY - Math.min(startY, endY, midY) + 10 + 3} 
              Q ${midX - Math.min(startX, endX) + 10} ${midY - Math.min(startY, endY, midY) + 10 + 3} 
              ${endX - Math.min(startX, endX) + 10} ${endY - Math.min(startY, endY, midY) + 10 + 3}`}
          stroke="#b91c1c"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        />
      </svg>

      {/* Start Position Indicator */}
      <div 
        className="absolute w-3 h-3 bg-red-500 rounded-full shadow-lg border-2 border-red-300"
        style={{
          left: startX - Math.min(startX, endX) + 10 - 6,
          top: startY - Math.min(startY, endY, midY) + 10 - 6,
        }}
      >
        <div className="absolute inset-0 bg-red-400 rounded-full animate-ping opacity-40"></div>
      </div>

      {/* End Position Indicator */}
      <div 
        className="absolute w-3 h-3 bg-orange-500 rounded-full shadow-lg border-2 border-orange-300"
        style={{
          left: endX - Math.min(startX, endX) + 10 - 6,
          top: endY - Math.min(startY, endY, midY) + 10 - 6,
        }}
      >
        <div className="absolute inset-0 bg-orange-400 rounded-full animate-ping opacity-40"></div>
      </div>

      {/* Sliding Animation Effect */}
      <motion.div
        className="absolute w-2 h-2 bg-yellow-400 rounded-full shadow-lg"
        style={{
          left: startX - Math.min(startX, endX) + 10 - 4,
          top: startY - Math.min(startY, endY, midY) + 10 - 4,
        }}
        animate={{
          offsetDistance: ["0%", "100%"],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
    </motion.div>
  );
}