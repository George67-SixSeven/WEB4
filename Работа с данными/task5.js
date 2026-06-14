const products = [
  { title: 'Мышь', price: 1000, category: 'Периферия' },
  { title: 'Клавиатура', price: 3000, category: 'Периферия' },
  { title: 'Монитор', price: 15000, category: 'Техника' },
  { title: 'Видеокарта', price: 50000, category: 'Техника' }
];

const searchInput = document.getElementById('search');
const categorySelect = document.getElementById('category');
const sortSelect = document.getElementById('sort');
const container = document.getElementById('container');

function filterProducts(list, query, category) {
  return list.filter(function (p) {
    const matchName = p.title.toLowerCase().includes(query.toLowerCase());
    const matchCategory = category === 'all' || p.category === category;
    return matchName && matchCategory;
  });
}

function sortProducts(list, direction) {
  if (direction === 'none') {
    return list;
  }
  // копия, чтобы не портить переданный массив
  return list.slice().sort(function (a, b) {
    return direction === 'asc' ? a.price - b.price : b.price - a.price;
  });
}

function render(list) {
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

function update() {
  let result = filterProducts(products, searchInput.value, categorySelect.value);
  result = sortProducts(result, sortSelect.value);
  render(result);
}

searchInput.addEventListener('input', update);
categorySelect.addEventListener('change', update);
sortSelect.addEventListener('change', update);

update();
