const products = ['Ноутбук', 'Мышь', 'Клавиатура', 'Монитор'];
const container = document.getElementById('container');
const btn = document.getElementById('btn');

function render(items) {
  container.textContent = '';
  for (let i = 0; i < items.length; i++) {
    const card = document.createElement('div');
    card.textContent = items[i];
    container.appendChild(card);
  }
}

btn.addEventListener('click', function () {
  render(products);
});
