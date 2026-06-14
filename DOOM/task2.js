const card = document.querySelector('#card');
const btn = document.querySelector('#btn');

btn.addEventListener('click', function () {
  card.classList.toggle('active');
});
