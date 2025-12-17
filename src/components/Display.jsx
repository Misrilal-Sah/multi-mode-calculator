function Display({ expression, display, hasMemory, isRadians, showAngle }) {
  const isError = display === 'Error' || display === 'Infinity';

  return (
    <div className="display">
      {hasMemory && <span className="memory-indicator">M</span>}
      {showAngle && (
        <span className="angle-indicator">{isRadians ? 'RAD' : 'DEG'}</span>
      )}
      <div className="expression">{expression || '\u00A0'}</div>
      <div className={`result ${isError ? 'error' : ''}`}>{display}</div>
    </div>
  );
}

export default Display;
