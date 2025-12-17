// Unit Converter utilities

export const conversionCategories = {
  length: {
    name: 'Length',
    icon: '📏',
    units: {
      mm: { name: 'Millimeter', toBase: 0.001 },
      cm: { name: 'Centimeter', toBase: 0.01 },
      m: { name: 'Meter', toBase: 1 },
      km: { name: 'Kilometer', toBase: 1000 },
      inch: { name: 'Inch', toBase: 0.0254 },
      ft: { name: 'Foot', toBase: 0.3048 },
      yd: { name: 'Yard', toBase: 0.9144 },
      mi: { name: 'Mile', toBase: 1609.344 },
    },
    defaultFrom: 'm',
    defaultTo: 'ft'
  },
  weight: {
    name: 'Weight',
    icon: '⚖️',
    units: {
      mg: { name: 'Milligram', toBase: 0.000001 },
      g: { name: 'Gram', toBase: 0.001 },
      kg: { name: 'Kilogram', toBase: 1 },
      oz: { name: 'Ounce', toBase: 0.0283495 },
      lb: { name: 'Pound', toBase: 0.453592 },
      ton: { name: 'Metric Ton', toBase: 1000 },
    },
    defaultFrom: 'kg',
    defaultTo: 'lb'
  },
  temperature: {
    name: 'Temperature',
    icon: '🌡️',
    units: {
      c: { name: 'Celsius', toBase: null },
      f: { name: 'Fahrenheit', toBase: null },
      k: { name: 'Kelvin', toBase: null },
    },
    defaultFrom: 'c',
    defaultTo: 'f',
    customConvert: true
  },
  area: {
    name: 'Area',
    icon: '📐',
    units: {
      mm2: { name: 'mm²', toBase: 0.000001 },
      cm2: { name: 'cm²', toBase: 0.0001 },
      m2: { name: 'm²', toBase: 1 },
      km2: { name: 'km²', toBase: 1000000 },
      in2: { name: 'in²', toBase: 0.00064516 },
      ft2: { name: 'ft²', toBase: 0.092903 },
      acre: { name: 'Acre', toBase: 4046.86 },
      ha: { name: 'Hectare', toBase: 10000 },
    },
    defaultFrom: 'm2',
    defaultTo: 'ft2'
  },
  volume: {
    name: 'Volume',
    icon: '🧪',
    units: {
      ml: { name: 'Milliliter', toBase: 0.001 },
      l: { name: 'Liter', toBase: 1 },
      m3: { name: 'm³', toBase: 1000 },
      gal: { name: 'Gallon (US)', toBase: 3.78541 },
      qt: { name: 'Quart', toBase: 0.946353 },
      pt: { name: 'Pint', toBase: 0.473176 },
      cup: { name: 'Cup', toBase: 0.236588 },
      floz: { name: 'Fluid oz', toBase: 0.0295735 },
    },
    defaultFrom: 'l',
    defaultTo: 'gal'
  },
  speed: {
    name: 'Speed',
    icon: '🚀',
    units: {
      ms: { name: 'm/s', toBase: 1 },
      kmh: { name: 'km/h', toBase: 0.277778 },
      mph: { name: 'mph', toBase: 0.44704 },
      kn: { name: 'Knots', toBase: 0.514444 },
      fts: { name: 'ft/s', toBase: 0.3048 },
    },
    defaultFrom: 'kmh',
    defaultTo: 'mph'
  },
  time: {
    name: 'Time',
    icon: '⏱️',
    units: {
      ms: { name: 'Millisecond', toBase: 0.001 },
      s: { name: 'Second', toBase: 1 },
      min: { name: 'Minute', toBase: 60 },
      hr: { name: 'Hour', toBase: 3600 },
      day: { name: 'Day', toBase: 86400 },
      wk: { name: 'Week', toBase: 604800 },
      mo: { name: 'Month', toBase: 2629746 },
      yr: { name: 'Year', toBase: 31556952 },
    },
    defaultFrom: 'hr',
    defaultTo: 'min'
  },
};

/**
 * Convert temperature between Celsius, Fahrenheit, and Kelvin
 */
function convertTemperature(value, from, to) {
  let celsius;

  // Convert to Celsius first
  switch (from) {
    case 'c':
      celsius = value;
      break;
    case 'f':
      celsius = (value - 32) * 5 / 9;
      break;
    case 'k':
      celsius = value - 273.15;
      break;
    default:
      return value;
  }

  // Convert from Celsius to target
  switch (to) {
    case 'c':
      return celsius;
    case 'f':
      return celsius * 9 / 5 + 32;
    case 'k':
      return celsius + 273.15;
    default:
      return celsius;
  }
}

/**
 * Convert a value from one unit to another
 * @param {number} value - The value to convert
 * @param {string} category - The category (length, weight, etc.)
 * @param {string} fromUnit - The source unit
 * @param {string} toUnit - The target unit
 * @returns {number} The converted value
 */
export function convert(value, category, fromUnit, toUnit) {
  if (isNaN(value) || value === '') {
    return '';
  }

  const cat = conversionCategories[category];
  if (!cat) return value;

  // Handle temperature separately
  if (category === 'temperature') {
    return convertTemperature(parseFloat(value), fromUnit, toUnit);
  }

  // Standard conversion through base unit
  const fromFactor = cat.units[fromUnit]?.toBase;
  const toFactor = cat.units[toUnit]?.toBase;

  if (!fromFactor || !toFactor) return value;

  // Convert to base unit, then to target unit
  const baseValue = parseFloat(value) * fromFactor;
  return baseValue / toFactor;
}

/**
 * Format converted value with appropriate precision
 */
export function formatConversion(value, precision = 6) {
  if (isNaN(value) || value === '') return '';

  const num = parseFloat(value);

  if (Number.isInteger(num)) {
    return num.toString();
  }

  // Use scientific notation for very large or small numbers
  if (Math.abs(num) >= 1e10 || (Math.abs(num) < 1e-6 && num !== 0)) {
    return num.toExponential(precision);
  }

  // Round to precision and remove trailing zeros
  return parseFloat(num.toPrecision(precision)).toString();
}
