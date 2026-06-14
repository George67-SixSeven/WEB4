const order = {
  number: 'A-1001',
  date: '2026-05-31',
  client: {
    name: 'Иван Петров',
    email: 'ivan@example.com'
  },
  items: [
    { title: 'Мышь', price: 1000, count: 2 },
    { title: 'Клавиатура', price: 3000, count: 1 }
  ]
};

const container = document.getElementById('container');

function getTotal(items) {
  let sum = 0;
  for (let i = 0; i < items.length; i++) {
    sum += items[i].price * items[i].count;
  }
  return sum;
}

function buildRows(items) {
  let rows = '';
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    rows += `
      <tr>
        <td>${item.title}</td>
        <td>${item.price} ₽</td>
        <td>${item.count}</td>
        <td>${item.price * item.count} ₽</td>
      </tr>
    `;
  }
  return rows;
}

container.innerHTML = `
  <h3>Заказ ${order.number}</h3>
  <p>Дата: ${order.date}</p>
  <p>Клиент: ${order.client.name} (${order.client.email})</p>
  <table border="1">
    <thead>
      <tr>
        <th>Товар</th>
        <th>Цена</th>
        <th>Кол-во</th>
        <th>Сумма</th>
      </tr>
    </thead>
    <tbody>
      ${buildRows(order.items)}
    </tbody>
  </table>
  <p>Итого: ${getTotal(order.items)} ₽</p>
`;
