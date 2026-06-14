const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const btn = document.getElementById('btn');
const result = document.getElementById('result');

btn.addEventListener('click', function () {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (name === '') {
    result.textContent = 'Введите имя';
    return;
  }

  if (email === '') {
    result.textContent = 'Введите email';
    return;
  }

  const pattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;
  if (!pattern.test(email)) {
    result.textContent = 'Введите корректный email';
    return;
  }

  if (password === '') {
    result.textContent = 'Введите пароль';
    return;
  }

  result.textContent = 'Проверка пройдена успешно';
});