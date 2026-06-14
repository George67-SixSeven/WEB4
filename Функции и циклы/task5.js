const input = document.getElementById('password');
const btn = document.getElementById('btn');
const result = document.getElementById('result');

function checkPassword(pass) {
  if (pass.length < 8) {
    return 'Пароль слишком короткий (минимум 8 символов)';
  }

  if (!/[0-9]/.test(pass)) {
    return 'В пароле нет цифры';
  }

  if (!/[a-zA-Zа-яА-Я]/.test(pass)) {
    return 'В пароле нет буквы';
  }

  return 'Пароль надёжный';
}

btn.addEventListener('click', function () {
  result.textContent = checkPassword(input.value);
});
