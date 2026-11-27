function add(x, y) { return x + y; }
function subtract(x, y) { return x - y; }
function multiply(x, y) { return x * y; }
function divide(x, y) { return x / y; }

function calculate(aText, bText, op) {
  if (aText.trim() === '' || bText.trim() === '') {
    return { ok: false, text: 'Please enter both numbers.' };
  }
  const x = Number(aText), y = Number(bText);
  if (!Number.isFinite(x) || !Number.isFinite(y)) {
    return { ok: false, text: 'Please enter valid numbers only.' };
  }
  let value;
  switch (op) {
    case '+': value = add(x, y); break;
    case '-': value = subtract(x, y); break;
    case '*': value = multiply(x, y); break;
    case '/':
      if (y === 0) return { ok: false, text: 'Cannot divide by zero.' };
      value = divide(x, y);
      break;
    default: return { ok: false, text: 'Unknown operation.' };
  }
  value = Math.round(value * 1e10) / 1e10;
  return { ok: true, text: x + ' ' + op + ' ' + y + ' = ' + value };
}

document.getElementById('operations').onclick = function (e) {
  const op = e.target.dataset.op;
  if (!op) return;
  const r = calculate(document.getElementById('a').value, document.getElementById('b').value, op);
  const out = document.getElementById('result');
  out.textContent = r.text;
  out.style.color = r.ok ? '' : '#b3261e';
};
