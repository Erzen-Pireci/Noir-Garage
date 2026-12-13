const page = document.body.dataset.page;
function initHome() {
  const button = document.getElementById('open-services');
  const box = document.getElementById('sherbimet');
  button.addEventListener('click', () => {
    box.hidden = !box.hidden;
    button.setAttribute('aria-expanded', !box.hidden);
    button.textContent = box.hidden ? 'Shiko shërbimet' : 'Mbyll shërbimet';
    if (!box.hidden) box.scrollIntoView({ behavior: 'smooth' });
  });
}
function initSlider() {
  const slider = document.getElementById('slider');
  const track = document.getElementById('track');
  const dotsBox = document.getElementById('dots');
  const total = track.children.length;
  let current = 0;
  function goTo(n) {
    current = (n + total) % total;
    track.style.transform = 'translateX(-' + current * 100 + '%)';
    for (let i = 0; i < total; i++) {
      dotsBox.children[i].setAttribute('aria-current', i === current);
    }
  }
  for (let i = 0; i < total; i++) {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'dot';
    dot.setAttribute('aria-label', 'Foto ' + (i + 1));
    dot.addEventListener('click', () => goTo(i));
    dotsBox.appendChild(dot);
  }
  document.getElementById('prev').addEventListener('click', () => goTo(current - 1));
  document.getElementById('next').addEventListener('click', () => goTo(current + 1));
  slider.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goTo(current - 1);
    if (e.key === 'ArrowRight') goTo(current + 1);
  });
  goTo(0);
}
// Dyqani
function initShop() {
  const tabs = document.querySelectorAll('.tab');
  const lists = document.querySelectorAll('.product-list');
  function showCategory(cat) {
    lists.forEach((list) => {
      list.hidden = list.dataset.group !== cat;
    });
    tabs.forEach((tab) => {
      tab.setAttribute('aria-pressed', tab.dataset.cat === cat);
    });
  }
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => showCategory(tab.dataset.cat));
  });
  showCategory(tabs[0].dataset.cat);
}
if (page === 'home') {
  initHome();
  initSlider();
} if (page === 'shop') initShop();
