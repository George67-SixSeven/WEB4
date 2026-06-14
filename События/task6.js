const products = [
  { title: 'Мышь', price: 1000, category: 'Периферия' },
  { title: 'Клавиатура', price: 3000, category: 'Периферия' },
  { title: 'Монитор', price: 15000, category: 'Техника' },
  { title: 'Видеокарта', price: 50000, category: 'Техника' }
];

const search = document.querySelector('#search');
const category = document.querySelector('#category');
const sort = document.querySelector('#sort');
const container = document.querySelector('#container');

function getResult() {
  let result = products.filter(function (p) {
    const matchName = p.title.toLowerCase().includes(search.value.toLowerCase());
    const matchCategory = category.value === 'all' || p.category === category.value;
    return matchName && matchCategory;
  });

  if (sort.value !== 'none') {
    result = result.slice().sort(function (a, b) {
      return sort.value === 'asc' ? a.price - b.price : b.price - a.price;
    });
  }

  return result;
}

function render() {
  const list = getResult();
  container.textContent = '';

  if (list.length === 0) {
    container.textContent = 'Ничего не найдено';
    return;
  }

  for (let i = 0; i < list.length; i++) {
    const div = document.createElement('div');
    div.textContent = list[i].title + ' — ' + list[i].price + ' ₽';
    container.appendChild(div);
  }
}

search.addEventListener('input', render);
category.addEventListener('change', render);
sort.addEventListener('change', render);

render();
