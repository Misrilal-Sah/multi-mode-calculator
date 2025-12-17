import { useState } from 'react';

function BMICalculator({ showToast }) {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [unit, setUnit] = useState('metric'); // metric or imperial
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState('');

  const calculateBMI = () => {
    let heightM, weightKg;

    if (unit === 'metric') {
      heightM = parseFloat(height) / 100; // cm to m
      weightKg = parseFloat(weight);
    } else {
      // Imperial: height in inches, weight in lbs
      heightM = parseFloat(height) * 0.0254;
      weightKg = parseFloat(weight) * 0.453592;
    }

    if (heightM > 0 && weightKg > 0) {
      const bmiValue = weightKg / (heightM * heightM);
      setBmi(bmiValue.toFixed(1));

      // Determine category
      if (bmiValue < 18.5) {
        setCategory({ text: 'Underweight', color: '#3b82f6', emoji: '🔵' });
      } else if (bmiValue < 25) {
        setCategory({ text: 'Normal', color: '#10b981', emoji: '🟢' });
      } else if (bmiValue < 30) {
        setCategory({ text: 'Overweight', color: '#f59e0b', emoji: '🟡' });
      } else {
        setCategory({ text: 'Obese', color: '#ef4444', emoji: '🔴' });
      }
    }
  };

  const handleClear = () => {
    setHeight('');
    setWeight('');
    setBmi(null);
    setCategory('');
  };

  return (
    <div className="converter">
      <div className="converter-panel">
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <span style={{ fontSize: '2rem' }}>⚖️</span>
          <h3 style={{ margin: '8px 0', color: 'var(--text-primary)' }}>BMI Calculator</h3>
        </div>

        {/* Unit Toggle */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          <button
            className={`category-btn ${unit === 'metric' ? 'active' : ''}`}
            onClick={() => setUnit('metric')}
            style={{ flex: 1 }}
          >
            Metric (cm/kg)
          </button>
          <button
            className={`category-btn ${unit === 'imperial' ? 'active' : ''}`}
            onClick={() => setUnit('imperial')}
            style={{ flex: 1 }}
          >
            Imperial (in/lb)
          </button>
        </div>

        {/* Height Input */}
        <div className="converter-input-group">
          <label className="converter-label">
            Height ({unit === 'metric' ? 'cm' : 'inches'})
          </label>
          <input
            type="text"
            className="converter-input"
            value={height}
            onChange={(e) => /^\d*\.?\d*$/.test(e.target.value) && setHeight(e.target.value)}
            placeholder={unit === 'metric' ? 'e.g., 170' : 'e.g., 67'}
            inputMode="decimal"
          />
        </div>

        {/* Weight Input */}
        <div className="converter-input-group">
          <label className="converter-label">
            Weight ({unit === 'metric' ? 'kg' : 'lbs'})
          </label>
          <input
            type="text"
            className="converter-input"
            value={weight}
            onChange={(e) => /^\d*\.?\d*$/.test(e.target.value) && setWeight(e.target.value)}
            placeholder={unit === 'metric' ? 'e.g., 70' : 'e.g., 154'}
            inputMode="decimal"
          />
        </div>

        {/* Calculate Button */}
        <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
          <button
            className="btn btn-equals"
            style={{ flex: 1, height: '48px' }}
            onClick={calculateBMI}
            disabled={!height || !weight}
          >
            Calculate BMI
          </button>
          <button
            className="btn btn-function"
            style={{ width: '48px', height: '48px' }}
            onClick={handleClear}
          >
            C
          </button>
        </div>

        {/* Result */}
        {bmi && (
          <div style={{ 
            marginTop: '20px',
            padding: '20px',
            background: 'var(--bg-surface)',
            borderRadius: 'var(--radius-lg)',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', marginBottom: '8px' }}>
              Your BMI
            </div>
            <div style={{ 
              fontSize: '3rem', 
              fontWeight: 'bold',
              fontFamily: 'var(--font-display)',
              color: category.color
            }}>
              {bmi}
            </div>
            <div style={{ 
              fontSize: '1.1rem',
              marginTop: '8px',
              color: category.color
            }}>
              {category.emoji} {category.text}
            </div>
            
            {/* BMI Scale */}
            <div style={{ marginTop: '16px', fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span>Underweight</span>
                <span>Normal</span>
                <span>Overweight</span>
                <span>Obese</span>
              </div>
              <div style={{ 
                height: '8px', 
                borderRadius: '4px',
                background: 'linear-gradient(to right, #3b82f6, #10b981, #f59e0b, #ef4444)',
                position: 'relative'
              }}>
                <div style={{
                  position: 'absolute',
                  width: '4px',
                  height: '16px',
                  background: 'white',
                  borderRadius: '2px',
                  top: '-4px',
                  left: `${Math.min(Math.max((bmi - 15) / 25 * 100, 0), 100)}%`,
                  transform: 'translateX(-50%)',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.3)'
                }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
                <span>15</span>
                <span>18.5</span>
                <span>25</span>
                <span>30</span>
                <span>40</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default BMICalculator;
