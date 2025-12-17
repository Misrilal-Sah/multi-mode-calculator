import { useState } from 'react';

function DateCalculator({ showToast }) {
  const [mode, setMode] = useState('difference'); // difference or addsubtract
  const [date1, setDate1] = useState('');
  const [date2, setDate2] = useState('');
  const [days, setDays] = useState('');
  const [operation, setOperation] = useState('add');
  const [result, setResult] = useState(null);

  const calculateDifference = () => {
    if (!date1 || !date2) return;

    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const diffTime = Math.abs(d2 - d1);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    const years = Math.floor(diffDays / 365);
    const months = Math.floor((diffDays % 365) / 30);
    const remainingDays = diffDays % 30;

    setResult({
      type: 'difference',
      totalDays: diffDays,
      years,
      months,
      days: remainingDays,
      weeks: Math.floor(diffDays / 7),
      hours: diffDays * 24,
    });
  };

  const calculateAddSubtract = () => {
    if (!date1 || !days) return;

    const d = new Date(date1);
    const daysNum = parseInt(days);
    
    if (operation === 'add') {
      d.setDate(d.getDate() + daysNum);
    } else {
      d.setDate(d.getDate() - daysNum);
    }

    setResult({
      type: 'addsubtract',
      date: d,
      operation,
      days: daysNum,
    });
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleClear = () => {
    setDate1('');
    setDate2('');
    setDays('');
    setResult(null);
  };

  return (
    <div className="converter">
      <div className="converter-panel">
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          <span style={{ fontSize: '2rem' }}>📅</span>
          <h3 style={{ margin: '8px 0', color: 'var(--text-primary)' }}>Date Calculator</h3>
        </div>

        {/* Mode Toggle */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          <button
            className={`category-btn ${mode === 'difference' ? 'active' : ''}`}
            onClick={() => { setMode('difference'); setResult(null); }}
            style={{ flex: 1 }}
          >
            Date Difference
          </button>
          <button
            className={`category-btn ${mode === 'addsubtract' ? 'active' : ''}`}
            onClick={() => { setMode('addsubtract'); setResult(null); }}
            style={{ flex: 1 }}
          >
            Add/Subtract Days
          </button>
        </div>

        {mode === 'difference' ? (
          <>
            {/* Start Date */}
            <div className="converter-input-group">
              <label className="converter-label">Start Date</label>
              <input
                type="date"
                className="converter-input"
                value={date1}
                onChange={(e) => setDate1(e.target.value)}
                style={{ colorScheme: 'dark' }}
              />
            </div>

            {/* End Date */}
            <div className="converter-input-group">
              <label className="converter-label">End Date</label>
              <input
                type="date"
                className="converter-input"
                value={date2}
                onChange={(e) => setDate2(e.target.value)}
                style={{ colorScheme: 'dark' }}
              />
            </div>

            <button
              className="btn btn-equals"
              style={{ width: '100%', height: '48px', marginTop: '16px' }}
              onClick={calculateDifference}
              disabled={!date1 || !date2}
            >
              Calculate Difference
            </button>
          </>
        ) : (
          <>
            {/* Start Date */}
            <div className="converter-input-group">
              <label className="converter-label">Start Date</label>
              <input
                type="date"
                className="converter-input"
                value={date1}
                onChange={(e) => setDate1(e.target.value)}
                style={{ colorScheme: 'dark' }}
              />
            </div>

            {/* Operation */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              <button
                className={`category-btn ${operation === 'add' ? 'active' : ''}`}
                onClick={() => setOperation('add')}
                style={{ flex: 1 }}
              >
                ➕ Add
              </button>
              <button
                className={`category-btn ${operation === 'subtract' ? 'active' : ''}`}
                onClick={() => setOperation('subtract')}
                style={{ flex: 1 }}
              >
                ➖ Subtract
              </button>
            </div>

            {/* Days Input */}
            <div className="converter-input-group">
              <label className="converter-label">Number of Days</label>
              <input
                type="text"
                className="converter-input"
                value={days}
                onChange={(e) => /^\d*$/.test(e.target.value) && setDays(e.target.value)}
                placeholder="Enter days"
                inputMode="numeric"
              />
            </div>

            <button
              className="btn btn-equals"
              style={{ width: '100%', height: '48px', marginTop: '16px' }}
              onClick={calculateAddSubtract}
              disabled={!date1 || !days}
            >
              Calculate Date
            </button>
          </>
        )}

        {/* Results */}
        {result && (
          <div style={{ 
            marginTop: '20px',
            padding: '20px',
            background: 'var(--bg-surface)',
            borderRadius: 'var(--radius-lg)',
            textAlign: 'center'
          }}>
            {result.type === 'difference' ? (
              <>
                <div style={{ 
                  fontSize: '2.5rem', 
                  fontWeight: 'bold',
                  fontFamily: 'var(--font-display)',
                  color: 'var(--color-primary)'
                }}>
                  {result.totalDays} days
                </div>
                <div style={{ 
                  fontSize: '1rem',
                  color: 'var(--text-secondary)',
                  marginTop: '8px'
                }}>
                  {result.years > 0 && `${result.years} year${result.years > 1 ? 's' : ''}, `}
                  {result.months > 0 && `${result.months} month${result.months > 1 ? 's' : ''}, `}
                  {result.days} day{result.days !== 1 ? 's' : ''}
                </div>
                <div style={{ 
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: '10px',
                  marginTop: '16px',
                  fontSize: '0.85rem',
                  color: 'var(--text-tertiary)'
                }}>
                  <div>📆 {result.weeks} weeks</div>
                  <div>⏰ {result.hours.toLocaleString()} hours</div>
                </div>
              </>
            ) : (
              <>
                <div style={{ 
                  fontSize: '0.8rem',
                  color: 'var(--text-tertiary)',
                  marginBottom: '8px'
                }}>
                  {result.operation === 'add' ? 'Adding' : 'Subtracting'} {result.days} days
                </div>
                <div style={{ 
                  fontSize: '1.5rem', 
                  fontWeight: 'bold',
                  color: 'var(--color-primary)'
                }}>
                  {formatDate(result.date)}
                </div>
              </>
            )}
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

export default DateCalculator;
