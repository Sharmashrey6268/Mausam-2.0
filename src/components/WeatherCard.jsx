import React from 'react';
import { Droplets, Wind, Thermometer, Gauge, Eye, Sunrise, Sunset } from 'lucide-react';
import { weatherService } from '../services/weatherApi';

const StatBadge = ({ icon: Icon, label, value, accent = 'lavender' }) => (
  <div className="glass-card rounded-2xl p-4 flex flex-col gap-2 group">
    <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
      accent === 'peach' ? 'bg-peach-faint' : 'bg-lavender-faint'
    }`}>
      <Icon className={`w-4 h-4 ${accent === 'peach' ? 'text-peach' : 'text-lavender-light'}`} strokeWidth={1.5} />
    </div>
    <p className="text-frost-dim text-xs font-body">{label}</p>
    <p className="text-frost font-display font-600 text-sm">{value}</p>
  </div>
);

const formatTime = (unix) => {
  const date = new Date(unix * 1000);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

const WeatherCard = ({ data, unit }) => {
  if (!data) return null;

  const { name, sys, main, weather, wind, visibility } = data;
  const condition = weather[0];
  const iconUrl = weatherService.getIconUrl(condition.icon, '4x');

  const toDisplay = (c) => unit === 'C' ? c : (c * 9/5 + 32);
  const fmt = (c) => `${Math.round(toDisplay(c))}°${unit}`;

  const getWeatherBg = (main) => {
    const m = main?.toLowerCase();
    if (m?.includes('rain') || m?.includes('drizzle')) return 'from-[#1a1040] to-[#0F172A]';
    if (m?.includes('cloud')) return 'from-[#1a1a2e] to-[#0F172A]';
    if (m?.includes('snow')) return 'from-[#1a2040] to-[#0F172A]';
    if (m?.includes('thunder')) return 'from-[#200a30] to-[#0F172A]';
    if (m?.includes('clear')) return 'from-[#1a1020] to-[#0F172A]';
    return 'from-[#1a1030] to-[#0F172A]';
  };

  return (
    <div className={`relative rounded-3xl overflow-hidden border border-glass-border animate-fadeIn
      bg-gradient-to-br ${getWeatherBg(condition.main)}`}
      style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.07)' }}
    >
      {/* Background ambient glow */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-lavender/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-peach/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 p-6 md:p-8">
        {/* Header: Location */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 bg-peach rounded-full animate-pulse-slow" />
              <span className="text-frost-dim text-xs font-mono uppercase tracking-widest">
                Live Weather
              </span>
            </div>
            <h1 className="font-display font-800 text-3xl md:text-4xl text-frost tracking-tight">
              {name}
            </h1>
            <p className="text-frost-dim text-sm font-body mt-1">
              {sys.country} · {new Date().toLocaleDateString('en-US', {
                weekday: 'long', month: 'long', day: 'numeric'
              })}
            </p>
          </div>

          {/* Weather icon */}
          <div className="relative animate-float">
            <div className="absolute inset-0 bg-lavender/10 rounded-full blur-2xl scale-150" />
            <img
              src={iconUrl}
              alt={condition.description}
              className="relative w-24 h-24 md:w-28 md:h-28 drop-shadow-2xl"
            />
          </div>
        </div>

        {/* Main temp */}
        <div className="flex items-end gap-4 mb-2">
          <div className="temp-display text-7xl md:text-8xl gradient-text">
            {fmt(main.temp)}
          </div>
        </div>
        <p className="text-frost-dim font-body capitalize mb-1">
          {condition.description}
        </p>
        <p className="text-frost-dim/60 text-sm font-body mb-8">
          Feels like <span className="text-peach font-500">{fmt(main.feels_like)}</span>
          &nbsp;·&nbsp;
          H: <span className="text-frost/70">{fmt(main.temp_max)}</span>
          &nbsp;·&nbsp;
          L: <span className="text-frost/70">{fmt(main.temp_min)}</span>
        </p>

        {/* Stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <StatBadge icon={Droplets} label="Humidity" value={`${main.humidity}%`} accent="lavender" />
          <StatBadge icon={Wind} label="Wind" value={`${Math.round(wind.speed)} m/s`} accent="peach" />
          <StatBadge icon={Gauge} label="Pressure" value={`${main.pressure} hPa`} accent="lavender" />
          <StatBadge icon={Thermometer} label="Feels Like" value={fmt(main.feels_like)} accent="peach" />
          <StatBadge icon={Eye} label="Visibility" value={`${(visibility / 1000).toFixed(1)} km`} accent="lavender" />
          <div className="glass-card rounded-2xl p-4 flex flex-col gap-2">
            <div className="w-8 h-8 rounded-xl bg-peach-faint flex items-center justify-center">
              <Sunrise className="w-4 h-4 text-peach" strokeWidth={1.5} />
            </div>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-frost-dim text-xs font-body">Sunrise</p>
                <p className="text-frost font-display font-600 text-sm">{formatTime(sys.sunrise)}</p>
              </div>
              <div className="text-right">
                <p className="text-frost-dim text-xs font-body">Sunset</p>
                <p className="text-frost font-display font-600 text-sm">{formatTime(sys.sunset)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
