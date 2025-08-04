"use client";

import React from 'react';
import { motion } from 'framer-motion';
import GameSquare from './GameSquare';

interface Player {
  id: number;
  name: string;
  color: string;
  icon: string;
  position: number;
}

interface GameBoardProps {
  players: Player[];
  currentPlayerIndex: number;
  onSquareClick?: (position: number) => void;
}

// Ladders and slides temporarily removed
// const LADDERS = [];
// const SLIDES = [];

export default function GameBoard({ players, currentPlayerIndex, onSquareClick }: GameBoardProps) {
  // Create the board squares (1-100, but displayed as 10x10 grid)
  const createBoard = () => {
    const squares = [];
    
    // Create 10 rows, each with 10 squares
    for (let row = 9; row >= 0; row--) {
      const rowSquares = [];
      const isOddRow = (9 - row) % 2 === 1;
      
      for (let col = 0; col < 10; col++) {
        // Calculate square number based on snake pattern
        const squareNumber = isOddRow 
          ? row * 10 + (10 - col)  // Odd rows go right to left
          : row * 10 + (col + 1);  // Even rows go left to right
        
        // Find players on this square
        const playersOnSquare = players.filter(player => player.position === squareNumber);
        
        // Check if this square has a ladder or slide (temporarily disabled)
        const ladder = null; // LADDERS.find(l => l.start === squareNumber);
        const slide = null;  // SLIDES.find(s => s.start === squareNumber);
        
        rowSquares.push(
          <GameSquare
            key={squareNumber}
            number={squareNumber}
            players={playersOnSquare}
            hasLadder={!!ladder}
            hasSlide={!!slide}
            onClick={() => onSquareClick?.(squareNumber)}
            className={`${
              squareNumber === 1 ? 'bg-green-200 border-green-400' : 
              squareNumber === 100 ? 'bg-yellow-200 border-yellow-400' :
              (Math.floor((squareNumber - 1) / 10) + Math.floor(((squareNumber - 1) % 10))) % 2 === 0 
                ? 'bg-orange-100 border-orange-200' 
                : 'bg-orange-50 border-orange-100'
            }`}
          />
        );
      }
      
      squares.push(
        <div key={row} className="flex">
          {rowSquares}
        </div>
      );
    }
    
    return squares;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative bg-gradient-to-br from-amber-50 to-orange-100 p-6 rounded-3xl shadow-2xl border-4 border-amber-200 w-full max-w-4xl mx-auto"
    >
      {/* Game Board Grid */}
      <div className="relative">
        <div className="grid grid-rows-10 gap-2 bg-gradient-to-br from-amber-300 to-amber-400 p-4 rounded-2xl shadow-inner">
          {createBoard()}
        </div>

        {/* Ladders and slides temporarily removed */}
      </div>

      {/* Simple Game Legend */}
      <div className="mt-4 flex justify-center space-x-6 text-sm font-medium text-amber-700">
        <div className="flex items-center space-x-2 bg-white/50 px-3 py-1 rounded-lg">
          <div className="w-4 h-4 bg-green-200 border border-green-400 rounded"></div>
          <span>Inicio</span>
        </div>
        <div className="flex items-center space-x-2 bg-white/50 px-3 py-1 rounded-lg">
          <div className="w-4 h-4 bg-yellow-200 border border-yellow-400 rounded"></div>
          <span>Meta</span>
        </div>
      </div>
    </motion.div>
  );
}