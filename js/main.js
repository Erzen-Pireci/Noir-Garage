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
} if (page === 'home') {
  initHome();
}
