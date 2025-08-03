"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Globe, ArrowRight, ArrowLeft, Users, Play, Settings } from 'lucide-react';
import EscaleraBackground from './EscaleraBackground';
import PlayerCustomization from './PlayerCustomization';
import GameLoadingScreen from './GameLoadingScreen';
import Game from './Game';

interface Player {
  id: number;
  name: string;
  color: string;
  icon: string;
}

export default function EscaleraMainMenu() {
  const [currentView, setCurrentView] = useState('main');
  const [playerCount, setPlayerCount] = useState(3);
  const [players, setPlayers] = useState<Player[]>([
    { id: 1, name: 'Jugador 1', color: '#ef4444', icon: 'User' },
    { id: 2, name: 'Jugador 2', color: '#3b82f6', icon: 'Crown' },
    { id: 3, name: 'Jugador 3', color: '#10b981', icon: 'Star' }
  ]);

  // Load saved player data on component mount
  useEffect(() => {
    try {
      const savedPlayers = localStorage.getItem('escalera_players');
      const savedPlayerCount = localStorage.getItem('escalera_player_count');
      
      if (savedPlayers && savedPlayerCount) {
        const parsedPlayers = JSON.parse(savedPlayers);
        const parsedPlayerCount = parseInt(savedPlayerCount);
        
        if (Array.isArray(parsedPlayers) && parsedPlayers.length > 0 && parsedPlayerCount > 0) {
          setPlayers(parsedPlayers);
          setPlayerCount(parsedPlayerCount);
        }
      }
    } catch (error) {
      console.warn('Could not load players from localStorage:', error);
    }
  }, []);

  const showLocalGameSetup = () => {
    setCurrentView('local-setup');
    generateDefaultPlayers();
  };

  const showPlayerCustomization = () => {
    setCurrentView('player-customization');
  };

  const handlePlayerCustomizationConfirm = (customizedPlayers: Player[]) => {
    setPlayers(customizedPlayers);
    // Save players to localStorage
    try {
      localStorage.setItem('escalera_players', JSON.stringify(customizedPlayers));
      localStorage.setItem('escalera_player_count', playerCount.toString());
    } catch (error) {
      console.warn('Could not save players to localStorage:', error);
    }
    setCurrentView('loading');
  };

  const handleLoadingComplete = () => {
    setCurrentView('game');
  };

  const handleBackToMenu = () => {
    setCurrentView('main');
  };

  const showNetworkGame = () => {
    alert('🚧 El juego en red está en desarrollo. ¡Próximamente disponible!');
  };

  const backToMainMenu = () => {
    setCurrentView('main');
  };

  const handlePlayerCountChange = (count: number) => {
    setPlayerCount(count);
    generateDefaultPlayers(count);
  };

  const generateDefaultPlayers = (count: number = playerCount) => {
    const defaultColors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];
    const defaultIcons = ['User', 'Crown', 'Star', 'Trophy', 'Target', 'Zap'];
    const newPlayers: Player[] = [];
    for (let i = 1; i <= count; i++) {
      newPlayers.push({
        id: i,
        name: `Jugador ${i}`,
        color: defaultColors[(i - 1) % defaultColors.length],
        icon: defaultIcons[(i - 1) % defaultIcons.length]
      });
    }
    setPlayers(newPlayers);
  };

  const updatePlayerName = (id: number, name: string) => {
    setPlayers(players.map(player => 
      player.id === id ? { ...player, name } : player
    ));
  };

  const startLocalGame = (customizedPlayers: Player[] = players) => {
    const gameData = {
      mode: 'local',
      players: customizedPlayers.map((p, index) => ({
        ...p,
        position: 1,
        color: p.color || getPlayerColor(index)
      })),
      currentPlayer: 0,
      gameStarted: new Date().toISOString()
    };

    alert(`🎉 ¡Juego iniciado!\n\nJugadores:\n${customizedPlayers.map(p => `• ${p.name}`).join('\n')}\n\n🎲 ¡Que comience la aventura en Escalera!`);
    console.log('Game Data:', gameData);
  };

  const getPlayerColor = (index: number) => {
    const colors = ['#ef4444', '#06b6d4', '#3b82f6', '#f59e0b'];
    return colors[index] || '#6b7280';
  };

  return (
    <section>
      {currentView !== 'loading' && currentView !== 'game' && <EscaleraBackground />}
      {currentView === 'game' ? (
        <Game 
          players={players}
          onBackToMenu={handleBackToMenu}
        />
      ) : currentView === 'loading' ? (
        <GameLoadingScreen
          players={players}
          onLoadingComplete={handleLoadingComplete}
        />
      ) : (
        <div className="min-h-screen bg-[#fff7ed]/80 flex items-center justify-center font-jetbrains-mono text-slate-800 relative">
          <div className={`${currentView === 'player-customization' ? 'w-full px-8' : 'max-w-5xl w-[90%]'} ${currentView === 'player-customization' ? 'flex justify-center' : 'flex justify-between items-start gap-16'} relative z-10`}>
        
        {currentView === 'player-customization' ? (
          <PlayerCustomization
            playerCount={playerCount}
            onConfirm={handlePlayerCustomizationConfirm}
            onBack={() => setCurrentView('local-setup')}
          />
        ) : (
          <>
            {/* Left Section */}
            <div className="flex-1">
              <AnimatePresence mode="wait">
                {currentView === 'main' && (
              <motion.div
                key="main"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                <h1 className="font-jetbrains-mono text-7xl font-bold mb-4 bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                  🪜 Escalera 🛝
                </h1>
                <p className="text-xl text-slate-600 font-normal">
                  ¡El clásico juego de escaleras y toboganes!
                </p>
              </motion.div>
            )}

            {currentView === 'local-setup' && (
              <motion.div
                key="local-setup"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="w-full"
              >
                <h2 className="font-jetbrains-mono text-3xl font-medium mb-8 text-slate-800">
                  Configuración del Juego Local
                </h2>
                
                <div className="mb-8">
                  <label className="block mb-4 font-medium text-slate-800">
                    <Users className="inline w-5 h-5 mr-2" />
                    Número de jugadores:
                  </label>
                  <div className="flex gap-4">
                    {[2, 3, 4, 5, 6].map((count) => (
                      <button
                        key={count}
                        onClick={() => handlePlayerCountChange(count)}
                        className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 border-2 backdrop-blur-sm ${
                          playerCount === count
                            ? 'bg-orange-500/90 text-white border-orange-500 shadow-lg'
                            : 'bg-white/80 text-slate-800 border-slate-200 hover:border-orange-500 hover:bg-orange-50/80 hover:shadow-md'
                        }`}
                      >
                        {count}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  {players.map((player) => (
                    <div key={player.id} className="space-y-2">
                      <label className="block font-medium text-slate-800">
                        Jugador {player.id}:
                      </label>
                      <input
                        type="text"
                        value={player.name}
                        onChange={(e) => updatePlayerName(player.id, e.target.value)}
                        placeholder={`Nombre del jugador ${player.id}`}
                        maxLength={20}
                        className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl bg-white/80 backdrop-blur-sm text-slate-800 transition-all duration-300 focus:outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10 shadow-sm"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={backToMainMenu}
                    className="flex items-center gap-2 px-6 py-3 bg-red-500/90 backdrop-blur-sm text-white rounded-xl font-medium transition-all duration-300 hover:bg-red-600 hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Volver
                  </button>
                  <button
                    onClick={showPlayerCustomization}
                    className="flex items-center gap-2 px-6 py-4 bg-orange-500/90 backdrop-blur-sm text-white rounded-xl font-medium transition-all duration-300 hover:bg-orange-600 hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    <Play className="w-4 h-4" />
                    Continuar
                  </button>
                </div>
              </motion.div>
            )}
              </AnimatePresence>
            </div>

            {/* Right Section */}
            <div className="flex-1 flex flex-col items-end gap-8">
          <AnimatePresence>
            {currentView === 'main' && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                <motion.div
                  onClick={showLocalGameSetup}
                  className="group cursor-pointer text-right"
                  whileHover={{ 
                    y: -8,
                    scale: 1.05
                  }}
                  transition={{ 
                    type: "spring",
                    stiffness: 300,
                    damping: 20
                  }}
                >
                  <div className="relative">
                    <h3 className="font-jetbrains-mono text-4xl font-semibold text-slate-800 transition-all duration-300 border-b-4 border-transparent group-hover:border-slate-800 pb-4">
                      Juego Local
                    </h3>
                    <motion.div
                      className="absolute -right-12 top-1/2 -translate-y-1/2 text-slate-800 opacity-0 group-hover:opacity-100"
                      initial={{ opacity: 0, x: -10 }}
                      whileHover={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ArrowRight className="w-8 h-8" />
                    </motion.div>
                  </div>
                </motion.div>

                <motion.div
                  onClick={showNetworkGame}
                  className="group cursor-not-allowed text-right opacity-60"
                  whileHover={{ 
                    y: -4,
                    scale: 1.02
                  }}
                  transition={{ 
                    type: "spring",
                    stiffness: 300,
                    damping: 20
                  }}
                >
                  <h3 className="font-jetbrains-mono text-4xl font-semibold text-slate-400 pb-4 transition-all duration-300">
                    Juego en Red
                  </h3>
                </motion.div>

                <div className="bg-orange-50/80 backdrop-blur-sm border border-orange-200 text-orange-700 px-4 py-3 rounded-lg text-right text-sm shadow-sm">
                  <Settings className="inline w-4 h-4 mr-2" />
                  🚧 El juego en red está en desarrollo
                </div>
              </motion.div>
            )}
          </AnimatePresence>
            </div>
          </>
        )}
          </div>
        </div>
      )}
    </section>
  );
} 