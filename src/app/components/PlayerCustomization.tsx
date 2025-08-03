"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Crown, 
  Star, 
  Trophy, 
  Target, 
  Zap, 
  Dices, 
  Heart,
  Shield,
  Sword,
  ArrowLeft,
  Check
} from 'lucide-react';

interface Player {
  id: number;
  name: string;
  color: string;
  icon: string;
}

interface PlayerCustomizationProps {
  playerCount: number;
  onConfirm: (players: Player[]) => void;
  onBack: () => void;
}

const PLAYER_COLORS = [
  '#ef4444', // red
  '#3b82f6', // blue
  '#10b981', // green
  '#f59e0b', // yellow
  '#8b5cf6', // purple
  '#ec4899', // pink
  '#06b6d4', // cyan
  '#f97316', // orange
  '#6b7280', // gray
  '#84cc16', // lime
  '#f472b6', // rose
  '#14b8a6', // teal
];

const PLAYER_ICONS = [
  { name: 'User', component: User },
  { name: 'Crown', component: Crown },
  { name: 'Star', component: Star },
  { name: 'Trophy', component: Trophy },
  { name: 'Target', component: Target },
  { name: 'Zap', component: Zap },
  { name: 'Dices', component: Dices },
  { name: 'Heart', component: Heart },
  { name: 'Shield', component: Shield },
  { name: 'Sword', component: Sword },
];

