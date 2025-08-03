"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dices, RotateCcw, Home, Trophy } from 'lucide-react';
import GameBoard from './game/GameBoard';
import useGameLogic from '../hooks/useGameLogic';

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

export default function Game({ players, onBackToMenu }: GameProps) {
  const {
    gameState,
    rollDice,
    resetGame,
    getCurrentPlayer,
    canRoll,
    isGameFinished,
  } = useGameLogic(players);

  const [showHistory, setShowHistory] = React.useState(false);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 overflow-hidden">
      {/* Top Bar with Current Player */}
      <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-r from-amber-600 to-orange-600 shadow-lg z-10">
        <div className="flex items-center justify-between h-full px-8">
          {/* Back Button */}
          <button
            onClick={onBackToMenu}
            className="flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-all duration-200 font-medium"
          >
            <Home className="w-5 h-5" />
            Menú
          </button>

          {/* Current Player Display */}
          <motion.div
            className="flex items-center gap-4 bg-white/20 backdrop-blur-sm px-8 py-4 rounded-2xl border border-white/30"
            animate={{ 
              scale: [1, 1.05, 1],
              boxShadow: ["0 0 0 0 rgba(255,255,255,0.3)", "0 0 0 10px rgba(255,255,255,0.1)", "0 0 0 0 rgba(255,255,255,0.3)"]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="text-white font-medium">Turno de:</div>
            <div
              className="w-12 h-12 rounded-full border-4 border-white flex items-center justify-center shadow-lg"
              style={{
                backgroundColor: getCurrentPlayer()?.color,
              }}
            >
              <span className="text-white text-lg font-bold">
                {getCurrentPlayer()?.icon === 'User' ? '👤' : 
                 getCurrentPlayer()?.icon === 'Crown' ? '👑' :
                 getCurrentPlayer()?.icon === 'Star' ? '⭐' :
                 getCurrentPlayer()?.icon === 'Trophy' ? '🏆' :
                 getCurrentPlayer()?.icon === 'Target' ? '🎯' :
                 getCurrentPlayer()?.icon === 'Zap' ? '⚡' :
                 getCurrentPlayer()?.icon === 'Dices' ? '🎲' :
                 getCurrentPlayer()?.icon === 'Heart' ? '❤️' :
                 getCurrentPlayer()?.icon === 'Shield' ? '🛡️' :
                 getCurrentPlayer()?.icon === 'Sword' ? '⚔️' : '👤'}
              </span>
            </div>
            <div className="text-white">
              <div className="font-bold text-lg">{getCurrentPlayer()?.name}</div>
              <div className="text-sm opacity-90">Posición: {getCurrentPlayer()?.position}</div>
            </div>
          </motion.div>

          {/* Game Controls */}
          <div className="flex items-center gap-4">
            {/* History Toggle */}
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-lg hover:bg-white/30 transition-all duration-200"
            >
              📋 Historial
            </button>
            
            {/* Reset Button */}
            <button
              onClick={resetGame}
              className="flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-all duration-200 font-medium"
            >
              <RotateCcw className="w-5 h-5" />
              Reiniciar
            </button>
          </div>
        </div>
      </div>

      {/* Main Game Area */}
      <div className="pt-20 pb-24 px-8 h-full">
        <div className="flex justify-center items-center h-full">
          {/* Game Board - Much Larger */}
          <div className="flex-1 max-w-4xl">
            <GameBoard
              players={gameState.players}
              currentPlayerIndex={gameState.currentPlayerIndex}
            />
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-r from-amber-600 to-orange-600 shadow-lg">
        <div className="flex items-center justify-center h-full px-8">
          {/* Dice Area */}
          <motion.div
            className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30"
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center gap-6">
              {/* Dice Display */}
              <AnimatePresence mode="wait">
                {gameState.diceValue && (
                  <motion.div
                    key={gameState.diceValue}
                    className="text-8xl"
                    initial={{ scale: 0, rotateX: 180, rotateY: 180 }}
                    animate={{ 
                      scale: 1, 
                      rotateX: 0, 
                      rotateY: 0,
                      rotate: [0, 360, 0]
                    }}
                    exit={{ scale: 0, rotateX: -180, rotateY: -180 }}
                    transition={{ 
                      duration: 0.8,
                      ease: "easeOut"
                    }}
                  >
                    {gameState.diceValue === 1 && '⚀'}
                    {gameState.diceValue === 2 && '⚁'}
                    {gameState.diceValue === 3 && '⚂'}
                    {gameState.diceValue === 4 && '⚃'}
                    {gameState.diceValue === 5 && '⚄'}
                    {gameState.diceValue === 6 && '⚅'}
                  </motion.div>
                )}
              </AnimatePresence>
              
              {!gameState.diceValue && (
                <div className="w-20 h-20 bg-white/30 rounded-xl flex items-center justify-center">
                  <Dices className="w-10 h-10 text-white" />
                </div>
              )}

              {/* Roll Button */}
              <motion.button
                onClick={rollDice}
                disabled={!canRoll}
                className={`
                  px-8 py-4 rounded-xl font-bold text-xl transition-all duration-200
                  ${canRoll 
                    ? 'bg-yellow-400 text-amber-800 hover:bg-yellow-300 shadow-lg hover:shadow-xl' 
                    : 'bg-gray-400 text-gray-600 cursor-not-allowed'
                  }
                `}
                whileHover={canRoll ? { scale: 1.05 } : {}}
                whileTap={canRoll ? { scale: 0.95 } : {}}
                animate={canRoll ? {
                  boxShadow: ["0 0 0 0 rgba(255,193,7,0.4)", "0 0 0 20px rgba(255,193,7,0)", "0 0 0 0 rgba(255,193,7,0.4)"]
                } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🎲 {canRoll ? 'LANZAR DADO' : 'MOVIENDO...'}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Player Sidebar */}
      <motion.div
        className="absolute right-4 top-24 bottom-28 w-80 bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 overflow-hidden"
        initial={{ x: 320 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="p-6 h-full flex flex-col">
          <h3 className="font-jetbrains-mono text-xl font-bold text-amber-800 mb-6 text-center">
            🏆 Jugadores
          </h3>
          
          <div className="space-y-4 flex-1 overflow-y-auto">
            {gameState.players.map((player, index) => (
              <motion.div
                key={player.id}
                className={`
                  flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-200
                  ${index === gameState.currentPlayerIndex 
                    ? 'bg-yellow-50 border-yellow-300 shadow-md' 
                    : 'bg-white border-gray-200 hover:bg-gray-50'
                  }
                `}
                animate={index === gameState.currentPlayerIndex ? {
                  scale: [1, 1.02, 1],
                  borderColor: ["rgb(252 211 77)", "rgb(245 158 11)", "rgb(252 211 77)"]
                } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className="w-10 h-10 rounded-full border-3 flex items-center justify-center shadow-md"
                    style={{
                      backgroundColor: player.color + '30',
                      borderColor: player.color,
                    }}
                  >
                    <span className="text-lg">
                      {player.icon === 'User' ? '👤' : 
                       player.icon === 'Crown' ? '👑' :
                       player.icon === 'Star' ? '⭐' :
                       player.icon === 'Trophy' ? '🏆' :
                       player.icon === 'Target' ? '🎯' :
                       player.icon === 'Zap' ? '⚡' :
                       player.icon === 'Dices' ? '🎲' :
                       player.icon === 'Heart' ? '❤️' :
                       player.icon === 'Shield' ? '🛡️' :
                       player.icon === 'Sword' ? '⚔️' : '👤'}
                    </span>
                  </div>
                  <div>
                    <div className="font-bold" style={{ color: player.color }}>
                      {player.name}
                    </div>
                    <div className="text-sm text-gray-600">
                      #{index + 1}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-amber-700">
                    {player.position}
                  </div>
                  <div className="text-xs text-gray-500">
                    posición
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* History Panel */}
      <AnimatePresence>
        {showHistory && (
          <motion.div
            className="absolute left-4 top-24 bottom-28 w-80 bg-white/90 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 overflow-hidden"
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div className="p-6 h-full flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-jetbrains-mono text-lg font-bold text-amber-800">
                  📋 Historial
                </h3>
                <button
                  onClick={() => setShowHistory(false)}
                  className="text-gray-500 hover:text-gray-700 text-xl"
                >
                  ✕
                </button>
              </div>
              
              <div className="space-y-3 flex-1 overflow-y-auto">
                {gameState.moveHistory.slice(-10).reverse().map((move, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg border">
                    <div className="font-medium text-sm">{move.player}</div>
                    <div className="text-gray-600 text-sm">
                      {move.from} → {move.to}
                      {move.special && (
                        <div className="text-orange-600 font-medium text-xs mt-1">
                          {move.special}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {gameState.moveHistory.length === 0 && (
                  <div className="text-center text-gray-500 py-8">
                    No hay movimientos aún
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

        {/* Winner Modal */}
        <AnimatePresence>
          {isGameFinished && gameState.winner && (
            <motion.div
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="bg-white p-8 rounded-2xl shadow-2xl text-center max-w-md mx-4"
                initial={{ scale: 0, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0, y: 50 }}
              >
                <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
                <h2 className="font-jetbrains-mono text-3xl font-bold text-amber-800 mb-2">
                  ¡Felicitaciones!
                </h2>
                <div className="mb-6">
                  <div 
                    className="text-2xl font-bold mb-2"
                    style={{ color: gameState.winner.color }}
                  >
                    {gameState.winner.name}
                  </div>
                  <div className="text-gray-600">
                    ¡Ha ganado el juego!
                  </div>
                </div>
                <div className="flex gap-4 justify-center">
                  <button
                    onClick={resetGame}
                    className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    Jugar de Nuevo
                  </button>
                  <button
                    onClick={onBackToMenu}
                    className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                  >
                    Menú Principal
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
    </div>
  );
}