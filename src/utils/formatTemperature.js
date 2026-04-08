/**
 * Format temperature with degree symbol and unit
 * @param {number} temp - Temperature value
 * @param {string} unit - Unit system: 'metric' | 'imperial' | 'standard'
 * @returns {string} Formatted temperature string
 */
export const formatTemperature = (temp, unit = 'metric') => {
  const rounded = Math.round(temp);
  const symbol = unit === 'imperial' ? '°F' : unit === 'standard' ? 'K' : '°C';
  return `${rounded}${symbol}`;
};

/**
 * Format temperature without unit symbol (just number + °)
 * @param {number} temp - Temperature value
 * @returns {string} Formatted temperature
 */
export const formatTempShort = (temp) => {
  return `${Math.round(temp)}°`;
};

/**
 * Get temperature color class based on value (Celsius)
 * @param {number} temp - Temperature in Celsius
 * @returns {string} Tailwind color class
 */
export const getTempColorClass = (temp) => {
  if (temp <= 0) return 'text-blue-400';
  if (temp <= 10) return 'text-cyan-400';
  if (temp <= 20) return 'text-green-400';
  if (temp <= 30) return 'text-orange-400';
  return 'text-red-400';
};

/**
 * Get human readable temperature description
 * @param {number} temp - Temperature in Celsius
 * @returns {string} Description
 */
export const getTempDescription = (temp) => {
  if (temp <= 0) return 'Freezing';
  if (temp <= 10) return 'Cold';
  if (temp <= 18) return 'Cool';
  if (temp <= 25) return 'Comfortable';
  if (temp <= 32) return 'Warm';
  return 'Hot';
};

/**
 * Convert wind speed from m/s to km/h
 * @param {number} mps - Meters per second
 * @returns {number} Kilometers per hour
 */
export const mpsToKmh = (mps) => {
  return Math.round(mps * 3.6);
};

/**
 * Get wind direction from degrees
 * @param {number} deg - Degrees
 * @returns {string} Compass direction
 */
export const getWindDirection = (deg) => {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return directions[Math.round(deg / 45) % 8];
};

/**
 * Format visibility in km
 * @param {number} meters - Visibility in meters
 * @returns {string} Formatted visibility
 */
export const formatVisibility = (meters) => {
  if (meters >= 1000) {
    return `${(meters / 1000).toFixed(1)} km`;
  }
  return `${meters} m`;
};
