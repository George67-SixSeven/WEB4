const input = document.querySelector('#input');
const output = document.querySelector('#output');

function update() {
  const text = input.value.trim();

  if (text === '') {
    output.textContent = 'Здесь появится текст';
  } else {
    output.textContent = text;
  }
}

input.addEventListener('input', update);

update();
