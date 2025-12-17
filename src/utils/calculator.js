// Calculator utility functions

/**
 * Safely evaluate a mathematical expression
 * @param {string} expression - The expression to evaluate
 * @param {boolean} isRadians - Whether to use radians for trig functions
 * @param {number} precision - Number of decimal places
 * @returns {string} The result or error message
 */
export function evaluateExpression(expression, isRadians = true, precision = 10) {
  try {
    // Replace display operators with JS operators
    let expr = expression
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/%/g, '/100*');

    // Handle implicit multiplication:
    // - Number followed by opening paren: 5(3) -> 5*(3)
    // - Closing paren followed by number: (5)3 -> (5)*3
    // - Closing paren followed by opening paren: (5)(3) -> (5)*(3)
    // - Number followed by Math/function: 2π -> 2*π, 3sin -> 3*sin
    expr = expr
      .replace(/(\d)\(/g, '$1*(')       // 5( -> 5*(
      .replace(/\)(\d)/g, ')*$1')       // )5 -> )*5
      .replace(/\)\(/g, ')*(')          // )( -> )*(
      .replace(/(\d)(Math|π|e(?![xp]))/g, '$1*$2')  // 2Math or 2π -> 2*Math or 2*π
      .replace(/\)(Math|π|e(?![xp]))/g, ')*$1');   // )Math or )π -> )*Math or )*π

    // Handle scientific functions
    expr = replaceMathFunctions(expr, isRadians);

    // Validate expression for safety
    if (!isValidExpression(expr)) {
      return 'Error';
    }

    // Evaluate using Function constructor (safer than eval)
    const result = new Function(`return (${expr})`)();

    // Handle special cases
    if (result === Infinity || result === -Infinity) {
      return 'Infinity';
    }
    if (isNaN(result)) {
      return 'Error';
    }

    // Format result with precision
    return formatResult(result, precision);
  } catch (error) {
    return 'Error';
  }
}

/**
 * Replace scientific function names with JavaScript Math equivalents
 */
function replaceMathFunctions(expr, isRadians) {
  const toRad = isRadians ? '' : '*(Math.PI/180)';
  const fromRad = isRadians ? '' : '*(180/Math.PI)';

  // Constants
  expr = expr.replace(/π/g, 'Math.PI');
  expr = expr.replace(/e(?![xp])/g, 'Math.E');

  // Trigonometric functions
  expr = expr.replace(/sin\(/g, `Math.sin(${toRad ? '' : '(Math.PI/180)*'}(`);
  expr = expr.replace(/cos\(/g, `Math.cos(${toRad ? '' : '(Math.PI/180)*'}(`);
  expr = expr.replace(/tan\(/g, `Math.tan(${toRad ? '' : '(Math.PI/180)*'}(`);

  // Fix double parentheses issue
  if (!isRadians) {
    expr = expr.replace(/Math\.sin\(\(Math\.PI\/180\)\*\(/g, 'Math.sin((Math.PI/180)*(');
    expr = expr.replace(/Math\.cos\(\(Math\.PI\/180\)\*\(/g, 'Math.cos((Math.PI/180)*(');
    expr = expr.replace(/Math\.tan\(\(Math\.PI\/180\)\*\(/g, 'Math.tan((Math.PI/180)*(');
  }

  // Inverse trigonometric
  expr = expr.replace(/asin\(/g, isRadians ? 'Math.asin(' : '(180/Math.PI)*Math.asin(');
  expr = expr.replace(/acos\(/g, isRadians ? 'Math.acos(' : '(180/Math.PI)*Math.acos(');
  expr = expr.replace(/atan\(/g, isRadians ? 'Math.atan(' : '(180/Math.PI)*Math.atan(');

  // Logarithmic functions
  expr = expr.replace(/ln\(/g, 'Math.log(');
  expr = expr.replace(/log\(/g, 'Math.log10(');

  // Power and roots
  expr = expr.replace(/√\(/g, 'Math.sqrt(');
  expr = expr.replace(/\^/g, '**');

  // Factorial (handled separately due to custom implementation)
  expr = replaceFactorial(expr);

  // Absolute value
  expr = expr.replace(/abs\(/g, 'Math.abs(');

  // Floor and ceil
  expr = expr.replace(/floor\(/g, 'Math.floor(');
  expr = expr.replace(/ceil\(/g, 'Math.ceil(');

  // Exponential
  expr = expr.replace(/exp\(/g, 'Math.exp(');

  return expr;
}

/**
 * Replace factorial notation with computed values
 */
function replaceFactorial(expr) {
  const factorialRegex = /(\d+)!/g;
  return expr.replace(factorialRegex, (match, num) => {
    return factorial(parseInt(num)).toString();
  });
}

/**
 * Calculate factorial of a number
 */
export function factorial(n) {
  if (n < 0) return NaN;
  if (n === 0 || n === 1) return 1;
  if (n > 170) return Infinity; // JavaScript number limit
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

/**
 * Validate expression to prevent code injection
 */
function isValidExpression(expr) {
  // Only allow numbers, operators, Math functions, and parentheses
  const validPattern = /^[\d+\-*/.()Math\s,PIEepilogsincoataqrbcelfxp]+$/;
  return validPattern.test(expr);
}

/**
 * Format the result with proper precision
 */
export function formatResult(num, precision) {
  if (Number.isInteger(num)) {
    return num.toString();
  }

  // Handle very small or very large numbers with scientific notation
  if (Math.abs(num) < 1e-10 && num !== 0) {
    return num.toExponential(precision);
  }
  if (Math.abs(num) >= 1e15) {
    return num.toExponential(precision);
  }

  // Round to specified precision to avoid floating point errors
  const rounded = parseFloat(num.toFixed(precision));
  
  // Remove trailing zeros
  return rounded.toString();
}

/**
 * Check if the last character is an operator
 */
export function endsWithOperator(expr) {
  return /[+\-×÷^%]$/.test(expr);
}

/**
 * Check if expression has balanced parentheses
 */
export function hasBalancedParentheses(expr) {
  let count = 0;
  for (const char of expr) {
    if (char === '(') count++;
    if (char === ')') count--;
    if (count < 0) return false;
  }
  return count === 0;
}

/**
 * Count unclosed parentheses
 */
export function countUnclosedParentheses(expr) {
  let count = 0;
  for (const char of expr) {
    if (char === '(') count++;
    if (char === ')') count--;
  }
  return Math.max(0, count);
}

/**
 * Format number with thousand separators for display
 */
export function formatDisplayNumber(num) {
  if (isNaN(num) || num === '') return num;
  
  const parts = num.toString().split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return parts.join('.');
}
