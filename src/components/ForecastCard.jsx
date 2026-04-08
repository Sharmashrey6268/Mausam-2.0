import React from 'react';
import { weatherService } from '../services/weatherApi';

const ForecastCard = ({ day, unit, index = 0 }) => {
  const { dt, main, weather } = day;
  const condition = weather[0];
  const iconUrl = weatherService.getIconUrl(condition.icon, '2x');
  const date = new Date(dt * 1000);

  const toDisplay = (c) => unit === 'C' ? c : (c * 9/5 + 32);
  const fmt = (c) => `${Math.round(toDisplay(c))}°`;

  const isToday = new Date().toDateString() === date.toDateString();
  const dayLabel = isToday ? 'Today' : date.toLocaleDateString('en-US', { weekday: 'short' });
  const dateLabel = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

  return (
    <div
      className="glass-card rounded-2xl p-4 flex flex-col items-center gap-3 cursor-default animate-fadeIn"
      style={{ animationDelay: `${index * 0.07}s`, opacity: 0 }}
    >
      {/* Day */}
      <div className="text-center">
        <p className={`font-display font-600 text-sm ${isToday ? 'text-lavender-light' : 'text-frost'}`}>
          {dayLabel}
        </p>
        <p className="text-frost-dim/60 text-xs font-mono">{dateLabel}</p>
      </div>

      {/* Divider */}
      <div className="w-px h-4 bg-glass-border" />

      {/* Icon */}
      <div className="relative">
        <div className="absolute inset-0 bg-lavender/5 rounded-full blur-xl scale-150" />
        <img src={iconUrl} alt={condition.description} className="relative w-12 h-12 drop-shadow-lg" />
      </div>

      {/* Description */}
      <p className="text-frost-dim/70 text-xs font-body capitalize text-center leading-tight px-1">
        {condition.description}
      </p>

      {/* Temps */}
      <div className="flex gap-2 items-center">
        <span className="font-display font-700 text-base text-frost">{fmt(main.temp_max)}</span>
        <span className="text-frost-dim/40 text-xs">/</span>
        <span className="font-display font-400 text-sm text-frost-dim">{fmt(main.temp_min)}</span>
      </div>

      {/* Humidity pill */}
      <div className="flex items-center gap-1 bg-lavender-faint rounded-full px-2.5 py-1">
        <span className="text-lavender-light text-xs">💧</span>
        <span className="text-lavender-light text-xs font-mono">{main.humidity}%</span>
      </div>
    </div>
  );
};

export default ForecastCard;
