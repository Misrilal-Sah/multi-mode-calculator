function BasicKeypad({
  onNumber,
  onOperator,
  onEquals,
  onClear,
  onClearEntry,
  onBackspace,
  onPercentage,
  onToggleSign,
  onMemoryClear,
  onMemoryRecall,
  onMemoryAdd,
  onMemorySubtract,
  onParenthesis,
}) {
  return (
    <>
      {/* Memory Row */}
      <div className="memory-row">
        <button className="btn btn-memory" onClick={onMemoryClear}>MC</button>
        <button className="btn btn-memory" onClick={onMemoryRecall}>MR</button>
        <button className="btn btn-memory" onClick={onMemoryAdd}>M+</button>
        <button className="btn btn-memory" onClick={onMemorySubtract}>M−</button>
        <button className="btn btn-memory" onClick={onBackspace}>⌫</button>
      </div>

      {/* Main Keypad */}
      <div className="keypad keypad-basic">
        {/* Row 1 */}
        <button className="btn btn-function" onClick={() => onParenthesis('(')}>(</button>
        <button className="btn btn-function" onClick={() => onParenthesis(')')}>)</button>
        <button className="btn btn-function" onClick={onPercentage}>%</button>
        <button className="btn btn-clear" onClick={onClear}>AC</button>

        {/* Row 2 */}
        <button className="btn btn-number" onClick={() => onNumber('7')}>7</button>
        <button className="btn btn-number" onClick={() => onNumber('8')}>8</button>
        <button className="btn btn-number" onClick={() => onNumber('9')}>9</button>
        <button className="btn btn-operator" onClick={() => onOperator('÷')}>÷</button>

        {/* Row 3 */}
        <button className="btn btn-number" onClick={() => onNumber('4')}>4</button>
        <button className="btn btn-number" onClick={() => onNumber('5')}>5</button>
        <button className="btn btn-number" onClick={() => onNumber('6')}>6</button>
        <button className="btn btn-operator" onClick={() => onOperator('×')}>×</button>

        {/* Row 4 */}
        <button className="btn btn-number" onClick={() => onNumber('1')}>1</button>
        <button className="btn btn-number" onClick={() => onNumber('2')}>2</button>
        <button className="btn btn-number" onClick={() => onNumber('3')}>3</button>
        <button className="btn btn-operator" onClick={() => onOperator('−')}>−</button>

        {/* Row 5 */}
        <button className="btn btn-function" onClick={onToggleSign}>±</button>
        <button className="btn btn-number" onClick={() => onNumber('0')}>0</button>
        <button className="btn btn-number" onClick={() => onNumber('.')}>.</button>
        <button className="btn btn-operator" onClick={() => onOperator('+')}>+</button>

        {/* Equals Button */}
        <button className="btn btn-equals btn-wide" onClick={onEquals}>=</button>
        <button className="btn btn-function btn-wide" onClick={onClearEntry}>CE</button>
      </div>
    </>
  );
}

export default BasicKeypad;
