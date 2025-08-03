"use client";

import React from 'react';
import { motion } from 'framer-motion';
import GamePiece from './GamePiece';

interface Player {
  id: number;
  name: string;
  color: string;
  icon: string;
  position: number;
}

interface GameSquareProps {
  number: number;
  players: Player[];
  hasLadder?: boolean;
  hasSlide?: boolean;
  onClick?: () => void;
  className?: string;
}

export default function GameSquare({ 
  number, 
  players, 
  hasLadder, 
  hasSlide, 
  onClick, 
  className = '' 
}: GameSquareProps) {
  return (
    <motion.div
      className={`
        relative w-16 h-16 border-2 flex flex-col items-center justify-center 
        cursor-pointer transition-all duration-200 hover:shadow-lg rounded-lg
        ${className}
      `}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Square Number */}
      <div className="absolute top-0 left-0 text-xs font-bold text-amber-800 bg-white/70 px-1 rounded-br">
        {number}
      </div>

      {/* Ladder Indicator */}
      {hasLadder && (
        <div className="absolute inset-x-1 bottom-1 h-1 bg-amber-600 rounded-full shadow-sm"></div>
      )}

      {/* Slide Indicator */}
      {hasSlide && (
        <div className="absolute inset-x-1 top-1 h-1 bg-red-500 rounded-full shadow-sm"></div>
      )}

      {/* Players on this square */}
      <div className="flex flex-wrap items-center justify-center gap-0.5 mt-1">
        {players.map((player, index) => (
          <GamePiece
            key={player.id}
            player={player}
            size="small"
            style={{
              transform: `scale(${0.8 - index * 0.1})`,
              zIndex: players.length - index,
            }}
          />
        ))}
      </div>

      {/* Special square effects */}
      {number === 1 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-green-600 text-lg">🏁</span>
        </div>
      )}
      
      {number === 100 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-yellow-600 text-lg">🏆</span>
        </div>
      )}
    </motion.div>
  );
}