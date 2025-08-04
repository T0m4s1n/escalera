"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Home, RotateCcw, History, Trophy, Settings, Volume2, VolumeX } from 'lucide-react';

interface Player {
  id: number;
  name: string;
  color: string;
  icon: string;
  position: number;
}

interface GameMenuProps {
  players: Player[];
  currentPlayerIndex: number;
  onBackToMenu: () => void;
  onResetGame: () => void;
  showHistory: boolean;
  onToggleHistory: () => void;
  moveHistory: any[];
}

export default function GameMenu({
  players,
  currentPlayerIndex,
  onBackToMenu,
  onResetGame,
  showHistory,
  onToggleHistory,
  moveHistory
}: GameMenuProps) {
  const [soundEnabled, setSoundEnabled] = React.useState(true);

  const getCurrentPlayer = () => players[currentPlayerIndex];

  return (
    <motion.div
      className="fixed left-4 top-4 bottom-4 w-80 bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/50 overflow-hidden z-20"
      initial={{ x: -320 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-600 to-orange-600 p-6 text-white">
          <h2 className="font-bold text-xl mb-2">🎲 Escaleras y Toboganes</h2>
          <div className="text-sm opacity-90">Panel de Control</div>
        </div>

        {/* Current Player Section */}
        <div className="p-6 border-b border-gray-200">
          <h3 className="font-semibold text-gray-800 mb-3">Turno Actual</h3>
          <motion.div
            className="flex items-center gap-3 p-3 rounded-xl border-2"
            style={{ 
              backgroundColor: getCurrentPlayer()?.color + '15',
              borderColor: getCurrentPlayer()?.color + '40'
            }}
            animate={{ 
              scale: [1, 1.02, 1],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div
              className="w-12 h-12 rounded-full border-3 flex items-center justify-center shadow-md"
              style={{
                backgroundColor: getCurrentPlayer()?.color,
                borderColor: 'white',
              }}
            >
              <span className="text-white text-lg">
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
            <div>
              <div className="font-bold text-lg">{getCurrentPlayer()?.name}</div>
              <div className="text-sm text-gray-600">Posición: {getCurrentPlayer()?.position}</div>
            </div>
          </motion.div>
        </div>

        {/* Players List */}
        <div className="p-6 border-b border-gray-200 flex-1 overflow-y-auto">
          <h3 className="font-semibold text-gray-800 mb-3">🏆 Jugadores</h3>
          <div className="space-y-3">
            {players.map((player, index) => (
              <motion.div
                key={player.id}
                className={`
                  flex items-center justify-between p-3 rounded-lg border transition-all duration-200
                  ${index === currentPlayerIndex 
                    ? 'bg-yellow-50 border-yellow-300 shadow-sm' 
                    : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                  }
                `}
                animate={index === currentPlayerIndex ? {
                  borderColor: ["rgb(252 211 77)", "rgb(245 158 11)", "rgb(252 211 77)"]
                } : {}}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className="w-8 h-8 rounded-full border-2 flex items-center justify-center"
                    style={{
                      backgroundColor: player.color + '30',
                      borderColor: player.color,
                    }}
                  >
                    <span className="text-sm">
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
                    <div className="font-medium text-sm" style={{ color: player.color }}>
                      {player.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      #{index + 1}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-amber-700">
                    {player.position}
                  </div>
                  <div className="text-xs text-gray-500">
                    pos
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Game Controls */}
        <div className="p-6">
          <h3 className="font-semibold text-gray-800 mb-3">Controles</h3>
          <div className="space-y-2">
            <button
              onClick={onToggleHistory}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 font-medium
                ${showHistory 
                  ? 'bg-blue-100 text-blue-700 border border-blue-300' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
                }
              `}
            >
              <History className="w-5 h-5" />
              {showHistory ? 'Ocultar Historial' : 'Ver Historial'}
            </button>
            
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="w-full flex items-center gap-3 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all duration-200 border border-gray-200 font-medium"
            >
              {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
              {soundEnabled ? 'Silenciar' : 'Activar Sonido'}
            </button>
            
            <button
              onClick={onResetGame}
              className="w-full flex items-center gap-3 px-4 py-3 bg-orange-100 text-orange-700 rounded-lg hover:bg-orange-200 transition-all duration-200 border border-orange-300 font-medium"
            >
              <RotateCcw className="w-5 h-5" />
              Reiniciar Juego
            </button>
            
            <button
              onClick={onBackToMenu}
              className="w-full flex items-center gap-3 px-4 py-3 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-all duration-200 border border-red-300 font-medium"
            >
              <Home className="w-5 h-5" />
              Volver al Menú
            </button>
          </div>
        </div>
      </div>

      {/* History Panel Overlay */}
      {showHistory && (
        <motion.div
          className="absolute inset-0 bg-white/95 backdrop-blur-lg z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="h-full flex flex-col">
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-lg">📋 Historial de Movimientos</h3>
                <button
                  onClick={onToggleHistory}
                  className="text-white hover:text-gray-200 text-xl font-bold"
                >
                  ✕
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-3">
                {moveHistory.slice(-15).reverse().map((move, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="font-medium text-sm text-gray-800">{move.player}</div>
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
                {moveHistory.length === 0 && (
                  <div className="text-center text-gray-500 py-8">
                    No hay movimientos registrados aún
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}