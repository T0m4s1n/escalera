"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Anchor, 
  Wind, 
  Waves,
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
}

interface GameLoadingScreenProps {
  players: Player[];
  onLoadingComplete: () => void;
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

export default function GameLoadingScreen({ players, onLoadingComplete }: GameLoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('Preparando la aventura...');

  useEffect(() => {
    const duration = 4000; // 4 seconds total loading time
    const interval = 50; // Update every 50ms
    const increment = 100 / (duration / interval);

    const loadingTexts = [
      'Preparando la aventura...',
      'Cargando el tablero...',
      'Posicionando escaleras...',
      'Colocando toboganes...',
      'Embarcando jugadores...',
      '¡Casi listo!'
    ];

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        const newProgress = Math.min(prev + increment, 100);
        
        // Update loading text based on progress
        const textIndex = Math.floor((newProgress / 100) * (loadingTexts.length - 1));
        setLoadingText(loadingTexts[textIndex] || loadingTexts[loadingTexts.length - 1]);
        
        if (newProgress >= 100) {
          clearInterval(progressInterval);
          setTimeout(onLoadingComplete, 800); // Small delay after reaching 100%
        }
        
        return newProgress;
      });
    }, interval);

    return () => clearInterval(progressInterval);
  }, [onLoadingComplete]);

  const getIconComponent = (iconName: string) => {
    const iconData = PLAYER_ICONS.find(icon => icon.name === iconName);
    return iconData ? iconData.component : User;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 w-screen h-screen bg-gradient-to-b from-sky-400 via-sky-300 to-blue-500 flex flex-col items-center justify-center font-jetbrains-mono overflow-hidden"
    >
      {/* Animated Clouds */}
      <div className="absolute inset-0 w-full overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white/30 rounded-full"
            style={{
              width: Math.random() * 120 + 60,
              height: Math.random() * 50 + 25,
              top: `${Math.random() * 70}%`,
              left: `-${Math.random() * 30 + 15}%`,
            }}
            animate={{
              x: [0, typeof window !== 'undefined' ? window.innerWidth + 300 : 1920],
            }}
            transition={{
              duration: Math.random() * 12 + 18,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 8,
            }}
          />
        ))}
      </div>

      {/* Animated Waves at Bottom */}
      <div className="absolute bottom-0 w-full h-40 overflow-hidden">
        <motion.div
          className="absolute bottom-0 w-[300%] h-full bg-gradient-to-t from-blue-600 to-blue-400"
          style={{
            borderRadius: "50% 50% 0 0 / 100% 100% 0 0",
          }}
          animate={{
            x: ["-66.67%", "0%"],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-0 w-[300%] h-3/4 bg-gradient-to-t from-blue-700 to-blue-500 opacity-70"
          style={{
            borderRadius: "50% 50% 0 0 / 100% 100% 0 0",
          }}
          animate={{
            x: ["0%", "-66.67%"],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-0 w-[300%] h-1/2 bg-gradient-to-t from-blue-800 to-blue-600 opacity-50"
          style={{
            borderRadius: "50% 50% 0 0 / 100% 100% 0 0",
          }}
          animate={{
            x: ["-33.33%", "33.33%"],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>

      {/* Ship with Players */}
      <div className="relative z-10 mb-16 w-full flex justify-center">
        <motion.div
          className="relative"
          animate={{
            y: [0, -12, 0],
            rotate: [0, 1.5, 0, -1.5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Ship Body */}
          <div className="bg-gradient-to-b from-amber-600 via-amber-700 to-amber-900 w-[600px] h-32 rounded-b-full relative shadow-2xl border-4 border-amber-800">
            {/* Ship Hull Details */}
            <div className="absolute bottom-2 left-8 right-8 h-4 bg-gradient-to-r from-amber-800 to-amber-900 rounded-full opacity-70"></div>
            <div className="absolute bottom-6 left-12 right-12 h-2 bg-amber-800 rounded-full opacity-50"></div>
            
            {/* Ship Deck */}
            <div className="absolute top-0 left-8 right-8 h-6 bg-gradient-to-r from-amber-500 to-amber-600 rounded-t-xl border-2 border-amber-700"></div>
            
            {/* Main Mast */}
            <div className="absolute top-[-100px] left-1/2 w-4 h-24 bg-gradient-to-b from-amber-700 to-amber-900 transform -translate-x-1/2 rounded-full shadow-lg"></div>
            
            {/* Secondary Mast */}
            <div className="absolute top-[-80px] left-1/3 w-3 h-20 bg-gradient-to-b from-amber-700 to-amber-900 transform -translate-x-1/2 rounded-full shadow-md"></div>
            
            {/* Main Sail */}
            <motion.div
              className="absolute top-[-90px] left-1/2 w-40 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg shadow-xl transform -translate-x-1/2 translate-x-6 border-2 border-gray-300"
              animate={{
                scaleX: [1, 1.15, 1],
                skewX: [0, 2, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Wind className="absolute top-2 right-2 w-6 h-6 text-sky-600" />
              <div className="absolute inset-2 border border-gray-400 rounded opacity-30"></div>
            </motion.div>

            {/* Secondary Sail */}
            <motion.div
              className="absolute top-[-70px] left-1/3 w-24 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg shadow-lg transform -translate-x-1/2 translate-x-3 border-2 border-gray-300"
              animate={{
                scaleX: [1, 1.1, 1],
                skewX: [0, 1.5, 0],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
            >
              <div className="absolute inset-1 border border-gray-400 rounded opacity-30"></div>
            </motion.div>

            {/* Players on Ship */}
            <div className="absolute top-[-20px] left-12 right-12 flex justify-between items-center">
              {players.map((player, index) => {
                const IconComponent = getIconComponent(player.icon);
                return (
                  <motion.div
                    key={player.id}
                    className="flex flex-col items-center"
                    initial={{ scale: 0, rotate: 180, y: -50 }}
                    animate={{ scale: 1, rotate: 0, y: 0 }}
                    transition={{
                      delay: 1 + index * 0.3,
                      duration: 0.8,
                      type: "spring",
                      stiffness: 150,
                      damping: 10,
                    }}
                  >
                    <motion.div
                      className="w-12 h-12 rounded-full border-3 flex items-center justify-center shadow-xl"
                      style={{
                        backgroundColor: player.color + '40',
                        borderColor: player.color,
                        borderWidth: '3px',
                      }}
                      animate={{
                        y: [0, -4, 0],
                        rotate: [0, 5, 0, -5, 0],
                      }}
                      transition={{
                        duration: 2.5 + index * 0.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.3,
                      }}
                    >
                      <IconComponent 
                        size={24} 
                        style={{ color: player.color }}
                      />
                    </motion.div>
                    <motion.span 
                      className="text-sm font-bold mt-2 px-2 py-1 rounded-lg text-white shadow-lg border"
                      style={{ 
                        backgroundColor: player.color + 'E6',
                        borderColor: player.color,
                      }}
                      animate={{
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.2,
                      }}
                    >
                      {player.name}
                    </motion.span>
                  </motion.div>
                );
              })}
            </div>

            {/* Ship Flag */}
            <motion.div
              className="absolute top-[-75px] right-12 w-10 h-8 bg-gradient-to-br from-red-400 to-red-600 shadow-lg border-2 border-red-700"
              style={{
                clipPath: "polygon(0 0, 80% 0, 100% 50%, 80% 100%, 0 100%)",
              }}
              animate={{
                scaleY: [1, 1.2, 1],
                rotate: [0, 3, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Star className="absolute top-0.5 left-1 w-3 h-3 text-yellow-300" />
            </motion.div>

            {/* Ship Details */}
            <div className="absolute top-4 left-16 w-8 h-4 bg-amber-800 rounded-full opacity-60"></div>
            <div className="absolute top-4 right-16 w-8 h-4 bg-amber-800 rounded-full opacity-60"></div>
            <div className="absolute top-8 left-20 w-12 h-2 bg-amber-900 rounded-full opacity-40"></div>
            <div className="absolute top-8 right-20 w-12 h-2 bg-amber-900 rounded-full opacity-40"></div>

            {/* Anchor */}
            <Anchor className="absolute bottom-[-12px] left-8 w-10 h-10 text-gray-600 drop-shadow-lg" />
            
            {/* Ship Wheel */}
            <motion.div
              className="absolute top-2 right-24 w-8 h-8 border-4 border-amber-900 rounded-full"
              animate={{
                rotate: [0, 360],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <div className="absolute inset-1 border-2 border-amber-800 rounded-full"></div>
              <div className="absolute top-1/2 left-1/2 w-1 h-4 bg-amber-900 transform -translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute top-1/2 left-1/2 w-4 h-1 bg-amber-900 transform -translate-x-1/2 -translate-y-1/2"></div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Loading Progress */}
      <div className="relative z-10 w-full max-w-md px-8">
        <motion.h2
          className="text-2xl font-bold text-white text-center mb-6 drop-shadow-lg"
          animate={{
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {loadingText}
        </motion.h2>

        {/* Progress Bar Background */}
        <div className="w-full h-4 bg-white/30 rounded-full overflow-hidden shadow-inner backdrop-blur-sm border border-white/20">
          {/* Progress Bar Fill */}
          <motion.div
            className="h-full bg-gradient-to-r from-orange-400 to-orange-600 rounded-full shadow-sm"
            style={{
              width: `${progress}%`,
            }}
            transition={{
              duration: 0.3,
              ease: "easeOut",
            }}
          />
        </div>

        {/* Progress Percentage */}
        <motion.div
          className="text-center mt-4 text-white font-bold text-lg drop-shadow-lg"
          animate={{
            scale: progress === 100 ? [1, 1.1, 1] : 1,
          }}
          transition={{
            duration: 0.5,
            ease: "easeInOut",
          }}
        >
          {Math.round(progress)}%
        </motion.div>
      </div>

      {/* Sparkle Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-yellow-300 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 80}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 2 + 1,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}