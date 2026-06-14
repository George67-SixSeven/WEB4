const rawProducts = [
  { name: 'mouse', price: 1000, available: true },
  { name: 'keyboard', price: 3000, available: false }
];

const container = document.getElementById('container');

const uiProducts = rawProducts.map(function (p) {
  return {
    title: p.name.charAt(0).toUpperCase() + p.name.slice(1),
    priceText: p.price + ' ₽',
    availableText: p.available ? 'В наличии' : 'Нет в наличии',
    availableClass: p.available ? 'in-stock' : 'out-stock'
  };
});

for (let i = 0; i < uiProducts.length; i++) {
  const p = uiProducts[i];
  const card = document.createElement('div');
  card.innerHTML = `
    <h3>${p.title}</h3>
    <p>${p.priceText}</p>
    <p class="${p.availableClass}">${p.availableText}</p>
  `;
  container.appendChild(card);
}
