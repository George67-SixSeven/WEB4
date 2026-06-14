const input = document.getElementById('age');
const btn = document.getElementById('btn');
const result = document.getElementById('result');

btn.addEventListener('click', function () {
  if (input.value.trim() === '') {
    result.textContent = 'Введите возраст';
    return;
  }

  const age = Number(input.value);

  if (isNaN(age) || age < 0) {
    result.textContent = 'Введите корректный возраст';
    return;
  }

  if (age < 18) {
    result.textContent = 'Доступ запрещён';
  } else if (age < 60) {
    result.textContent = 'Доступ разрешён';
  } else {
    result.textContent = 'Льготная категория';
  }
});
