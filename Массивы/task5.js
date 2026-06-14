const tasks = [
  { id: 1, title: 'Сделать HTML', completed: true },
  { id: 2, title: 'Сделать CSS', completed: false },
  { id: 3, title: 'Сделать JS', completed: false }
];

const container = document.getElementById('container');

function render(items) {
  container.textContent = '';
  for (let i = 0; i < items.length; i++) {
    const div = document.createElement('div');
    const mark = items[i].completed ? '[x] ' : '[ ] ';
    div.textContent = mark + items[i].title;
    container.appendChild(div);
  }
}

document.getElementById('all').addEventListener('click', function () {
  render(tasks);
});

document.getElementById('done').addEventListener('click', function () {
  render(tasks.filter(function (t) { return t.completed; }));
});

document.getElementById('undone').addEventListener('click', function () {
  render(tasks.filter(function (t) { return !t.completed; }));
});

render(tasks);
