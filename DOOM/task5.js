const products = [
  { title: 'Мышь', price: 1000 },
  { title: 'Клавиатура', price: 3000 },
  { title: 'Монитор', price: 15000 }
];

const catalog = document.querySelector('#catalog');
const info = document.querySelector('#info');
const btn = document.querySelector('#btn');
const btnBad = document.querySelector('#btnBad');

function addCards(items) {
  for (let i = 0; i < items.length; i++) {
    const card = document.createElement('div');
    card.textContent = items[i].title + ' — ' + items[i].price + ' ₽';
    catalog.appendChild(card);
  }
}

// правильно: чистим контейнер перед отрисовкой
function renderCatalog(items) {
  catalog.textContent = '';
  addCards(items);
  showCount();
}

// неправильно: просто дорисовываем — карточки накапливаются
function renderCatalogBad(items) {
  addCards(items);
  showCount();
}

function showCount() {
  info.textContent = 'Карточек на странице: ' + catalog.children.length;
}

btn.addEventListener('click', function () {
  renderCatalog(products);
});

btnBad.addEventListener('click', function () {
  renderCatalogBad(products);
});

renderCatalog(products);
