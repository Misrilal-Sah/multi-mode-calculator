import { formatTimestamp } from '../utils/history';

function HistoryPanel({ isOpen, history, onClose, onItemClick, onClear }) {
  return (
    <aside className={`history-panel ${isOpen ? 'open' : ''}`}>
      <div className="history-header">
        <h2>History</h2>
        <div className="history-actions">
          {history.length > 0 && (
            <button className="icon-btn" onClick={onClear} title="Clear all">
              🗑️
            </button>
          )}
          <button className="icon-btn" onClick={onClose} title="Close">
            ✕
          </button>
        </div>
      </div>
      
      <div className="history-content">
        {history.length === 0 ? (
          <div className="history-empty">
            <p>📊</p>
            <p>No calculations yet</p>
            <p style={{ fontSize: '0.85rem', marginTop: '8px' }}>
              Your calculation history will appear here
            </p>
          </div>
        ) : (
          history.map((item) => (
            <div
              key={item.id}
              className="history-item"
              onClick={() => onItemClick(item)}
            >
              <div className="history-expression">{item.expression}</div>
              <div className="history-result">= {item.result}</div>
              <div style={{ 
                fontSize: '0.7rem', 
                color: 'var(--text-tertiary)',
                marginTop: '6px'
              }}>
                {formatTimestamp(item.timestamp)} • {item.mode}
              </div>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}

export default HistoryPanel;
