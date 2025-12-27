const grid = document.getElementById('avatar-grid');
const nextBtn = document.getElementById('nextBtn');
const avatars = [
  'a1.png','a2.png','a3.png','a4.png','a5.png',
  'a6.png','a7.png','a8.png','a9.png','a10.png',
  'a11.png'
];

avatars.forEach(f => {
  const img = document.createElement('img');
  img.src = 'assets/avatars/' + f;
  img.className = 'avatar';
  img.onclick = () => select(img);
  grid.appendChild(img);
});

function select(el) {
  document.querySelectorAll('.avatar').forEach(a => a.classList.remove('selected'));
  el.classList.add('selected');
  localStorage.setItem('avatar', el.src);
  nextBtn.disabled = false;
}

nextBtn.onclick = () => location.href = 'chat.html';
