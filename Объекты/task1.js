const user = {
  id: 1,
  name: 'Алексей',
  age: 25,
  email: 'alex@example.com',
  role: 'student'
};

const container = document.getElementById('container');

const card = document.createElement('div');
card.innerHTML = `
  <h3>${user.name}</h3>
  <p>ID: ${user.id}</p>
  <p>Возраст: ${user.age}</p>
  <p>Email: ${user.email}</p>
  <p>Роль: ${user.role}</p>
`;

container.appendChild(card);
