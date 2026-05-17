// ── State Variables ──
let currentInput = '';
let previousInput = '';
let operator = '';
let resultShown = false;

// ── Get Display Elements ──
const result = document.getElementById('result');
const expression = document.querySelector('.expression');

// ── Get All Buttons ──
const buttons = document.querySelectorAll('.btn');

// ── Listen to Every Button Click ──
buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent.trim();
    handleClick(value);
  });
});

// ── Main Logic ──
function handleClick(value) {

  // NUMBER or DOT pressed
  if (!isNaN(value) || value === '.') {
    if (resultShown) {
      currentInput = '';
      resultShown = false;
    }
    if (value === '.' && currentInput.includes('.')) return;
    currentInput += value;
    result.textContent = currentInput;
  }

  // OPERATOR pressed (+, -, x, /)
  else if (value === '+' || value === '-' || value === 'x' || value === '/') {
    if (currentInput === '') return;
    previousInput = currentInput;
    operator = value;
    expression.textContent = previousInput + ' ' + operator;
    currentInput = '';
    resultShown = false;
  }

  // MODULO pressed (%)
  else if (value === '%') {
    if (currentInput === '') return;
    currentInput = String(parseFloat(currentInput) / 100);
    result.textContent = currentInput;
  }

  // EQUALS pressed
  else if (value === '=') {
    if (currentInput === '' || previousInput === '' || operator === '') return;
    const num1 = parseFloat(previousInput);
    const num2 = parseFloat(currentInput);
    let answer = 0;

    if (operator === '+') answer = num1 + num2;
    else if (operator === '-') answer = num1 - num2;
    else if (operator === 'x') answer = num1 * num2;
    else if (operator === '/') {
      if (num2 === 0) {
        result.textContent = 'Error';
        expression.textContent = '';
        currentInput = '';
        previousInput = '';
        operator = '';
        return;
      }
      answer = num1 / num2;
    }

    expression.textContent = previousInput + ' ' + operator + ' ' + currentInput + ' =';
    answer = Math.round(answer * 1000000) / 1000000;
    result.textContent = answer;
    currentInput = String(answer);
    previousInput = '';
    operator = '';
    resultShown = true;
  }

  // AC pressed — clear everything
  else if (value === 'AC') {
    currentInput = '';
    previousInput = '';
    operator = '';
    resultShown = false;
    result.textContent = '0';
    expression.textContent = '';
  }

  // DEL pressed — delete last character
  else if (value === 'DEL') {
    currentInput = currentInput.slice(0, -1);
    result.textContent = currentInput || '0';
  }

}