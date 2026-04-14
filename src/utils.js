// Known new moon reference date
const KNOWN_NEW_MOON = new Date('2024-01-11T11:57:00Z');
const SYNODIC_MONTH = 29.53058770576;

// Returns a value between 0 and 1 representing position in lunar cycle
export function getMoonPhaseValue(date) {
  const d = new Date(date);
  const diff = (d - KNOWN_NEW_MOON) / (1000 * 60 * 60 * 24);
  const phase = ((diff % SYNODIC_MONTH) + SYNODIC_MONTH) % SYNODIC_MONTH;
  return phase / SYNODIC_MONTH;
}

export function getMoonPhaseName(value) {
  if (value < 0.03 || value >= 0.97) return 'New Moon';
  if (value < 0.22) return 'Waxing Crescent';
  if (value < 0.28) return 'First Quarter';
  if (value < 0.47) return 'Waxing Gibbous';
  if (value < 0.53) return 'Full Moon';
  if (value < 0.72) return 'Waning Gibbous';
  if (value < 0.78) return 'Last Quarter';
  return 'Waning Crescent';
}

export function getMoonEmoji(value) {
  if (value < 0.03 || value >= 0.97) return '🌑';
  if (value < 0.22) return '🌒';
  if (value < 0.28) return '🌓';
  if (value < 0.47) return '🌔';
  if (value < 0.53) return '🌕';
  if (value < 0.72) return '🌖';
  if (value < 0.78) return '🌗';
  return '🌘';
}

// Returns illumination percentage (0-100)
export function getIllumination(value) {
  return Math.round((1 - Math.cos(2 * Math.PI * value)) / 2 * 100);
}

// Approximate moonrise time based on phase
export function getMoonriseTime(date, sunriseMinutes = 370) {
  const phaseValue = getMoonPhaseValue(date);
  const phaseDays = phaseValue * SYNODIC_MONTH;
  const totalMinutes = sunriseMinutes + (phaseDays * 50.47);
  const hours = Math.floor((totalMinutes / 60) % 24);
  const minutes = Math.floor(totalMinutes % 60);
  // Pseudo-random seconds from date hash
  const dateStr = new Date(date).toISOString().slice(0, 10);
  const hash = dateStr.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const seconds = hash % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// Approximate moonset time (moonrise + ~12 hours offset)
export function getMoonsetTime(date) {
  const moonrise = getMoonriseTime(date);
  const [h, m, s] = moonrise.split(':').map(Number);
  const totalMin = h * 60 + m + 720 + 37; // roughly 12h37m after rise
  const hours = Math.floor((totalMin / 60) % 24);
  const minutes = totalMin % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function getMoonDescription(phaseName) {
  const descriptions = {
    'New Moon': 'The moon is between the Earth and Sun, making it invisible from our perspective. This marks the beginning of a new lunar cycle.',
    'Waxing Crescent': 'A sliver of the moon is illuminated on the right side. The moon is growing larger each night as it moves through its orbit.',
    'First Quarter': 'Exactly half of the moon is illuminated. The moon has completed one quarter of its orbit around Earth.',
    'Waxing Gibbous': 'More than half the moon is illuminated and still growing. It is approaching full illumination.',
    'Full Moon': 'The moon is 180 degrees away from the Sun and is as close as it can be to being fully illuminated. The Sun, Earth, and moon are aligned.',
    'Waning Gibbous': 'The moon is past full and the illuminated area is gradually shrinking from the right side.',
    'Last Quarter': 'Half of the moon is illuminated on the left side. The moon has completed three quarters of its orbit.',
    'Waning Crescent': 'Only a small sliver of the moon is visible on the left. The moon is approaching the next new moon phase.'
  };
  return descriptions[phaseName] || '';
}

// Fetch weather data from Open-Meteo (free, no API key)
export async function fetchWeatherData(lat = 40.7128, lon = -74.006) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=temperature_2m_min,temperature_2m_max&timezone=America/New_York&past_days=7&forecast_days=14&temperature_unit=fahrenheit`;
  const response = await fetch(url);
  const data = await response.json();
  return data;
}

// Build combined dataset from weather API + moon calculations
export function buildDataset(weatherData) {
  const dates = weatherData.daily.time;
  const minTemps = weatherData.daily.temperature_2m_min;
  const maxTemps = weatherData.daily.temperature_2m_max;

  return dates.map((date, i) => {
    const phaseValue = getMoonPhaseValue(date);
    const phaseName = getMoonPhaseName(phaseValue);
    return {
      date,
      tempLow: minTemps[i],
      tempHigh: maxTemps[i],
      moonrise: getMoonriseTime(date),
      moonset: getMoonsetTime(date),
      phaseValue: parseFloat(phaseValue.toFixed(4)),
      phaseName,
      emoji: getMoonEmoji(phaseValue),
      illumination: getIllumination(phaseValue),
      description: getMoonDescription(phaseName),
    };
  });
}
