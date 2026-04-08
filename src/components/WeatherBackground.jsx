import React, { useEffect, useState } from 'react';

const RainDrop = ({ style }) => (
  <div
    className="rain-drop"
    style={{ height: '80px', ...style }}
  />
);

const WeatherBackground = ({ condition }) => {
  const [drops, setDrops] = useState([]);

  const isRain = condition?.toLowerCase().includes('rain') || condition?.toLowerCase().includes('drizzle');
  const isSnow = condition?.toLowerCase().includes('snow');
  const isThunder = condition?.toLowerCase().includes('thunder');
  const isClear = condition?.toLowerCase().includes('clear');
  const isCloudy = condition?.toLowerCase().includes('cloud');

  useEffect(() => {
    if (isRain || isThunder) {
      const newDrops = Array.from({ length: 40 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        animationDuration: `${0.6 + Math.random() * 0.8}s`,
        animationDelay: `${Math.random() * 1.5}s`,
        opacity: 0.2 + Math.random() * 0.3,
      }));
      setDrops(newDrops);
    } else {
      setDrops([]);
    }
  }, [condition]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Base ambient orbs */}
      <div
        className="ambient-orb w-96 h-96 opacity-20"
        style={{
          background: 'radial-gradient(circle, #8B5CF6, transparent)',
          top: '-10%',
          right: '-5%',
        }}
      />
      <div
        className="ambient-orb w-80 h-80 opacity-15"
        style={{
          background: 'radial-gradient(circle, #FDBA74, transparent)',
          bottom: '10%',
          left: '-5%',
        }}
      />

      {/* Condition-specific accents */}
      {isClear && (
        <div
          className="ambient-orb w-64 h-64 opacity-10 animate-pulse-slow"
          style={{
            background: 'radial-gradient(circle, #FCD34D, transparent)',
            top: '20%',
            right: '20%',
          }}
        />
      )}

      {isCloudy && (
        <div
          className="ambient-orb w-72 h-72 opacity-8"
          style={{
            background: 'radial-gradient(circle, #94A3B8, transparent)',
            top: '15%',
            left: '30%',
          }}
        />
      )}

      {isThunder && (
        <div
          className="ambient-orb w-64 h-64 opacity-15 animate-pulse-slow"
          style={{
            background: 'radial-gradient(circle, #7C3AED, transparent)',
            top: '5%',
            left: '40%',
            animationDuration: '0.5s',
          }}
        />
      )}

      {/* Rain drops */}
      {drops.map((drop) => (
        <RainDrop
          key={drop.id}
          style={{
            left: drop.left,
            top: '-80px',
            animationDuration: drop.animationDuration,
            animationDelay: drop.animationDelay,
            opacity: drop.opacity,
          }}
        />
      ))}

      {/* Snow particles */}
      {isSnow && (
        <div className="absolute inset-0">
          {Array.from({ length: 20 }, (_, i) => (
            <div
              key={i}
              className="absolute w-1.5 h-1.5 bg-white/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDuration: `${4 + Math.random() * 4}s`,
                animationDelay: `${Math.random() * 3}s`,
                filter: 'blur(0.5px)',
              }}
            />
          ))}
        </div>
      )}

      {/* Noise overlay */}
      <div className="noise-overlay" />
    </div>
  );
};

export default WeatherBackground;
