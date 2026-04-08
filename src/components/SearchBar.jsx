import React, { useState, useRef, useEffect } from 'react';
import { Search, MapPin, X, Loader2 } from 'lucide-react';
import { weatherService } from '../services/weatherApi';

const SearchBar = ({ onSearch, onGeolocate, isLoading }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestLoading, setSuggestLoading] = useState(false);
  const debounceRef = useRef(null);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    clearTimeout(debounceRef.current);
    if (val.length < 2) { setSuggestions([]); setShowSuggestions(false); return; }
    debounceRef.current = setTimeout(async () => {
      try {
        setSuggestLoading(true);
        const results = await weatherService.searchCities(val);
        setSuggestions(results);
        setShowSuggestions(results.length > 0);
      } catch { setSuggestions([]); }
      finally { setSuggestLoading(false); }
    }, 350);
  };

  const handleSelect = (city) => {
    const name = city.local_names?.en || city.name;
    const searchQuery = city.state ? `${name},${city.state},${city.country}` : `${name},${city.country}`;
    setQuery(`${name}${city.state ? ', ' + city.state : ''}, ${city.country}`);
    setShowSuggestions(false);
    onSearch(searchQuery);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setShowSuggestions(false);
      onSearch(query.trim());
    }
  };

  const clearInput = () => {
    setQuery('');
    setSuggestions([]);
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="glass-card rounded-2xl p-1.5 flex items-center gap-2">
          {/* Search Icon */}
          <div className="pl-3 text-frost-dim">
            {isLoading
              ? <Loader2 className="w-5 h-5 animate-spin text-lavender-light" />
              : <Search className="w-5 h-5" strokeWidth={1.5} />
            }
          </div>

          {/* Input */}
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={handleChange}
            placeholder="Search city, e.g. Tokyo, Paris..."
            className="flex-1 bg-transparent py-3 px-2 text-frost placeholder-frost-dim/50 font-body text-sm focus:outline-none"
            autoComplete="off"
          />

          {/* Clear */}
          {query && (
            <button type="button" onClick={clearInput}
              className="p-2 text-frost-dim hover:text-frost transition-colors rounded-xl">
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          )}

          {/* Divider */}
          <div className="w-px h-6 bg-glass-border" />

          {/* Geo button */}
          <button
            type="button"
            onClick={onGeolocate}
            title="Use my location"
            className="p-3 text-frost-dim hover:text-peach transition-all duration-300 rounded-xl hover:bg-peach-faint group"
          >
            <MapPin className="w-4 h-4 group-hover:scale-110 transition-transform" strokeWidth={1.5} />
          </button>

          {/* Search button */}
          <button
            type="submit"
            disabled={!query.trim() || isLoading}
            className="px-5 py-3 rounded-xl font-display font-600 text-sm text-white
              bg-gradient-to-r from-lavender to-lavender-dark
              hover:from-lavender-light hover:to-lavender
              disabled:opacity-40 disabled:cursor-not-allowed
              transition-all duration-300 hover:shadow-glow-lavender
              active:scale-95"
          >
            Search
          </button>
        </div>
      </form>

      {/* Suggestions dropdown */}
      {showSuggestions && (
        <div className="absolute top-full left-0 right-0 mt-2 glass-card rounded-2xl overflow-hidden z-50 animate-slideUp">
          {suggestLoading ? (
            <div className="p-4 flex items-center justify-center gap-2 text-frost-dim text-sm">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Searching cities…</span>
            </div>
          ) : (
            suggestions.map((city, i) => (
              <button
                key={`${city.lat}-${city.lon}-${i}`}
                onClick={() => handleSelect(city)}
                className="w-full flex items-center gap-3 px-5 py-3.5 hover:bg-glass-hover transition-colors text-left group border-b border-glass-border last:border-0"
              >
                <MapPin className="w-4 h-4 text-lavender-light flex-shrink-0 group-hover:text-peach transition-colors" strokeWidth={1.5} />
                <div>
                  <span className="text-frost text-sm font-body">
                    {city.local_names?.en || city.name}
                  </span>
                  <span className="text-frost-dim text-xs ml-2">
                    {city.state ? `${city.state}, ` : ''}{city.country}
                  </span>
                </div>
                <span className="ml-auto text-xs font-mono text-frost-dim/50">
                  {city.lat.toFixed(1)}°, {city.lon.toFixed(1)}°
                </span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
