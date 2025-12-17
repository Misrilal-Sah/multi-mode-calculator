import { useState, useEffect } from 'react';

// Free API for exchange rates
const API_URL = 'https://api.exchangerate-api.com/v4/latest/';

const currencies = [
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'GBP', name: 'British Pound', symbol: '£' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'Fr' },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥' },
  { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ' },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$' },
  { code: 'NZD', name: 'New Zealand Dollar', symbol: 'NZ$' },
  { code: 'BRL', name: 'Brazilian Real', symbol: 'R$' },
  { code: 'KRW', name: 'South Korean Won', symbol: '₩' },
  { code: 'MXN', name: 'Mexican Peso', symbol: '$' },
];

function CurrencyConverter({ showToast }) {
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('INR');
  const [amount, setAmount] = useState('');
  const [result, setResult] = useState('');
  const [rates, setRates] = useState({});
  const [loading, setLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);

  // Fetch exchange rates
  useEffect(() => {
    fetchRates(fromCurrency);
  }, [fromCurrency]);

  const fetchRates = async (base) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}${base}`);
      const data = await response.json();
      setRates(data.rates);
      setLastUpdate(new Date().toLocaleTimeString());
    } catch (error) {
      showToast('Failed to fetch rates. Using offline mode.');
      // Fallback rates (approximate)
      setRates({
        USD: 1, EUR: 0.92, GBP: 0.79, INR: 83.5, JPY: 149.5,
        AUD: 1.54, CAD: 1.36, CHF: 0.88, CNY: 7.24, AED: 3.67,
        SGD: 1.34, NZD: 1.64, BRL: 4.97, KRW: 1320, MXN: 17.15
      });
    }
    setLoading(false);
  };

  // Convert when inputs change
  useEffect(() => {
    if (amount && rates[toCurrency]) {
      const converted = parseFloat(amount) * rates[toCurrency];
      setResult(converted.toFixed(2));
    } else {
      setResult('');
    }
  }, [amount, toCurrency, rates]);

  const handleAmountChange = (e) => {
    const value = e.target.value;
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      setAmount(value);
    }
  };

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setAmount(result);
  };

  const getSymbol = (code) => currencies.find(c => c.code === code)?.symbol || code;

  return (
    <div className="converter">
      <div className="converter-panel">
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <span style={{ fontSize: '2rem' }}>💱</span>
          <h3 style={{ margin: '8px 0', color: 'var(--text-primary)' }}>Currency Converter</h3>
          {lastUpdate && (
            <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
              Rates updated: {lastUpdate}
            </span>
          )}
        </div>

        {/* From Currency */}
        <div className="converter-input-group">
          <label className="converter-label">From</label>
          <div className="converter-input-row">
            <input
              type="text"
              className="converter-input"
              value={amount}
              onChange={handleAmountChange}
              placeholder="Enter amount"
              inputMode="decimal"
            />
            <select
              className="unit-select"
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
            >
              {currencies.map((c) => (
                <option key={c.code} value={c.code} disabled={c.code === toCurrency}>
                  {c.symbol} {c.code}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Swap Button */}
        <button 
          className="swap-btn" 
          onClick={handleSwap} 
          title="Swap currencies"
          disabled={loading}
        >
          ⇅
        </button>

        {/* To Currency */}
        <div className="converter-input-group">
          <label className="converter-label">To</label>
          <div className="converter-input-row">
            <input
              type="text"
              className="converter-input"
              value={result}
              readOnly
              placeholder="Result"
            />
            <select
              className="unit-select"
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
            >
              {currencies.map((c) => (
                <option key={c.code} value={c.code} disabled={c.code === fromCurrency}>
                  {c.symbol} {c.code}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Exchange Rate Info */}
        {amount && result && (
          <div style={{ 
            textAlign: 'center', 
            marginTop: '16px',
            padding: '12px',
            background: 'var(--bg-surface)',
            borderRadius: 'var(--radius-md)',
            color: 'var(--text-secondary)',
            fontSize: '0.9rem'
          }}>
            {getSymbol(fromCurrency)} 1 = {getSymbol(toCurrency)} {rates[toCurrency]?.toFixed(4)}
          </div>
        )}
      </div>
    </div>
  );
}

export default CurrencyConverter;
