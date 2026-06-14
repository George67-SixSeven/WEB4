const input = document.getElementById('price');
const btn = document.getElementById('btn');
const result = document.getElementById('result');

btn.addEventListener('click', function () {
  if (input.value.trim() === '') {
    result.textContent = 'Введите цену';
    return;
  }

  const price = Number(input.value);

  if (isNaN(price)) {
    result.textContent = 'Введите корректную цену';
    return;
  }

  if (price < 0) {
    result.textContent = 'Ошибка';
  } else if (price === 0) {
    result.textContent = 'Бесплатно';
  } else if (price < 1000) {
    result.textContent = 'Дешёвый товар';
  } else if (price <= 10000) {
    result.textContent = 'Обычный товар';
  } else {
    result.textContent = 'Дорогой товар';
  }
});
