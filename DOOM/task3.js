const input = document.querySelector('#input');
const btn = document.querySelector('#btn');
const list = document.querySelector('#list');

btn.addEventListener('click', function () {
  const text = input.value.trim();

  if (text === '') {
    return;
  }

  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);

  input.value = '';
});
