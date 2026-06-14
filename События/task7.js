const products = [
  { id: 1, title: 'Мышь', price: 1000 },
  { id: 2, title: 'Клавиатура', price: 3000 },
  { id: 3, title: 'Монитор', price: 15000 }
];

const catalogBox = document.querySelector('#catalog');
const cartBox = document.querySelector('#cart');
const totalBox = document.querySelector('#total');

let cart = [];

// каталог строится из массива
for (let i = 0; i < products.length; i++) {
  const p = products[i];
  const div = document.createElement('div');
  div.innerHTML = `${p.title} — ${p.price} ₽ <button class="add" data-id="${p.id}">В корзину</button>`;
  catalogBox.appendChild(div);
}

function addToCart(id) {
  const existing = cart.find(function (item) { return item.id === id; });

  if (existing) {
    existing.count++;
  } else {
    const product = products.find(function (p) { return p.id === id; });
    cart.push({ id: product.id, title: product.title, price: product.price, count: 1 });
  }

  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(function (item) { return item.id !== id; });
  renderCart();
}

function getTotal() {
  let sum = 0;
  for (let i = 0; i < cart.length; i++) {
    sum += cart[i].price * cart[i].count;
  }
  return sum;
}

function renderCart() {
  cartBox.textContent = '';

  if (cart.length === 0) {
    cartBox.textContent = 'Корзина пуста';
    totalBox.textContent = '';
    return;
  }

  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    const div = document.createElement('div');
    div.innerHTML = `${item.title} × ${item.count} = ${item.price * item.count} ₽ <button class="remove" data-id="${item.id}">Удалить</button>`;
    cartBox.appendChild(div);
  }

  totalBox.textContent = 'Итого: ' + getTotal() + ' ₽';
}

// делегирование: добавление в корзину
catalogBox.addEventListener('click', function (event) {
  if (event.target.classList.contains('add')) {
    addToCart(Number(event.target.dataset.id));
  }
});

// делегирование: удаление из корзины
cartBox.addEventListener('click', function (event) {
  if (event.target.classList.contains('remove')) {
    removeFromCart(Number(event.target.dataset.id));
  }
});

renderCart();
