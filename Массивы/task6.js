const cart = [
  { title: 'Мышь', price: 1000, count: 2 },
  { title: 'Клавиатура', price: 3000, count: 1 },
  { title: 'Монитор', price: 15000, count: 1 }
];

const itemsBox = document.getElementById('items');
const totalsBox = document.getElementById('totals');

function getTotalSum(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i].price * arr[i].count;
  }
  return sum;
}

function getTotalCount(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    count += arr[i].count;
  }
  return count;
}

function getMostExpensive(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i].price > max.price) {
      max = arr[i];
    }
  }
  return max;
}

function renderItems(arr) {
  itemsBox.textContent = '';
  for (let i = 0; i < arr.length; i++) {
    const div = document.createElement('div');
    div.textContent = arr[i].title + ' — ' + arr[i].price + ' ₽ * ' + arr[i].count;
    itemsBox.appendChild(div);
  }
}

renderItems(cart);

const sumLine = document.createElement('div');
sumLine.textContent = 'Общая сумма: ' + getTotalSum(cart) + ' ₽';

const countLine = document.createElement('div');
countLine.textContent = 'Всего товаров: ' + getTotalCount(cart);

const expensiveLine = document.createElement('div');
expensiveLine.textContent = 'Самый дорогой: ' + getMostExpensive(cart).title;

totalsBox.appendChild(sumLine);
totalsBox.appendChild(countLine);
totalsBox.appendChild(expensiveLine);
