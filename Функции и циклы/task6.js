const menu = ['Главная', 'Каталог', 'О нас', 'Контакты'];
const nav = document.getElementById('nav');

function buildMenu(items) {
  let html = '<ul>';
  for (let i = 0; i < items.length; i++) {
    html += '<li><a href="#">' + items[i] + '</a></li>';
  }
  html += '</ul>';
  return html;
}

nav.innerHTML = buildMenu(menu);
