const users = [
  { id: 1, name: 'Анна', email: 'anna@mail.com', role: 'admin', active: true },
  { id: 2, name: 'Иван', email: 'ivan@mail.com', role: 'user', active: false },
  { id: 3, name: 'Олег', email: 'oleg@mail.com', role: 'user', active: true }
];

const container = document.getElementById('container');

for (let i = 0; i < users.length; i++) {
  const u = users[i];
  const card = document.createElement('div');

  if (u.active) {
    card.classList.add('active');
  }

  const status = u.active ? 'Активен' : 'Неактивен';

  card.innerHTML = `
    <h3>${u.name}</h3>
    <p>Email: ${u.email}</p>
    <p>Роль: ${u.role}</p>
    <p>Статус: ${status}</p>
  `;

  container.appendChild(card);
}
