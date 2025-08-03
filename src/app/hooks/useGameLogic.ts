"use client";

import { useState, useCallback } from 'react';

interface Player {
  id: number;
  name: string;
  color: string;
  icon: string;
  position: number;
}

interface GameState {
  players: Player[];
  currentPlayerIndex: number;
  diceValue: number | null;
  gameStatus: 'waiting' | 'rolling' | 'moving' | 'finished';
  winner: Player | null;
  moveHistory: { player: string; from: number; to: number; special?: string }[];
}

// Predefined ladders and slides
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

export default function useGameLogic(initialPlayers: Player[]) {
  const [gameState, setGameState] = useState<GameState>({
    players: initialPlayers.map(player => ({ ...player, position: 1 })),
    currentPlayerIndex: 0,
    diceValue: null,
    gameStatus: 'waiting',
    winner: null,
    moveHistory: [],
  });

  // Roll dice
  const rollDice = useCallback(() => {
    if (gameState.gameStatus !== 'waiting') return;

    const diceValue = Math.floor(Math.random() * 6) + 1;
    setGameState(prev => ({
      ...prev,
      diceValue,
      gameStatus: 'rolling',
    }));

    // Automatically move player after a short delay
    setTimeout(() => {
      movePlayer(diceValue);
    }, 1000);
  }, [gameState.gameStatus]);

  // Move player
  const movePlayer = useCallback((steps: number) => {
    setGameState(prev => {
      const currentPlayer = prev.players[prev.currentPlayerIndex];
      let newPosition = currentPlayer.position + steps;
      let specialMove = '';

      // Check if player would go beyond 100
      if (newPosition > 100) {
        newPosition = 100 - (newPosition - 100); // Bounce back
      }

      // Check for ladders
      const ladder = LADDERS.find(l => l.start === newPosition);
      if (ladder) {
        newPosition = ladder.end;
        specialMove = `¡Escalera! ${ladder.start} → ${ladder.end}`;
      }

      // Check for slides
      const slide = SLIDES.find(s => s.start === newPosition);
      if (slide) {
        newPosition = slide.end;
        specialMove = `¡Tobogán! ${slide.start} → ${slide.end}`;
      }

      // Update player position
      const updatedPlayers = prev.players.map(player => 
        player.id === currentPlayer.id 
          ? { ...player, position: newPosition }
          : player
      );

      // Check for winner
      const winner = newPosition === 100 ? currentPlayer : null;

      // Add to move history
      const moveHistory = [
        ...prev.moveHistory,
        {
          player: currentPlayer.name,
          from: currentPlayer.position,
          to: newPosition,
          special: specialMove || undefined,
        },
      ];

      // Next player's turn (if no winner)
      const nextPlayerIndex = winner 
        ? prev.currentPlayerIndex 
        : (prev.currentPlayerIndex + 1) % prev.players.length;

      return {
        ...prev,
        players: updatedPlayers,
        currentPlayerIndex: nextPlayerIndex,
        gameStatus: winner ? 'finished' : 'waiting',
        winner,
        moveHistory,
      };
    });
  }, []);

  // Reset game
  const resetGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      players: prev.players.map(player => ({ ...player, position: 1 })),
      currentPlayerIndex: 0,
      diceValue: null,
      gameStatus: 'waiting',
      winner: null,
      moveHistory: [],
    }));
  }, []);

  // Get current player
  const getCurrentPlayer = useCallback(() => {
    return gameState.players[gameState.currentPlayerIndex];
  }, [gameState.players, gameState.currentPlayerIndex]);

  // Check if position has special element
  const getPositionInfo = useCallback((position: number) => {
    const ladder = LADDERS.find(l => l.start === position);
    const slide = SLIDES.find(s => s.start === position);
    
    return {
      hasLadder: !!ladder,
      hasSlide: !!slide,
      ladder,
      slide,
    };
  }, []);

  return {
    gameState,
    rollDice,
    resetGame,
    getCurrentPlayer,
    getPositionInfo,
    canRoll: gameState.gameStatus === 'waiting',
    isGameFinished: gameState.gameStatus === 'finished',
  };
}