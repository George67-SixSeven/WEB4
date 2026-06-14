const input = document.querySelector('#input');
const addBtn = document.querySelector('#addBtn');
const list = document.querySelector('#list');
const stats = document.querySelector('#stats');

let tasks = [];
let nextId = 1;

function render() {
  list.textContent = '';

  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];
    const li = document.createElement('li');

    const text = document.createElement('span');
    text.textContent = task.title + ' ';
    if (task.done) {
      text.classList.add('done');
    }

    const doneBtn = document.createElement('button');
    doneBtn.textContent = task.done ? 'Вернуть' : 'Выполнить';
    doneBtn.addEventListener('click', function () {
      task.done = !task.done;
      render();
    });

    const delBtn = document.createElement('button');
    delBtn.textContent = 'Удалить';
    delBtn.addEventListener('click', function () {
      tasks = tasks.filter(function (t) { return t.id !== task.id; });
      render();
    });

    li.appendChild(text);
    li.appendChild(doneBtn);
    li.appendChild(delBtn);
    list.appendChild(li);
  }

  const doneCount = tasks.filter(function (t) { return t.done; }).length;
  stats.textContent = 'Всего: ' + tasks.length + ', выполнено: ' + doneCount;
}

addBtn.addEventListener('click', function () {
  const title = input.value.trim();
  if (title === '') {
    return;
  }

  tasks.push({ id: nextId, title: title, done: false });
  nextId++;
  input.value = '';
  render();
});

render();
