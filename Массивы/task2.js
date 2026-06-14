const products = ['Ноутбук', 'Мышь', 'Клавиатура', 'Монитор'];
const input = document.getElementById('search');
const btn = document.getElementById('btn');
const container = document.getElementById('container');

function render(items) {
  container.textContent = '';

  if (items.length === 0) {
    container.textContent = 'Ничего не найдено';
    return;
  }

  for (let i = 0; i < items.length; i++) {
    const card = document.createElement('div');
    card.textContent = items[i];
    container.appendChild(card);
  }
}

btn.addEventListener('click', function () {
  const query = input.value.trim().toLowerCase();

  const found = products.filter(function (item) {
    return item.toLowerCase().includes(query);
  });

  render(found);
});
