const viewer = document.querySelector('dialog');
const screenArea = viewer.querySelector('.screen');
const photos = Array.from(document.querySelectorAll('.pictures a'));
const videos = Array.from(document.querySelectorAll('.film'));
let items = [];
let index = 0;

function showItem(next) {
  index = (next + items.length) % items.length;
  const link = items[index];
  const film = items === videos;
  screenArea.querySelector('video')?.pause();
  const media = document.createElement(film ? 'video' : 'img');
  if (film) {
    media.controls = true;
    media.playsInline = true;
    media.muted = true;
    media.poster = link.querySelector('img').src;
    media.setAttribute('aria-label', link.dataset.caption);
  } else {
    media.alt = link.querySelector('img').alt;
  }
  media.src = link.href;
  screenArea.replaceChildren(media);
  viewer.querySelector('#caption').textContent = link.dataset.caption;
  viewer.querySelector('#position').textContent = (film ? 'Clip ' : 'Photo ') + (index + 1) + ' / ' + items.length;
  if (!viewer.open) viewer.showModal();
  if (film) media.play().catch(() => { /* Native playback controls remain available. */ });
}

for (const group of [photos,videos]) {
  group.forEach((link,i) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    items = group;
    showItem(i);
  }));
}
viewer.querySelector('.next').onclick = () => showItem(index + 1);
viewer.querySelector('.prev').onclick = () => showItem(index - 1);
viewer.querySelector('.close').onclick = () => viewer.close();
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
viewer.addEventListener('close', () => {
  screenArea.querySelector('video')?.pause();
  screenArea.replaceChildren();
});
viewer.addEventListener('keydown', event => {
  if (event.target.tagName === 'VIDEO') return;
  if (event.key === 'ArrowLeft') showItem(index - 1);
  if (event.key === 'ArrowRight') showItem(index + 1);
});
