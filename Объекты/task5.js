const product = {
  title: 'Ноутбук',
  price: 70000,
  category: 'Техника',
  description: 'Лёгкий ноутбук для работы и учёбы'
};

const container = document.getElementById('container');

function createCard(p) {
  return `
    <div>
      <h3>${p.title}</h3>
      <p>Цена: ${p.price} ₽</p>
      <p>Категория: ${p.category}</p>
      <p>${p.description}</p>
      <button>Купить</button>
    </div>
  `;
}

container.innerHTML = createCard(product);
