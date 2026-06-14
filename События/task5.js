const products = [
  { id: 1, title: 'Мышь' },
  { id: 2, title: 'Клавиатура' },
  { id: 3, title: 'Монитор' }
];

const container = document.querySelector('#container');
const message = document.querySelector('#message');

for (let i = 0; i < products.length; i++) {
  const card = document.createElement('div');
  card.dataset.title = products[i].title;
  card.innerHTML = `
    <span>${products[i].title}</span>
    <button class="cart">В корзину</button>
    <button class="delete">Удалить</button>
  `;
  container.appendChild(card);
}

// один обработчик на весь контейнер
container.addEventListener('click', function (event) {
  const card = event.target.closest('div');

  if (event.target.classList.contains('delete')) {
    card.remove();
  }

  if (event.target.classList.contains('cart')) {
    message.textContent = 'Добавлено в корзину: ' + card.dataset.title;
  }
});
