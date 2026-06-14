const input = document.getElementById('num');
const btn = document.getElementById('btn');
const result = document.getElementById('result');

function buildRow(n, i) {
  return n + ' × ' + i + ' = ' + (n * i);
}

btn.addEventListener('click', function () {
  result.textContent = '';

  const n = Number(input.value);

  if (input.value === '' || isNaN(n)) {
    result.textContent = 'Введите число';
    return;
  }

  for (let i = 1; i <= 10; i++) {
    const line = document.createElement('div');
    line.textContent = buildRow(n, i);
    result.appendChild(line);
  }
});
