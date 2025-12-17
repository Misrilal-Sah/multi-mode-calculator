// History management utilities

const HISTORY_KEY = 'calculator_history';
const MAX_HISTORY_ITEMS = 50;

/**
 * Get calculation history from localStorage
 */
export function getHistory() {
  try {
    const stored = localStorage.getItem(HISTORY_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error reading history:', error);
    return [];
  }
}

/**
 * Add an item to calculation history
 * @param {string} expression - The expression that was evaluated
 * @param {string} result - The result of the evaluation
 * @param {string} mode - The calculator mode (basic, scientific, converter)
 */
export function addToHistory(expression, result, mode = 'basic') {
  if (!expression || !result || result === 'Error') return;

  try {
    const history = getHistory();
    
    // Create new history item
    const newItem = {
      id: Date.now(),
      expression,
      result,
      mode,
      timestamp: new Date().toISOString(),
    };

    // Add to beginning of array
    history.unshift(newItem);

    // Limit history size
    if (history.length > MAX_HISTORY_ITEMS) {
      history.pop();
    }

    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    return newItem;
  } catch (error) {
    console.error('Error saving to history:', error);
    return null;
  }
}

/**
 * Clear all history
 */
export function clearHistory() {
  try {
    localStorage.removeItem(HISTORY_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing history:', error);
    return false;
  }
}

/**
 * Delete a specific history item
 * @param {number} id - The ID of the item to delete
 */
export function deleteHistoryItem(id) {
  try {
    const history = getHistory();
    const filtered = history.filter(item => item.id !== id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(filtered));
    return true;
  } catch (error) {
    console.error('Error deleting history item:', error);
    return false;
  }
}

/**
 * Format timestamp for display
 */
export function formatTimestamp(isoString) {
  const date = new Date(isoString);
  const now = new Date();
  const diff = now - date;

  // Less than a minute
  if (diff < 60000) {
    return 'Just now';
  }

  // Less than an hour
  if (diff < 3600000) {
    const mins = Math.floor(diff / 60000);
    return `${mins}m ago`;
  }

  // Less than a day
  if (diff < 86400000) {
    const hours = Math.floor(diff / 3600000);
    return `${hours}h ago`;
  }

  // Same year
  if (date.getFullYear() === now.getFullYear()) {
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  }

  // Different year
  return date.toLocaleDateString(undefined, { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
}
