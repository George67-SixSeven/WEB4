const users = [
  { id: 1, name: 'Анна' },
  { id: 2, name: 'Иван' },
  { id: 3, name: 'Олег' }
];

const input = document.getElementById('id');
const btn = document.getElementById('btn');
const result = document.getElementById('result');

btn.addEventListener('click', function () {
  const id = Number(input.value);

  if (input.value.trim() === '' || isNaN(id)) {
    result.textContent = 'Введите корректный id';
    return;
  }

  const user = users.find(function (u) {
    return u.id === id;
  });

  if (user) {
    result.textContent = 'Имя: ' + user.name;
  } else {
    result.textContent = 'Пользователь не найден';
  }
});
