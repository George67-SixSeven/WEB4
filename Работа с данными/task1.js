const products = [
  { title: 'Мышь', price: 1000, category: 'Периферия' },
  { title: 'Монитор', price: 15000, category: 'Техника' }
];

const container = document.getElementById('container');

// map создаёт новый массив, исходный products не меняется
const uiProducts = products.map(function (p) {
  return {
    priceText: p.price + ' ₽',
    categoryText: 'Категория: ' + p.category,
    label: p.title + ' — ' + p.price + ' ₽'
  };
});

for (let i = 0; i < uiProducts.length; i++) {
  const item = uiProducts[i];
  const div = document.createElement('div');
  div.innerHTML = `
    <p>${item.label}</p>
    <p>${item.priceText}</p>
    <p>${item.categoryText}</p>
  `;
  container.appendChild(div);
}
