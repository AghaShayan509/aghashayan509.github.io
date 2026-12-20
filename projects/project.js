const gallery = document.querySelector('[data-gallery]');
const category = new URLSearchParams(location.search).get('category');
if (['all','bi','sql','python'].includes(category)) {
  document.querySelector('#back').href = '../../index.html?category=' + category + '#projects';
}
if (gallery) {
  const thumbs = [...gallery.querySelectorAll('[data-index]')];
  let selected = 0;
  let touchStart = 0;
  function show(index) {
    if (!thumbs.length) return;
    selected = (index + thumbs.length) % thumbs.length;
    const thumb = thumbs[selected].querySelector('img');
    const image = gallery.querySelector('[data-image]');
    image.src = thumb.getAttribute('src');
    image.alt = thumb.alt;
    gallery.querySelectorAll('[data-full]').forEach(link => link.href = image.src);
    gallery.querySelector('[data-caption]').textContent = image.alt;
    gallery.querySelector('[data-counter]').textContent = `${selected + 1} / ${thumbs.length}`;
    thumbs.forEach((button, i) => button.setAttribute('aria-pressed', String(i === selected)));
  }
  gallery.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => show(selected + Number(button.dataset.step))));
  thumbs.forEach(button => button.addEventListener('click', () => show(Number(button.dataset.index))));
  gallery.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(selected + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  gallery.addEventListener('touchstart', event => { touchStart = event.changedTouches[0].clientX; }, {passive:true});
  gallery.addEventListener('touchend', event => {
    const delta = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(delta) > 50) show(selected + (delta < 0 ? 1 : -1));
  }, {passive:true});
  show(0);
}
