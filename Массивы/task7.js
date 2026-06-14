const products = [
  { title: 'Мышь', price: 1000 },
  { title: 'Монитор', price: 15000 },
  { title: 'Клавиатура', price: 3000 },
  { title: 'Коврик', price: 500 }
];

const container = document.getElementById('container');

function render(arr) {
  container.textContent = '';
  for (let i = 0; i < arr.length; i++) {
    const div = document.createElement('div');
    div.textContent = arr[i].title + ' — ' + arr[i].price + ' ₽';
    container.appendChild(div);
  }
}

document.getElementById('original').addEventListener('click', function () {
  render(products);
});

document.getElementById('asc').addEventListener('click', function () {
  // копия через slice — исходный массив не портится
  const sorted = products.slice().sort(function (a, b) {
    return a.price - b.price;
  });
  render(sorted);
});

document.getElementById('desc').addEventListener('click', function () {
  const sorted = products.slice().sort(function (a, b) {
    return b.price - a.price;
  });
  render(sorted);
});

render(products);
