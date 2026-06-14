const prices = [500, 1200, 3000, 700];
const container = document.getElementById('container');
const btn = document.getElementById('btn');

btn.addEventListener('click', function () {
  // исходный массив не меняется — map создаёт новые
  const discounted = prices.map(function (price) {
    return price * 0.9;
  });

  const lines = discounted.map(function (price) {
    return 'Цена товара: ' + price + ' ₽';
  });

  container.textContent = '';
  for (let i = 0; i < lines.length; i++) {
    const div = document.createElement('div');
    div.textContent = lines[i];
    container.appendChild(div);
  }
});
