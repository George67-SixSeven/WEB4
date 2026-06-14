const users = [
  { id: 1, name: 'Анна', email: 'anna@mail.com', role: 'admin', active: true },
  { id: 2, name: 'Иван', email: 'ivan@mail.com', role: 'user', active: false },
  { id: 3, name: 'Олег', email: 'oleg@mail.com', role: 'admin', active: true },
  { id: 4, name: 'Мария', email: 'maria@mail.com', role: 'user', active: false }
];

const container = document.getElementById('container');

const activeUsers = users.filter(function (u) { return u.active; });
const admins = users.filter(function (u) { return u.role === 'admin'; });
const emails = users.map(function (u) { return u.email; });
const inactiveCount = users.filter(function (u) { return !u.active; }).length;

function renderBlock(title, lines) {
  const h = document.createElement('h3');
  h.textContent = title;
  container.appendChild(h);

  for (let i = 0; i < lines.length; i++) {
    const div = document.createElement('div');
    div.textContent = lines[i];
    container.appendChild(div);
  }
}

renderBlock('Активные пользователи', activeUsers.map(function (u) { return u.name; }));
renderBlock('Администраторы', admins.map(function (u) { return u.name; }));
renderBlock('Email-адреса', emails);

const countLine = document.createElement('p');
countLine.textContent = 'Неактивных пользователей: ' + inactiveCount;
container.appendChild(countLine);
