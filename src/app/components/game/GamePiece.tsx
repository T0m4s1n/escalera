"use client";

import React from 'react';
import { motion } from 'framer-motion';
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
  Sword
} from 'lucide-react';

interface Player {
  id: number;
  name: string;
  color: string;
  icon: string;
  position: number;
}

interface GamePieceProps {
  player: Player;
  size?: 'small' | 'medium' | 'large';
  isActive?: boolean;
  style?: React.CSSProperties;
  className?: string;
}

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

const SIZE_CONFIGS = {
  small: {
    container: 'w-6 h-6',
    icon: 12,
    border: 'border-2',
  },
  medium: {
    container: 'w-8 h-8',
    icon: 16,
    border: 'border-2',
  },
  large: {
    container: 'w-12 h-12',
    icon: 24,
    border: 'border-3',
  },
};

export default function GamePiece({ 
  player, 
  size = 'medium', 
  isActive = false,
  style,
  className = '' 
}: GamePieceProps) {
  const getIconComponent = (iconName: string) => {
    const iconData = PLAYER_ICONS.find(icon => icon.name === iconName);
    return iconData ? iconData.component : User;
  };

  const IconComponent = getIconComponent(player.icon);
  const sizeConfig = SIZE_CONFIGS[size];

  return (
    <motion.div
      className={`
        ${sizeConfig.container} 
        ${sizeConfig.border}
        rounded-full flex items-center justify-center shadow-lg
        ${isActive ? 'ring-4 ring-yellow-400 ring-opacity-60' : ''}
        ${className}
      `}
      style={{
        backgroundColor: player.color + '30',
        borderColor: player.color,
        ...style,
      }}
      animate={isActive ? {
        scale: [1, 1.1, 1],
        rotate: [0, 5, -5, 0],
      } : {}}
      transition={{
        duration: isActive ? 2 : 0.3,
        repeat: isActive ? Infinity : 0,
        ease: "easeInOut",
      }}
      whileHover={{ scale: 1.1 }}
    >
      <IconComponent 
        size={sizeConfig.icon} 
        style={{ color: player.color }}
      />
      
      {/* Player name tooltip on hover */}
      <div className="absolute bottom-full mb-1 left-1/2 transform -translate-x-1/2 
                      bg-gray-800 text-white text-xs px-2 py-1 rounded 
                      opacity-0 hover:opacity-100 transition-opacity duration-200
                      whitespace-nowrap pointer-events-none z-50">
        {player.name}
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 
                        border-l-2 border-r-2 border-t-2 border-transparent border-t-gray-800"></div>
      </div>
    </motion.div>
  );
}