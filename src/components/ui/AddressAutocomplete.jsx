'use client';
import { useState, useEffect, useRef } from 'react';
import { Search, Loader2, MapPin, X } from 'lucide-react';

export default function AddressAutocomplete({
  placeholder = 'Search address or hub location...',
  initialValue = '',
  onSelect,
  className = ''
}) {
  const [query, setQuery] = useState(initialValue);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);
  const containerRef = useRef(null);

  // Sync initialValue change
  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  // Debounced input search
  useEffect(() => {
    if (query.trim().length < 3) {
      setSuggestions([]);
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=6`);
        if (res.ok) {
          const data = await res.json();
          setSuggestions(data.features || []);
        }
      } catch (err) {
        console.error('Photon API error:', err);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  // Handle outside click to hide suggestions
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleSelect = (feature) => {
    const name = feature.properties.name || '';
    const city = feature.properties.city || '';
    const state = feature.properties.state || '';
    const country = feature.properties.country || '';
    const label = [name, city, state].filter(Boolean).join(', ');
    
    const [lng, lat] = feature.geometry.coordinates;

    setQuery(label);
    setSuggestions([]);
    setFocused(false);

    if (onSelect) {
      onSelect({
        name: label,
        lat,
        lng,
        raw: feature.properties
      });
    }
  };

  const clearInput = () => {
    setQuery('');
    setSuggestions([]);
    if (onSelect) {
      onSelect(null);
    }
  };

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <div className="relative">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          placeholder={placeholder}
          className="w-full pl-12 pr-10 py-4 rounded-2xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-200 outline-none transition-all text-dark-900 bg-white placeholder-gray-400 text-sm font-medium"
        />
        {loading && (
          <div className="absolute right-12 top-1/2 -translate-y-1/2">
            <Loader2 size={16} className="animate-spin text-primary-500" />
          </div>
        )}
        {query && (
          <button
            onClick={clearInput}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {focused && suggestions.length > 0 && (
        <div className="absolute z-[999] left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 max-h-64 overflow-y-auto backdrop-blur-xl bg-opacity-95">
          {suggestions.map((feature, idx) => {
            const name = feature.properties.name || '';
            const city = feature.properties.city || '';
            const state = feature.properties.state || '';
            const country = feature.properties.country || '';
            const addressDetails = [city, state, country].filter(Boolean).join(', ');

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelect(feature)}
                className="w-full px-5 py-3 text-left hover:bg-primary-50 transition-colors flex items-start gap-3 border-b border-gray-50 last:border-0"
              >
                <MapPin size={16} className="text-primary-500 mt-1 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-dark-900 truncate">{name}</p>
                  {addressDetails && (
                    <p className="text-xs text-gray-400 truncate mt-0.5">{addressDetails}</p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
