const orders = [
  {
    number: 'A-1001',
    client: 'Иван Петров',
    status: 'Оплачен',
    items: [
      { title: 'Мышь', price: 1000, count: 2 },
      { title: 'Клавиатура', price: 3000, count: 1 }
    ]
  },
  {
    number: 'A-1002',
    client: 'Мария Сидорова',
    status: 'В обработке',
    items: [
      { title: 'Монитор', price: 15000, count: 1 }
    ]
  }
];

const tbody = document.getElementById('tbody');

function getCount(items) {
  let count = 0;
  for (let i = 0; i < items.length; i++) {
    count += items[i].count;
  }
  return count;
}

function getTotal(items) {
  let sum = 0;
  for (let i = 0; i < items.length; i++) {
    sum += items[i].price * items[i].count;
  }
  return sum;
}

tbody.textContent = '';

for (let i = 0; i < orders.length; i++) {
  const order = orders[i];
  const row = document.createElement('tr');

  row.innerHTML = `
    <td>${order.number}</td>
    <td>${order.client}</td>
    <td>${getCount(order.items)}</td>
    <td>${getTotal(order.items)} ₽</td>
    <td>${order.status}</td>
  `;

  tbody.appendChild(row);
}