export default function PlayerCustomization({ 
  playerCount, 
  onConfirm, 
  onBack 
}: PlayerCustomizationProps) {
  const [players, setPlayers] = useState<Player[]>(() => {
    const initialPlayers = [];
    for (let i = 1; i <= playerCount; i++) {
      initialPlayers.push({
        id: i,
        name: `Jugador ${i}`,
        color: PLAYER_COLORS[(i - 1) % PLAYER_COLORS.length],
        icon: PLAYER_ICONS[(i - 1) % PLAYER_ICONS.length].name
      });
    }
    return initialPlayers;
  });

  const updatePlayerName = (id: number, name: string) => {
    setPlayers(players.map(player => 
      player.id === id ? { ...player, name } : player
    ));
  };

  const updatePlayerColor = (id: number, color: string) => {
    // Check if color is already taken by another player
    const isColorTaken = players.some(player => player.id !== id && player.color === color);
    if (isColorTaken) {
      alert('⚠️ Este color ya está siendo usado por otro jugador.');
      return;
    }
    
    setPlayers(players.map(player => 
      player.id === id ? { ...player, color } : player
    ));
  };

  const updatePlayerIcon = (id: number, icon: string) => {
    // Check if icon is already taken by another player
    const isIconTaken = players.some(player => player.id !== id && player.icon === icon);
    if (isIconTaken) {
      alert('⚠️ Este ícono ya está siendo usado por otro jugador.');
      return;
    }
    
    setPlayers(players.map(player => 
      player.id === id ? { ...player, icon } : player
    ));
  };

  const handleConfirm = () => {
    // Validate player names
    const validPlayers = players.filter(p => p.name.trim() !== '');
    if (validPlayers.length !== players.length) {
      alert('⚠️ Por favor, ingresa nombres válidos para todos los jugadores.');
      return;
    }

    // Check for duplicate names
    const uniqueNames = new Set(players.map(p => p.name.toLowerCase().trim()));
    if (uniqueNames.size !== players.length) {
      alert('⚠️ Los nombres de los jugadores deben ser únicos.');
      return;
    }

    // Check for duplicate colors
    const uniqueColors = new Set(players.map(p => p.color));
    if (uniqueColors.size !== players.length) {
      alert('⚠️ Cada jugador debe tener un color único.');
      return;
    }

    // Check for duplicate icons
    const uniqueIcons = new Set(players.map(p => p.icon));
    if (uniqueIcons.size !== players.length) {
      alert('⚠️ Cada jugador debe tener un ícono único.');
      return;
    }

    onConfirm(players);
  };

  const getIconComponent = (iconName: string) => {
    const iconData = PLAYER_ICONS.find(icon => icon.name === iconName);
    return iconData ? iconData.component : User;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ 
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94] // easeOutQuart
      }}
      className="w-full max-w-none"
    >
      <h2 className="font-jetbrains-mono text-3xl font-medium mb-8 text-slate-800 text-center">
        Personaliza a los Jugadores
      </h2>
      
      {/* Players Grid */}
      <div className="grid grid-cols-6 gap-6 mb-8 w-full px-4">
        {players.map((player) => {
          const IconComponent = getIconComponent(player.icon);
          
          return (
            <motion.div
              key={player.id}
              className="flex flex-col items-center space-y-3 p-4 bg-white/80 backdrop-blur-sm rounded-xl border-2 border-slate-200 shadow-sm"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ 
                scale: 1.02,
                transition: { duration: 0.2, ease: "easeOut" }
              }}
              transition={{ 
                duration: 0.4,
                delay: player.id * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
            >
              {/* Player Icon */}
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center border-4 shadow-lg"
                style={{ 
                  backgroundColor: player.color + '20',
                  borderColor: player.color 
                }}
              >
                <IconComponent 
                  size={24} 
                  style={{ color: player.color }}
                />
              </div>

              {/* Player Name Input */}
              <input
                type="text"
                value={player.name}
                onChange={(e) => updatePlayerName(player.id, e.target.value)}
                placeholder={`Jugador ${player.id}`}
                maxLength={15}
                className="w-full px-3 py-2 text-center border-2 border-slate-200 rounded-lg bg-white/80 backdrop-blur-sm text-slate-800 font-medium transition-all duration-300 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20"
              />

              {/* Color Selection */}
              <div className="w-full">
                <label className="block text-xs font-medium text-slate-600 mb-2 text-center">
                  Color
                </label>
                <div className="grid grid-cols-4 gap-1.5">
                  {PLAYER_COLORS.map((color) => {
                    const isColorTaken = players.some(p => p.id !== player.id && p.color === color);
                    const isCurrentPlayerColor = player.color === color;
                    
                    return (
                      <button
                        key={color}
                        onClick={() => updatePlayerColor(player.id, color)}
                        disabled={isColorTaken}
                        className={`w-8 h-8 rounded-full border-2 transition-all duration-300 ease-out relative ${
                          isCurrentPlayerColor
                            ? 'border-slate-800 scale-110 shadow-lg' 
                            : isColorTaken
                            ? 'border-slate-300 opacity-50 cursor-not-allowed'
                            : 'border-slate-300 hover:border-slate-500 hover:scale-105'
                        }`}
                        style={{ backgroundColor: color }}
                      >
                        {isColorTaken && !isCurrentPlayerColor && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-6 h-0.5 bg-slate-600 rotate-45"></div>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Icon Selection */}
              <div className="w-full">
                <label className="block text-xs font-medium text-slate-600 mb-2 text-center">
                  Ícono
                </label>
                <div className="grid grid-cols-5 gap-1">
                  {PLAYER_ICONS.map((iconData) => {
                    const IconComp = iconData.component;
                    const isIconTaken = players.some(p => p.id !== player.id && p.icon === iconData.name);
                    const isCurrentPlayerIcon = player.icon === iconData.name;
                    
                    return (
                      <button
                        key={iconData.name}
                        onClick={() => updatePlayerIcon(player.id, iconData.name)}
                        disabled={isIconTaken}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ease-out relative ${
                          isCurrentPlayerIcon
                            ? 'bg-orange-500 text-white shadow-lg scale-110'
                            : isIconTaken
                            ? 'bg-slate-100 text-slate-400 opacity-50 cursor-not-allowed'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:scale-105'
                        }`}
                      >
                        <IconComp size={16} />
                        {isIconTaken && !isCurrentPlayerIcon && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-4 h-0.5 bg-slate-600 rotate-45"></div>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center gap-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-6 py-3 bg-red-500/90 backdrop-blur-sm text-white rounded-xl font-medium transition-all duration-300 hover:bg-red-600 hover:-translate-y-0.5 hover:shadow-lg"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver
        </button>
        <button
          onClick={handleConfirm}
          className="flex items-center gap-2 px-8 py-3 bg-green-500/90 backdrop-blur-sm text-white rounded-xl font-medium transition-all duration-300 hover:bg-green-600 hover:-translate-y-0.5 hover:shadow-lg"
        >
          <Check className="w-4 h-4" />
          Confirmar Jugadores
        </button>
      </div>
    </motion.div>
  );
}