const openBtn = document.querySelector('#openBtn');
const closeBtn = document.querySelector('#closeBtn');
const overlay = document.querySelector('#overlay');

function openModal() {
  overlay.classList.add('open');
}

function closeModal() {
  overlay.classList.remove('open');
}

openBtn.addEventListener('click', openModal);
closeBtn.addEventListener('click', closeModal);

// закрытие по клику на overlay (но не по клику на само окно)
overlay.addEventListener('click', function (event) {
  if (event.target === overlay) {
    closeModal();
  }
});
