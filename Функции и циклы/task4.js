const input = document.getElementById('num');
const btn = document.getElementById('btn');
const list = document.getElementById('list');
const sumBox = document.getElementById('sum');
const avgBox = document.getElementById('avg');

const numbers = [];

function getSum(arr) {
  let s = 0;
  for (let i = 0; i < arr.length; i++) {
    s += arr[i];
  }
  return s;
}

function getAvg(arr) {
  if (arr.length === 0) {
    return 0;
  }
  return getSum(arr) / arr.length;
}

function render() {
  list.textContent = '';
  for (let i = 0; i < numbers.length; i++) {
    const line = document.createElement('div');
    line.textContent = numbers[i];
    list.appendChild(line);
  }

  sumBox.textContent = 'Сумма: ' + getSum(numbers);
  avgBox.textContent = 'Среднее: ' + getAvg(numbers);
}

btn.addEventListener('click', function () {
  const n = Number(input.value);

  if (input.value.trim() === '' || isNaN(n)) {
    return;
  }

  numbers.push(n);
  input.value = '';
  render();
});
