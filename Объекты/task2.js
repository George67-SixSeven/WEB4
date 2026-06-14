const product = {
  title: 'Ноутбук',
  price: 70000,
  specs: {
    cpu: 'Intel Core i5',
    ram: '16 GB',
    storage: '512 GB SSD'
  }
};

const container = document.getElementById('container');

const card = document.createElement('div');
card.innerHTML = `
  <h3>${product.title}</h3>
  <p>Цена: ${product.price} ₽</p>
  <p>Характеристики:</p>
  <ul>
    <li>Процессор: ${product.specs.cpu}</li>
    <li>Память: ${product.specs.ram}</li>
    <li>Накопитель: ${product.specs.storage}</li>
  </ul>
`;

container.appendChild(card);
