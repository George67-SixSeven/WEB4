const btn = document.querySelector('#btn');
const title = document.querySelector('#title');

btn.addEventListener('click', function () {
  if (title) {
    title.textContent = 'Новый заголовок';
  }
});
