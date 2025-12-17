import { useState, useEffect } from 'react';

function BillSplitter({ showToast }) {
  const [billAmount, setBillAmount] = useState('');
  const [tipPercent, setTipPercent] = useState(15);
  const [numPeople, setNumPeople] = useState(2);
  const [customTip, setCustomTip] = useState('');
  const [result, setResult] = useState(null);

  const tipPresets = [10, 15, 18, 20, 25];

  useEffect(() => {
    calculateSplit();
  }, [billAmount, tipPercent, numPeople]);

  const calculateSplit = () => {
    const bill = parseFloat(billAmount);
    if (bill > 0 && numPeople > 0) {
      const tipAmount = bill * (tipPercent / 100);
      const total = bill + tipAmount;
      const perPerson = total / numPeople;
      const tipPerPerson = tipAmount / numPeople;

      setResult({
        tipAmount: tipAmount.toFixed(2),
        total: total.toFixed(2),
        perPerson: perPerson.toFixed(2),
        tipPerPerson: tipPerPerson.toFixed(2),
      });
    } else {
      setResult(null);
    }
  };

  const handleCustomTip = (value) => {
    if (value === '' || /^\d*$/.test(value)) {
      setCustomTip(value);
      if (value) {
        setTipPercent(parseInt(value));
      }
    }
  };

  const handleClear = () => {
    setBillAmount('');
    setTipPercent(15);
    setNumPeople(2);
    setCustomTip('');
    setResult(null);
  };

  return (
    <div className="converter">
      <div className="converter-panel">
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <span style={{ fontSize: '2rem' }}>🧾</span>
          <h3 style={{ margin: '8px 0', color: 'var(--text-primary)' }}>Bill Splitter</h3>
        </div>

        {/* Bill Amount */}
        <div className="converter-input-group">
          <label className="converter-label">Bill Amount</label>
          <div style={{ position: 'relative' }}>
            <span style={{ 
              position: 'absolute', 
              left: '16px', 
              top: '50%', 
              transform: 'translateY(-50%)',
              color: 'var(--text-tertiary)',
              fontSize: '1.2rem'
            }}>$</span>
            <input
              type="text"
              className="converter-input"
              value={billAmount}
              onChange={(e) => /^\d*\.?\d*$/.test(e.target.value) && setBillAmount(e.target.value)}
              placeholder="0.00"
              inputMode="decimal"
              style={{ paddingLeft: '40px' }}
            />
          </div>
        </div>

        {/* Tip Percentage */}
        <div className="converter-input-group">
          <label className="converter-label">Tip Percentage: {tipPercent}%</label>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {tipPresets.map((tip) => (
              <button
                key={tip}
                className={`category-btn ${tipPercent === tip && !customTip ? 'active' : ''}`}
                onClick={() => { setTipPercent(tip); setCustomTip(''); }}
                style={{ flex: '1 1 auto', minWidth: '55px' }}
              >
                {tip}%
              </button>
            ))}
            <input
              type="text"
              className="converter-input"
              value={customTip}
              onChange={(e) => handleCustomTip(e.target.value)}
              placeholder="Custom"
              inputMode="numeric"
              style={{ 
                flex: '1 1 auto', 
                minWidth: '70px', 
                textAlign: 'center',
                padding: '10px'
              }}
            />
          </div>
        </div>

        {/* Number of People */}
        <div className="converter-input-group">
          <label className="converter-label">Number of People</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button
              className="btn btn-function"
              style={{ width: '48px', height: '48px', fontSize: '1.5rem' }}
              onClick={() => numPeople > 1 && setNumPeople(numPeople - 1)}
              disabled={numPeople <= 1}
            >
              −
            </button>
            <div style={{ 
              flex: 1, 
              textAlign: 'center',
              fontSize: '2rem',
              fontFamily: 'var(--font-display)',
              color: 'var(--text-primary)'
            }}>
              👤 {numPeople}
            </div>
            <button
              className="btn btn-function"
              style={{ width: '48px', height: '48px', fontSize: '1.5rem' }}
              onClick={() => setNumPeople(numPeople + 1)}
            >
              +
            </button>
          </div>
        </div>

        {/* Results */}
        {result && (
          <div style={{ 
            marginTop: '20px',
            padding: '20px',
            background: 'var(--bg-surface)',
            borderRadius: 'var(--radius-lg)',
          }}>
            {/* Per Person (highlighted) */}
            <div style={{ 
              textAlign: 'center',
              marginBottom: '20px',
              padding: '16px',
              background: 'var(--color-equals)',
              borderRadius: 'var(--radius-md)'
            }}>
              <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.8)' }}>
                Per Person
              </div>
              <div style={{ 
                fontSize: '2.5rem', 
                fontWeight: 'bold',
                fontFamily: 'var(--font-display)',
                color: 'white'
              }}>
                ${result.perPerson}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>
                (includes ${result.tipPerPerson} tip)
              </div>
            </div>

            {/* Breakdown */}
            <div style={{ 
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '16px'
            }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                  Tip Amount
                </div>
                <div style={{ 
                  fontSize: '1.5rem', 
                  fontFamily: 'var(--font-display)',
                  color: 'var(--color-primary)'
                }}>
                  ${result.tipAmount}
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                  Total Bill
                </div>
                <div style={{ 
                  fontSize: '1.5rem', 
                  fontFamily: 'var(--font-display)',
                  color: 'var(--color-primary)'
                }}>
                  ${result.total}
                </div>
              </div>
            </div>
          </div>
        )}

        <button
          className="btn btn-function"
          style={{ width: '100%', height: '44px', marginTop: '12px' }}
          onClick={handleClear}
        >
          Clear
        </button>
      </div>
    </div>
  );
}

export default BillSplitter;
