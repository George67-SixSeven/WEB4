const user = {
  id: 1,
  name: 'Алексей',
  email: 'alex@example.com',
  role: 'student'
};

// деструктуризация — достаём нужные свойства сразу
const { name, email, role } = user;

// старый способ для сравнения:
// const name = user.name;
// const email = user.email;
// const role = user.role;

const container = document.getElementById('container');

const card = document.createElement('div');
card.innerHTML = `
  <p>Имя: ${name}</p>
  <p>Email: ${email}</p>
  <p>Роль: ${role}</p>
`;

container.appendChild(card);
