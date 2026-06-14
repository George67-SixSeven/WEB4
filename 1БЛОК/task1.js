const input = document.getElementById('name');
const btn = document.getElementById('btn');
const result = document.getElementById('result');

btn.addEventListener('click', function () {
  const name = input.value.trim();

  if (name === '') {
    result.textContent = 'Введите имя';
  } else {
    result.textContent = 'Привет, ' + name + '!';
  }
});
