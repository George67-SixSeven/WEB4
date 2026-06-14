const products = [
  { title: 'Мышь', price: 1000, category: 'Периферия' },
  { title: 'Клавиатура', price: 3000, category: 'Периферия' },
  { title: 'Монитор', price: 15000, category: 'Техника' }
];

// все функции принимают данные аргументами и возвращают новый результат,
// не меняя глобальные переменные

function filterByCategory(products, category) {
  return products.filter(function (p) {
    return p.category === category;
  });
}

function searchProducts(products, query) {
  return products.filter(function (p) {
    return p.title.toLowerCase().includes(query.toLowerCase());
  });
}

function sortByPrice(products, direction) {
  return products.slice().sort(function (a, b) {
    return direction === 'asc' ? a.price - b.price : b.price - a.price;
  });
}

function formatProducts(products) {
  return products.map(function (p) {
    return p.title + ' — ' + p.price + ' ₽';
  });
}

// примеры вызова с разными данными
console.log('Периферия:', filterByCategory(products, 'Периферия'));
console.log('Поиск "мон":', searchProducts(products, 'мон'));
console.log('По возрастанию:', sortByPrice(products, 'asc'));
console.log('Форматированные:', formatProducts(products));

// исходный массив не изменился
console.log('Исходный массив цел:', products);

const container = document.getElementById('container');
const formatted = formatProducts(sortByPrice(products, 'asc'));
for (let i = 0; i < formatted.length; i++) {
  const div = document.createElement('div');
  div.textContent = formatted[i];
  container.appendChild(div);
}
