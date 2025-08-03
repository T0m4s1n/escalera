"use client";

import React from 'react';
import { motion } from 'framer-motion';
import GameSquare from './GameSquare';
import GamePiece from './GamePiece';
import Ladder from './Ladder';
import Slide from './Slide';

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

// Predefined ladders and slides positions
const LADDERS = [
  { start: 1, end: 38 },
  { start: 4, end: 14 },
  { start: 9, end: 31 },
  { start: 21, end: 42 },
  { start: 28, end: 84 },
  { start: 36, end: 44 },
  { start: 51, end: 67 },
  { start: 71, end: 91 },
  { start: 80, end: 100 }
];

const SLIDES = [
  { start: 98, end: 78 },
  { start: 95, end: 75 },
  { start: 93, end: 73 },
  { start: 87, end: 24 },
  { start: 64, end: 60 },
  { start: 62, end: 19 },
  { start: 56, end: 53 },
  { start: 49, end: 11 },
  { start: 48, end: 26 },
  { start: 16, end: 6 }
];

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
        
        // Check if this square has a ladder or slide
        const ladder = LADDERS.find(l => l.start === squareNumber);
        const slide = SLIDES.find(s => s.start === squareNumber);
        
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

        {/* Render Ladders */}
        {LADDERS.map((ladder, index) => (
          <Ladder
            key={`ladder-${index}`}
            startPosition={ladder.start}
            endPosition={ladder.end}
            boardSize={10}
          />
        ))}

        {/* Render Slides */}
        {SLIDES.map((slide, index) => (
          <Slide
            key={`slide-${index}`}
            startPosition={slide.start}
            endPosition={slide.end}
            boardSize={10}
          />
        ))}
      </div>

      {/* Game Legend */}
      <div className="mt-4 flex justify-center space-x-6 text-sm font-medium text-amber-700">
        <div className="flex items-center space-x-2 bg-white/50 px-3 py-1 rounded-lg">
          <div className="w-4 h-4 bg-green-200 border border-green-400 rounded"></div>
          <span>Inicio</span>
        </div>
        <div className="flex items-center space-x-2 bg-white/50 px-3 py-1 rounded-lg">
          <div className="w-4 h-4 bg-yellow-200 border border-yellow-400 rounded"></div>
          <span>Meta</span>
        </div>
        <div className="flex items-center space-x-2 bg-white/50 px-3 py-1 rounded-lg">
          <div className="w-4 h-1 bg-amber-600 rounded"></div>
          <span>Escalera</span>
        </div>
        <div className="flex items-center space-x-2 bg-white/50 px-3 py-1 rounded-lg">
          <div className="w-4 h-1 bg-red-500 rounded"></div>
          <span>Tobogán</span>
        </div>
      </div>
    </motion.div>
  );
}