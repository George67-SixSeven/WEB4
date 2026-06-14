const categories = ['Периферия', 'Техника', 'Аксессуары'];

const products = [
  { title: 'Мышь', price: 1000, category: 'Периферия' },
  { title: 'Клавиатура', price: 3000, category: 'Периферия' },
  { title: 'Монитор', price: 15000, category: 'Техника' }
];

const container = document.getElementById('container');

for (let i = 0; i < categories.length; i++) {
  const category = categories[i];

  const title = document.createElement('h3');
  title.textContent = category;
  container.appendChild(title);

  const inCategory = products.filter(function (p) {
    return p.category === category;
  });

  if (inCategory.length === 0) {
    const empty = document.createElement('p');
    empty.textContent = 'Нет товаров';
    container.appendChild(empty);
    continue;
  }

  for (let j = 0; j < inCategory.length; j++) {
    const div = document.createElement('div');
    div.textContent = inCategory[j].title + ' — ' + inCategory[j].price + ' ₽';
    container.appendChild(div);
  }
}
