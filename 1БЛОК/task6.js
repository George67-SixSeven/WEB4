const btn = document.getElementById('btn');
const box = document.getElementById('box');

let isOn = false;
box.classList.add('off');

btn.addEventListener('click', function () {
  isOn = !isOn;

  if (isOn) {
    box.textContent = 'Включено';
    box.classList.remove('off');
    box.classList.add('on');
  } else {
    box.textContent = 'Выключено';
    box.classList.remove('on');
    box.classList.add('off');
  }
});
