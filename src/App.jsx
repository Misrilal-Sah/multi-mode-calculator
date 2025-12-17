import { useState, useEffect, useCallback, useRef } from 'react';
import Display from './components/Display';
import BasicKeypad from './components/BasicKeypad';
import ScientificKeypad from './components/ScientificKeypad';
import UnitConverter from './components/UnitConverter';
import CurrencyConverter from './components/CurrencyConverter';
import BMICalculator from './components/BMICalculator';
import DateCalculator from './components/DateCalculator';
import BillSplitter from './components/BillSplitter';
import HistoryPanel from './components/HistoryPanel';
import SettingsPanel from './components/SettingsPanel';
import Toast from './components/Toast';
import Confetti from './components/Confetti';
import { evaluateExpression, countUnclosedParentheses } from './utils/calculator';
import { addToHistory, getHistory } from './utils/history';

// Main calculator modes (always visible)
const MAIN_MODES = [
  { id: 'basic', name: 'Basic', icon: '🔢' },
  { id: 'scientific', name: 'Scientific', icon: '🔬' },
];

// Tool modes (in dropdown)
const TOOL_MODES = [
  { id: 'converter', name: 'Unit Converter', icon: '📏' },
  { id: 'currency', name: 'Currency', icon: '💱' },
  { id: 'bmi', name: 'BMI Calculator', icon: '⚖️' },
  { id: 'date', name: 'Date Calculator', icon: '📅' },
  { id: 'bill', name: 'Bill Splitter', icon: '🧾' },
];

