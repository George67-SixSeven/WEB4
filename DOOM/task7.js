const users = [
  { name: 'Анна', email: 'anna@mail.com', role: 'admin' },
  { name: 'Иван', email: 'ivan@mail.com', role: 'user' },
  { name: 'Олег', email: 'oleg@mail.com', role: 'user' }
];

const tbody = document.querySelector('#tbody');

function renderTable(list) {
  // очистка tbody перед отрисовкой
  tbody.textContent = '';

  for (let i = 0; i < list.length; i++) {
    const user = list[i];
    const row = document.createElement('tr');

    const nameCell = document.createElement('td');
    nameCell.textContent = user.name;

    const emailCell = document.createElement('td');
    emailCell.textContent = user.email;

    const roleCell = document.createElement('td');
    roleCell.textContent = user.role;

    row.appendChild(nameCell);
    row.appendChild(emailCell);
    row.appendChild(roleCell);

    tbody.appendChild(row);
  }
}

renderTable(users);
