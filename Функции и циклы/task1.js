const aInput = document.getElementById('a');
const bInput = document.getElementById('b');
const opSelect = document.getElementById('op');
const btn = document.getElementById('btn');
const result = document.getElementById('result');

function add(a, b) {
  return a + b;
}

function sub(a, b) {
  return a - b;
}

function mul(a, b) {
  return a * b;
}

function div(a, b) {
  if (b === 0) {
    return 'Ошибка: деление на ноль';
  }
  return a / b;
}

function calc(a, b, op) {
  if (op === '+') {
    return add(a, b);
  } else if (op === '-') {
    return sub(a, b);
  } else if (op === '*') {
    return mul(a, b);
  } else {
    return div(a, b);
  }
}

btn.addEventListener('click', function () {
  const a = Number(aInput.value);
  const b = Number(bInput.value);

  if (aInput.value === '' || bInput.value === '' || isNaN(a) || isNaN(b)) {
    result.textContent = 'Введите корректные числа';
    return;
  }

  result.textContent = 'Результат: ' + calc(a, b, opSelect.value);
});
