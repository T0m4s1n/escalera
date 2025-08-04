"use client";

import React from 'react';
import GameBoard from './game/GameBoard';

interface Player {
  id: number;
  name: string;
  color: string;
  icon: string;
  position: number;
}

interface GameProps {
  players: Player[];
  onBackToMenu: () => void;
}

export default function Game({ players }: GameProps) {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 flex items-center justify-center">
      {/* Centered Game Board Only */}
      <div className="w-full max-w-4xl p-8">
        <GameBoard
          players={players}
          currentPlayerIndex={0}
        />
      </div>
    </div>
  );
}