import React, { useState } from 'react';
import { Globe, ChevronDown, ArrowRight } from 'lucide-react';
import { COUNTRIES, STATES_BY_COUNTRY, getCapitalCity } from '../services/locationData';

const Select = ({ value, onChange, placeholder, options, disabled }) => (
  <div className="relative">
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      className="w-full glass-input rounded-xl px-4 py-3 pr-10 text-sm font-body
        appearance-none cursor-pointer
        disabled:opacity-40 disabled:cursor-not-allowed"
    >
      <option value="" className="bg-night">{placeholder}</option>
      {options.map((opt) => (
        <option key={opt.value || opt} value={opt.value || opt} className="bg-night">
          {opt.label || opt}
        </option>
      ))}
    </select>
    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-frost-dim pointer-events-none" strokeWidth={1.5} />
  </div>
);

const LocationSelector = ({ onSearch }) => {
  const [country, setCountry] = useState('');
  const [state, setState] = useState('');
  const [expanded, setExpanded] = useState(false);

  const states = STATES_BY_COUNTRY[country] || [];

  const handleSearch = () => {
    const city = getCapitalCity(country, state);
    if (city) onSearch(city);
  };

  const countryOptions = COUNTRIES.map(c => ({ value: c.code, label: c.name }));

  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-5 py-4 hover:bg-glass-hover transition-colors"
      >
        <div className="flex items-center gap-3">
          <Globe className="w-4 h-4 text-lavender-light" strokeWidth={1.5} />
          <span className="font-display font-600 text-sm text-frost">Browse by Location</span>
        </div>
        <ChevronDown className={`w-4 h-4 text-frost-dim transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} strokeWidth={1.5} />
      </button>

      {expanded && (
        <div className="px-5 pb-5 space-y-3 border-t border-glass-border animate-slideUp">
          <div className="pt-4">
            <Select
              value={country}
              onChange={(v) => { setCountry(v); setState(''); }}
              placeholder="Select Country"
              options={countryOptions}
            />
          </div>

          {country && states.length > 0 && (
            <Select
              value={state}
              onChange={setState}
              placeholder="Select State / Region (optional)"
              options={states}
            />
          )}

          {country && (
            <button
              onClick={handleSearch}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl
                bg-gradient-to-r from-lavender/20 to-peach/10
                border border-lavender/20
                text-frost text-sm font-display font-600
                hover:from-lavender/30 hover:to-peach/20
                hover:border-lavender/40
                transition-all duration-300 hover:shadow-glow-lavender
                active:scale-[0.98] group"
            >
              Get Weather
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={1.5} />
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default LocationSelector;
