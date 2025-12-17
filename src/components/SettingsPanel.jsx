function SettingsPanel({ 
  isOpen, 
  onClose, 
  theme, 
  onThemeChange, 
  colorTheme,
  onColorChange,
  precision, 
  onPrecisionChange,
  animatedBg,
  onAnimatedBgChange,
  confettiEnabled,
  onConfettiChange
}) {
  const colorOptions = [
    { id: 'default', name: 'Default' },
    { id: 'blue', name: 'Blue' },
    { id: 'green', name: 'Green' },
    { id: 'purple', name: 'Purple' },
    { id: 'pink', name: 'Pink' },
    { id: 'ocean', name: 'Ocean' },
    { id: 'orange', name: 'Orange' },
  ];

  return (
    <aside className={`settings-panel ${isOpen ? 'open' : ''}`}>
      <div className="history-header">
        <h2>Settings</h2>
        <div className="history-actions">
          <button className="icon-btn" onClick={onClose} title="Close">
            ✕
          </button>
        </div>
      </div>
      
      <div className="history-content">
        {/* Dark Mode Toggle */}
        <div className="settings-group">
          <div className="settings-row">
            <span className="settings-label">Dark Mode</span>
            <div
              className={`toggle-switch ${theme === 'dark' ? 'active' : ''}`}
              onClick={onThemeChange}
              role="switch"
              aria-checked={theme === 'dark'}
            />
          </div>
        </div>

        {/* Color Theme */}
        <div className="settings-group">
          <span className="settings-label">Accent Color</span>
          <div className="color-picker">
            {colorOptions.map((color) => (
              <div
                key={color.id}
                className={`color-option color-${color.id} ${colorTheme === color.id ? 'active' : ''}`}
                onClick={() => onColorChange(color.id)}
                title={color.name}
              />
            ))}
          </div>
        </div>

        {/* Animated Background */}
        <div className="settings-group">
          <div className="settings-row">
            <span className="settings-label">Animated Background</span>
            <div
              className={`toggle-switch ${animatedBg ? 'active' : ''}`}
              onClick={onAnimatedBgChange}
              role="switch"
              aria-checked={animatedBg}
            />
          </div>
        </div>

        {/* Confetti Effect */}
        <div className="settings-group">
          <div className="settings-row">
            <span className="settings-label">Confetti on Calculate</span>
            <div
              className={`toggle-switch ${confettiEnabled ? 'active' : ''}`}
              onClick={onConfettiChange}
              role="switch"
              aria-checked={confettiEnabled}
            />
          </div>
        </div>

        {/* Precision Slider */}
        <div className="settings-group">
          <span className="settings-label">Decimal Precision</span>
          <div className="precision-slider">
            <input
              type="range"
              min="0"
              max="15"
              value={precision}
              onChange={(e) => onPrecisionChange(parseInt(e.target.value))}
            />
            <span className="precision-value">{precision}</span>
          </div>
        </div>

        {/* Keyboard Shortcuts */}
        <div className="settings-group">
          <span className="settings-label" style={{ marginBottom: '16px', display: 'block' }}>
            Keyboard Shortcuts
          </span>
          <div style={{ 
            fontSize: '0.85rem', 
            color: 'var(--text-secondary)',
            lineHeight: '1.8'
          }}>
            <div><kbd style={kbdStyle}>0-9</kbd> Numbers</div>
            <div><kbd style={kbdStyle}>+ - * /</kbd> Operators</div>
            <div><kbd style={kbdStyle}>Enter</kbd> Calculate</div>
            <div><kbd style={kbdStyle}>Esc</kbd> Clear</div>
            <div><kbd style={kbdStyle}>Backspace</kbd> Delete</div>
            <div><kbd style={kbdStyle}>( )</kbd> Parentheses</div>
          </div>
        </div>
      </div>
    </aside>
  );
}

const kbdStyle = {
  display: 'inline-block',
  padding: '2px 8px',
  fontSize: '0.75rem',
  fontFamily: 'var(--font-display)',
  background: 'var(--bg-surface)',
  borderRadius: '4px',
  marginRight: '8px',
  minWidth: '50px',
  textAlign: 'center',
};

export default SettingsPanel;
