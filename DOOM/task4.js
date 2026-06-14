const tasks = ['Сделать HTML', 'Сделать CSS', 'Сделать JS'];
const list = document.querySelector('#list');

for (let i = 0; i < tasks.length; i++) {
  const li = document.createElement('li');

  const text = document.createElement('span');
  text.textContent = tasks[i] + ' ';

  const delBtn = document.createElement('button');
  delBtn.textContent = 'Удалить';

  delBtn.addEventListener('click', function () {
    li.remove();
  });

  li.appendChild(text);
  li.appendChild(delBtn);
  list.appendChild(li);
}
