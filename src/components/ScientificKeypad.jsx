function ScientificKeypad({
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
  onScientific,
  isRadians,
  onToggleRadians,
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

      {/* Scientific Keypad */}
      <div className="keypad keypad-scientific">
        {/* Row 1 - Scientific Functions */}
        <button
          className="btn btn-scientific"
          onClick={onToggleRadians}
        >
          {isRadians ? 'RAD' : 'DEG'}
        </button>
        <button className="btn btn-scientific" onClick={() => onScientific('sin')}>sin</button>
        <button className="btn btn-scientific" onClick={() => onScientific('cos')}>cos</button>
        <button className="btn btn-scientific" onClick={() => onScientific('tan')}>tan</button>
        <button className="btn btn-scientific" onClick={() => onScientific('π')}>π</button>

        {/* Row 2 */}
        <button className="btn btn-scientific" onClick={() => onScientific('x!')}>x!</button>
        <button className="btn btn-scientific" onClick={() => onScientific('asin')}>sin⁻¹</button>
        <button className="btn btn-scientific" onClick={() => onScientific('acos')}>cos⁻¹</button>
        <button className="btn btn-scientific" onClick={() => onScientific('atan')}>tan⁻¹</button>
        <button className="btn btn-scientific" onClick={() => onScientific('e')}>e</button>

        {/* Row 3 */}
        <button className="btn btn-scientific" onClick={() => onScientific('^')}>xʸ</button>
        <button className="btn btn-scientific" onClick={() => onScientific('x²')}>x²</button>
        <button className="btn btn-scientific" onClick={() => onScientific('x³')}>x³</button>
        <button className="btn btn-scientific" onClick={() => onScientific('√')}>√</button>
        <button className="btn btn-scientific" onClick={() => onScientific('³√')}>³√</button>

        {/* Row 4 */}
        <button className="btn btn-scientific" onClick={() => onScientific('10^x')}>10ˣ</button>
        <button className="btn btn-scientific" onClick={() => onScientific('log')}>log</button>
        <button className="btn btn-scientific" onClick={() => onScientific('ln')}>ln</button>
        <button className="btn btn-scientific" onClick={() => onScientific('exp')}>eˣ</button>
        <button className="btn btn-scientific" onClick={() => onScientific('1/x')}>1/x</button>

        {/* Row 5 - Parentheses and functions */}
        <button className="btn btn-function" onClick={() => onParenthesis('(')}>(</button>
        <button className="btn btn-function" onClick={() => onParenthesis(')')}>)</button>
        <button className="btn btn-function" onClick={onPercentage}>%</button>
        <button className="btn btn-function" onClick={onToggleSign}>±</button>
        <button className="btn btn-clear" onClick={onClear}>AC</button>

        {/* Row 6 - Numbers */}
        <button className="btn btn-number" onClick={() => onNumber('7')}>7</button>
        <button className="btn btn-number" onClick={() => onNumber('8')}>8</button>
        <button className="btn btn-number" onClick={() => onNumber('9')}>9</button>
        <button className="btn btn-operator" onClick={() => onOperator('÷')}>÷</button>
        <button className="btn btn-operator" onClick={() => onOperator('^')}>^</button>

        {/* Row 7 */}
        <button className="btn btn-number" onClick={() => onNumber('4')}>4</button>
        <button className="btn btn-number" onClick={() => onNumber('5')}>5</button>
        <button className="btn btn-number" onClick={() => onNumber('6')}>6</button>
        <button className="btn btn-operator" onClick={() => onOperator('×')}>×</button>
        <button className="btn btn-function" onClick={onClearEntry}>CE</button>

        {/* Row 8 */}
        <button className="btn btn-number" onClick={() => onNumber('1')}>1</button>
        <button className="btn btn-number" onClick={() => onNumber('2')}>2</button>
        <button className="btn btn-number" onClick={() => onNumber('3')}>3</button>
        <button className="btn btn-operator" onClick={() => onOperator('−')}>−</button>
        <button className="btn btn-equals" onClick={onEquals}>=</button>

        {/* Row 9 */}
        <button className="btn btn-number btn-wide" onClick={() => onNumber('0')}>0</button>
        <button className="btn btn-number" onClick={() => onNumber('.')}>.</button>
        <button className="btn btn-operator btn-wide" onClick={() => onOperator('+')}>+</button>
      </div>
    </>
  );
}

export default ScientificKeypad;
