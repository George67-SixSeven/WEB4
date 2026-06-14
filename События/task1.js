const btn = document.querySelector('#btn');
const countBox = document.querySelector('#count');

let count = 0;

btn.addEventListener('click', function () {
  count++;
  countBox.textContent = count;
});
