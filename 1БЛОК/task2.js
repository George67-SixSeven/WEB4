const priceInput = document.getElementById('price');
const discountInput = document.getElementById('discount');
const btn = document.getElementById('btn');
const result = document.getElementById('result');

btn.addEventListener('click', function () {
  const price = Number(priceInput.value);
  const discount = Number(discountInput.value);

  if (priceInput.value === '' || discountInput.value === '' || isNaN(price) || isNaN(discount)) {
    result.textContent = 'Введите корректные данные';
    return;
  }

  if (price < 0 || discount < 0 || discount > 100) {
    result.textContent = 'Введите корректные данные';
    return;
  }

  const final = price - price * discount / 100;
  result.textContent = 'Итоговая цена: ' + final + ' ₽';
});
