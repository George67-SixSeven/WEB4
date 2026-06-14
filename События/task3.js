const form = document.querySelector('#form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const passwordInput = document.querySelector('#password');
const result = document.querySelector('#result');

form.addEventListener('submit', function (event) {
  event.preventDefault();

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

  result.textContent = 'Регистрация прошла успешно: ' + name + ' (' + email + ')';
});
