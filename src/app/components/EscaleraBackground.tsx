"use client";
import React from 'react';
import { 
  Dices, 
  Trophy, 
  Target, 
  Zap, 
  Crown, 
  Star, 
  ArrowUp, 
  ArrowDown, 
  Users, 
  Play,
  Home,
  Globe
} from 'lucide-react';

interface EscaleraBackgroundProps {
  iconCount?: number;
  zIndex?: number;
  className?: string;
}

export default function EscaleraBackground({ 
  iconCount = 650, 
  zIndex = -1,
  className = ""
}: EscaleraBackgroundProps) {
  const icons = React.useMemo(() => [
    Dices, Trophy, Target, Zap, Crown, Star, 
    ArrowUp, ArrowDown, Users, Play, Home, Globe
  ], []);

  const generateIcons = React.useCallback(() => {
    const iconElements = [];
    
    for (let i = 0; i < iconCount; i++) {
      const IconComponent = icons[Math.floor(Math.random() * icons.length)];
      const size = Math.floor(Math.random() * 20) + 16;
      const opacity = (Math.random() * 0.08) + 0.02;
      const rotation = Math.random() * 360;
      const top = `${Math.random() * 100}%`;
      const left = `${Math.random() * 100}%`;
      
      iconElements.push(
        <section
          key={i}
          className="absolute animate-pulse"
          style={{
            top,
            left,
            transform: `rotate(${rotation}deg)`,
            opacity,
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${3 + Math.random() * 2}s`
          }}
        >
          <IconComponent 
            size={size} 
            className="text-orange-400" 
          />
        </section>
      );
    }
    
    return iconElements;
  }, [icons, iconCount]);

  const [iconsToRender] = React.useState(() => generateIcons());

  return (
    <section 
      className={`fixed inset-0 w-full h-full overflow-hidden pointer-events-none ${className}`}
      style={{ 
        zIndex, 
        position: 'fixed'
      }}
      aria-hidden="true"
    >
      {iconsToRender}
    </section>
  );
}