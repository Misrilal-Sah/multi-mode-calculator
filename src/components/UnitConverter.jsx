import { useState, useEffect } from 'react';
import { conversionCategories, convert, formatConversion } from '../utils/converter';
import { addToHistory, getHistory } from '../utils/history';

function UnitConverter({ showToast }) {
  const [category, setCategory] = useState('length');
  const [fromValue, setFromValue] = useState('');
  const [toValue, setToValue] = useState('');
  const [fromUnit, setFromUnit] = useState('m');
  const [toUnit, setToUnit] = useState('ft');

  // Update units when category changes
  useEffect(() => {
    const cat = conversionCategories[category];
    if (cat) {
      setFromUnit(cat.defaultFrom);
      setToUnit(cat.defaultTo);
      setFromValue('');
      setToValue('');
    }
  }, [category]);

  // Convert when input changes
  useEffect(() => {
    if (fromValue === '') {
      setToValue('');
      return;
    }

    const result = convert(parseFloat(fromValue), category, fromUnit, toUnit);
    setToValue(formatConversion(result));
  }, [fromValue, category, fromUnit, toUnit]);

  // Handle input change
  const handleFromChange = (e) => {
    const value = e.target.value;
    // Allow only valid number input
    if (value === '' || /^-?\d*\.?\d*$/.test(value)) {
      setFromValue(value);
    }
  };

  // Handle reverse input
  const handleToChange = (e) => {
    const value = e.target.value;
    if (value === '' || /^-?\d*\.?\d*$/.test(value)) {
      setToValue(value);
      if (value === '') {
        setFromValue('');
        return;
      }

      const result = convert(parseFloat(value), category, toUnit, fromUnit);
      setFromValue(formatConversion(result));
    }
  };

  // Swap units
  const handleSwap = () => {
    const tempUnit = fromUnit;
    const tempValue = fromValue;
    setFromUnit(toUnit);
    setToUnit(tempUnit);
    setFromValue(toValue);
    setToValue(tempValue);
  };

  // Copy result
  const handleCopyResult = async () => {
    if (toValue) {
      try {
        await navigator.clipboard.writeText(toValue);
        showToast('Copied to clipboard');
        
        // Add to history
        const cat = conversionCategories[category];
        const fromUnitName = cat.units[fromUnit].name;
        const toUnitName = cat.units[toUnit].name;
        addToHistory(
          `${fromValue} ${fromUnitName}`,
          `${toValue} ${toUnitName}`,
          'converter'
        );
      } catch (err) {
        showToast('Failed to copy');
      }
    }
  };

  const currentCategory = conversionCategories[category];

  return (
    <div className="converter">
      {/* Category Selection */}
      <div className="converter-category">
        {Object.entries(conversionCategories).map(([key, cat]) => (
          <button
            key={key}
            className={`category-btn ${category === key ? 'active' : ''}`}
            onClick={() => setCategory(key)}
          >
            {cat.icon} {cat.name}
          </button>
        ))}
      </div>

      {/* Converter Panel */}
      <div className="converter-panel">
        {/* From Input */}
        <div className="converter-input-group">
          <label className="converter-label">From</label>
          <div className="converter-input-row">
            <input
              type="text"
              className="converter-input"
              value={fromValue}
              onChange={handleFromChange}
              placeholder="Enter value"
              inputMode="decimal"
            />
            <select
              className="unit-select"
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
            >
              {currentCategory && Object.entries(currentCategory.units).map(([key, unit]) => (
                <option key={key} value={key} disabled={key === toUnit}>
                  {unit.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Swap Button */}
        <button className="swap-btn" onClick={handleSwap} title="Swap units">
          ⇅
        </button>

        {/* To Input */}
        <div className="converter-input-group">
          <label className="converter-label">To</label>
          <div className="converter-input-row">
            <input
              type="text"
              className="converter-input"
              value={toValue}
              onChange={handleToChange}
              placeholder="Result"
              inputMode="decimal"
            />
            <select
              className="unit-select"
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
            >
              {currentCategory && Object.entries(currentCategory.units).map(([key, unit]) => (
                <option key={key} value={key} disabled={key === fromUnit}>
                  {unit.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Copy Button */}
        {toValue && (
          <button
            className="btn btn-equals"
            style={{ marginTop: '16px', width: '100%', height: '48px' }}
            onClick={handleCopyResult}
          >
            📋 Copy Result
          </button>
        )}
      </div>
    </div>
  );
}

export default UnitConverter;