function App() {
  // Calculator State
  const [display, setDisplay] = useState('0');
  const [expression, setExpression] = useState('');
  const [memory, setMemory] = useState(0);
  const [hasMemory, setHasMemory] = useState(false);
  const [isNewCalculation, setIsNewCalculation] = useState(true);
  const [lastResult, setLastResult] = useState(null);

  // Mode and Settings State
  const [mode, setMode] = useState('basic');
  const [isRadians, setIsRadians] = useState(true);
  const [precision, setPrecision] = useState(10);
  const [theme, setTheme] = useState('dark');
  const [colorTheme, setColorTheme] = useState('default');
  const [animatedBg, setAnimatedBg] = useState(true);
  const [confettiEnabled, setConfettiEnabled] = useState(true);
  const [toolsOpen, setToolsOpen] = useState(false);
  const toolsRef = useRef(null);

  // Panel State
  const [historyOpen, setHistoryOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [history, setHistoryData] = useState([]);

  // Toast & Confetti State
  const [toast, setToast] = useState({ show: false, message: '' });
  const [confettiTrigger, setConfettiTrigger] = useState(0);

  // Load history and preferences on mount
  useEffect(() => {
    setHistoryData(getHistory());
    const savedTheme = localStorage.getItem('calculator_theme') || 'dark';
    const savedColor = localStorage.getItem('calculator_color') || 'default';
    const savedPrecision = parseInt(localStorage.getItem('calculator_precision')) || 10;
    const savedRadians = localStorage.getItem('calculator_radians') !== 'false';
    const savedAnimatedBg = localStorage.getItem('calculator_animatedbg') !== 'false';
    const savedConfetti = localStorage.getItem('calculator_confetti') !== 'false';
    setTheme(savedTheme);
    setColorTheme(savedColor);
    setPrecision(savedPrecision);
    setIsRadians(savedRadians);
    setAnimatedBg(savedAnimatedBg);
    setConfettiEnabled(savedConfetti);
  }, []);

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('calculator_theme', theme);
  }, [theme]);

  // Apply color theme
  useEffect(() => {
    document.documentElement.setAttribute('data-color', colorTheme === 'default' ? '' : colorTheme);
    localStorage.setItem('calculator_color', colorTheme);
  }, [colorTheme]);

  // Apply animated background
  useEffect(() => {
    if (animatedBg) {
      document.body.classList.add('animated-bg');
    } else {
      document.body.classList.remove('animated-bg');
    }
    localStorage.setItem('calculator_animatedbg', animatedBg.toString());
  }, [animatedBg]);

  // Save preferences
  useEffect(() => {
    localStorage.setItem('calculator_precision', precision.toString());
  }, [precision]);

  useEffect(() => {
    localStorage.setItem('calculator_radians', isRadians.toString());
  }, [isRadians]);

  useEffect(() => {
    localStorage.setItem('calculator_confetti', confettiEnabled.toString());
  }, [confettiEnabled]);

  // Close tools dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (toolsRef.current && !toolsRef.current.contains(e.target)) {
        setToolsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Show toast notification
  const showToast = useCallback((message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: '' }), 2000);
  }, []);

  // Trigger confetti
  const triggerConfetti = useCallback(() => {
    if (confettiEnabled) {
      setConfettiTrigger(prev => prev + 1);
    }
  }, [confettiEnabled]);

  // Handle number input
  const handleNumber = useCallback((num) => {
    if (isNewCalculation) {
      setDisplay(num);
      setExpression('');
      setIsNewCalculation(false);
    } else if (display === '0' && num !== '.') {
      setDisplay(num);
    } else if (num === '.' && display.includes('.')) {
      return;
    } else {
      setDisplay(display + num);
    }
  }, [display, isNewCalculation]);

  // Handle operator input
  const handleOperator = useCallback((op) => {
    if (isNewCalculation && lastResult !== null) {
      setExpression(lastResult + ' ' + op + ' ');
      setDisplay('0');
      setIsNewCalculation(false);
    } else {
      setExpression(expression + display + ' ' + op + ' ');
      setDisplay('0');
    }
  }, [display, expression, isNewCalculation, lastResult]);

  // Handle equals
  const handleEquals = useCallback(() => {
    const fullExpression = expression + display;
    if (!fullExpression) return;
    let finalExpr = fullExpression;
    const unclosed = countUnclosedParentheses(fullExpression);
    if (unclosed > 0) {
      finalExpr += ')'.repeat(unclosed);
    }
    const result = evaluateExpression(finalExpr, isRadians, precision);
    if (result !== 'Error') {
      addToHistory(fullExpression, result, mode === 'scientific' ? 'scientific' : 'basic');
      setHistoryData(getHistory());
      setLastResult(result);
      triggerConfetti();
    }
    setDisplay(result);
    setExpression(fullExpression + ' =');
    setIsNewCalculation(true);
  }, [display, expression, isRadians, precision, mode, triggerConfetti]);

  // Handle clear
  const handleClear = useCallback(() => {
    setDisplay('0');
    setExpression('');
    setIsNewCalculation(true);
    setLastResult(null);
  }, []);

  const handleClearEntry = useCallback(() => setDisplay('0'), []);

  const handleBackspace = useCallback(() => {
    if (isNewCalculation) {
      handleClear();
      return;
    }
    setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
  }, [display, isNewCalculation, handleClear]);

  const handlePercentage = useCallback(() => {
    const num = parseFloat(display);
    if (!isNaN(num)) setDisplay((num / 100).toString());
  }, [display]);

  const handleToggleSign = useCallback(() => {
    const num = parseFloat(display);
    if (!isNaN(num)) setDisplay((-num).toString());
  }, [display]);

  // Memory functions
  const handleMemoryClear = useCallback(() => {
    setMemory(0);
    setHasMemory(false);
    showToast('Memory cleared');
  }, [showToast]);

  const handleMemoryRecall = useCallback(() => {
    if (hasMemory) {
      setDisplay(memory.toString());
      setIsNewCalculation(false);
    }
  }, [memory, hasMemory]);

  const handleMemoryAdd = useCallback(() => {
    const num = parseFloat(display);
    if (!isNaN(num)) {
      setMemory(memory + num);
      setHasMemory(true);
      showToast('Added to memory');
    }
  }, [display, memory, showToast]);

  const handleMemorySubtract = useCallback(() => {
    const num = parseFloat(display);
    if (!isNaN(num)) {
      setMemory(memory - num);
      setHasMemory(true);
      showToast('Subtracted from memory');
    }
  }, [display, memory, showToast]);

  // Handle parentheses
  const handleParenthesis = useCallback((paren) => {
    if (paren === '(') {
      if (isNewCalculation) {
        setExpression('(');
        setDisplay('0');
        setIsNewCalculation(false);
      } else if (display === '0') {
        setExpression(expression + '(');
      } else {
        setExpression(expression + display + ' × (');
        setDisplay('0');
      }
    } else {
      if (countUnclosedParentheses(expression + display) > 0) {
        setExpression(expression + display + ')');
        setDisplay('0');
      }
    }
  }, [display, expression, isNewCalculation]);

  // Handle scientific functions
  const handleScientificFunction = useCallback((func) => {
    switch (func) {
      case 'sin': case 'cos': case 'tan': case 'asin': case 'acos': case 'atan':
      case 'log': case 'ln': case 'sqrt': case 'abs':
        if (isNewCalculation) {
          setExpression(func + '(');
          setDisplay('0');
          setIsNewCalculation(false);
        } else if (display === '0') {
          setExpression(expression + func + '(');
        } else {
          setExpression(expression + display + ' × ' + func + '(');
          setDisplay('0');
        }
        break;
      case 'x²': setDisplay((parseFloat(display) ** 2).toString()); break;
      case 'x³': setDisplay((parseFloat(display) ** 3).toString()); break;
      case '√': setDisplay(Math.sqrt(parseFloat(display)).toString()); break;
      case '³√': setDisplay(Math.cbrt(parseFloat(display)).toString()); break;
      case 'x!':
        const num = parseInt(display);
        if (num >= 0 && num <= 170) {
          let fact = 1;
          for (let i = 2; i <= num; i++) fact *= i;
          setDisplay(fact.toString());
        } else {
          setDisplay('Error');
        }
        break;
      case '1/x':
        if (parseFloat(display) !== 0) {
          setDisplay((1 / parseFloat(display)).toString());
        } else {
          setDisplay('Error');
        }
        break;
      case 'π':
        setDisplay(Math.PI.toString());
        setIsNewCalculation(false);
        break;
      case 'e':
        setDisplay(Math.E.toString());
        setIsNewCalculation(false);
        break;
      case '^': handleOperator('^'); break;
      case '10^x': setDisplay((10 ** parseFloat(display)).toString()); break;
      case 'exp': setDisplay(Math.exp(parseFloat(display)).toString()); break;
      default: break;
    }
  }, [display, expression, isNewCalculation, handleOperator]);

  // Handle history
  const handleHistoryClick = useCallback((item) => {
    setDisplay(item.result);
    setExpression(item.expression + ' =');
    setIsNewCalculation(true);
    setLastResult(item.result);
    setHistoryOpen(false);
  }, []);

  const handleClearHistory = useCallback(() => {
    import('./utils/history').then(module => {
      module.clearHistory();
      setHistoryData([]);
      showToast('History cleared');
    });
  }, [showToast]);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(display);
      showToast('Copied to clipboard');
    } catch (err) {
      showToast('Failed to copy');
    }
  }, [display, showToast]);

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '/' || e.key === '*' || e.key === 'Enter') e.preventDefault();
      if (/^[0-9.]$/.test(e.key)) handleNumber(e.key);
      switch (e.key) {
        case '+': handleOperator('+'); break;
        case '-': handleOperator('−'); break;
        case '*': handleOperator('×'); break;
        case '/': handleOperator('÷'); break;
        case 'Enter': case '=': handleEquals(); break;
        case 'Escape': handleClear(); break;
        case 'Backspace': handleBackspace(); break;
        case '%': handlePercentage(); break;
        case '(': case ')': handleParenthesis(e.key); break;
        case '^': handleOperator('^'); break;
        default: break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNumber, handleOperator, handleEquals, handleClear, handleBackspace, handlePercentage, handleParenthesis]);

  const isCalculatorMode = mode === 'basic' || mode === 'scientific';
  const isToolMode = TOOL_MODES.some(t => t.id === mode);
  const currentTool = TOOL_MODES.find(t => t.id === mode);

  return (
    <div className="app">
      <Confetti trigger={confettiTrigger} />

      {/* Header */}
      <header className="header">
        <div className="logo">
          <div className="logo-icon">🧮</div>
          <span className="logo-text">Calculator</span>
        </div>
        <div className="header-actions">
          <button className="icon-btn" onClick={handleCopy} title="Copy result">📋</button>
          <button className={`icon-btn ${historyOpen ? 'active' : ''}`} onClick={() => setHistoryOpen(!historyOpen)} title="History">📜</button>
          <button className={`icon-btn ${settingsOpen ? 'active' : ''}`} onClick={() => setSettingsOpen(!settingsOpen)} title="Settings">⚙️</button>
        </div>
      </header>

      {/* Improved Mode Tabs */}
      <div className="mode-tabs">
        {MAIN_MODES.map((m) => (
          <button
            key={m.id}
            className={`mode-tab ${mode === m.id ? 'active' : ''}`}
            onClick={() => setMode(m.id)}
          >
            <span>{m.icon} {m.name}</span>
          </button>
        ))}
        
        {/* Tools Dropdown */}
        <div className="tools-dropdown" ref={toolsRef}>
          <button
            className={`mode-tab ${isToolMode ? 'active' : ''}`}
            onClick={() => setToolsOpen(!toolsOpen)}
          >
            <span>
              {isToolMode ? `${currentTool.icon} ${currentTool.name}` : '🧰 Tools'}
              <span style={{ marginLeft: '4px', fontSize: '0.7em' }}>{toolsOpen ? '▲' : '▼'}</span>
            </span>
          </button>
          
          {toolsOpen && (
            <div className="tools-menu">
              {TOOL_MODES.map((tool) => (
                <button
                  key={tool.id}
                  className={`tools-menu-item ${mode === tool.id ? 'active' : ''}`}
                  onClick={() => { setMode(tool.id); setToolsOpen(false); }}
                >
                  <span className="tools-menu-icon">{tool.icon}</span>
                  <span>{tool.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Display - Only for calculator modes */}
      {isCalculatorMode && (
        <Display
          expression={expression}
          display={display}
          hasMemory={hasMemory}
          isRadians={isRadians}
          showAngle={mode === 'scientific'}
        />
      )}

      {/* Calculator Modes */}
      {mode === 'basic' && (
        <BasicKeypad
          onNumber={handleNumber} onOperator={handleOperator} onEquals={handleEquals}
          onClear={handleClear} onClearEntry={handleClearEntry} onBackspace={handleBackspace}
          onPercentage={handlePercentage} onToggleSign={handleToggleSign}
          onMemoryClear={handleMemoryClear} onMemoryRecall={handleMemoryRecall}
          onMemoryAdd={handleMemoryAdd} onMemorySubtract={handleMemorySubtract}
          onParenthesis={handleParenthesis}
        />
      )}

      {mode === 'scientific' && (
        <ScientificKeypad
          onNumber={handleNumber} onOperator={handleOperator} onEquals={handleEquals}
          onClear={handleClear} onClearEntry={handleClearEntry} onBackspace={handleBackspace}
          onPercentage={handlePercentage} onToggleSign={handleToggleSign}
          onMemoryClear={handleMemoryClear} onMemoryRecall={handleMemoryRecall}
          onMemoryAdd={handleMemoryAdd} onMemorySubtract={handleMemorySubtract}
          onParenthesis={handleParenthesis} onScientific={handleScientificFunction}
          isRadians={isRadians} onToggleRadians={() => setIsRadians(!isRadians)}
        />
      )}

      {mode === 'converter' && <UnitConverter showToast={showToast} />}
      {mode === 'currency' && <CurrencyConverter showToast={showToast} />}
      {mode === 'bmi' && <BMICalculator showToast={showToast} />}
      {mode === 'date' && <DateCalculator showToast={showToast} />}
      {mode === 'bill' && <BillSplitter showToast={showToast} />}

      {/* Panels */}
      <div className={`history-overlay ${historyOpen ? 'open' : ''}`} onClick={() => setHistoryOpen(false)} />
      <HistoryPanel isOpen={historyOpen} history={history} onClose={() => setHistoryOpen(false)} onItemClick={handleHistoryClick} onClear={handleClearHistory} />

      <div className={`history-overlay ${settingsOpen ? 'open' : ''}`} onClick={() => setSettingsOpen(false)} />
      <SettingsPanel
        isOpen={settingsOpen} onClose={() => setSettingsOpen(false)}
        theme={theme} onThemeChange={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        colorTheme={colorTheme} onColorChange={setColorTheme}
        precision={precision} onPrecisionChange={setPrecision}
        animatedBg={animatedBg} onAnimatedBgChange={() => setAnimatedBg(!animatedBg)}
        confettiEnabled={confettiEnabled} onConfettiChange={() => setConfettiEnabled(!confettiEnabled)}
      />

      <Toast show={toast.show} message={toast.message} />
    </div>
  );
}

export default App;
