const products = ['Ноутбук', 'Мышь', 'Клавиатура', 'Монитор'];
const container = document.getElementById('container');

function createCard(name) {
  const card = document.createElement('div');
  card.textContent = name;
  return card;
}

for (let i = 0; i < products.length; i++) {
  container.appendChild(createCard(products[i]));
}
