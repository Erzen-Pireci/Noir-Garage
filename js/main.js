const page = document.body.dataset.page;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passError = 'Fjalëkalimi duhet të ketë të paktën 8 karaktere.';
const $ = (id) => document.getElementById(id);
const getValue = (id) => $(id).value.trim();
function setError(inputId, message) {
  const errorId = inputId.replace('-', 'e-');
  $(errorId).textContent = message;
  $(inputId).setAttribute('aria-describedby', errorId);
  $(inputId).setAttribute('aria-invalid', message ? 'true' : 'false');
}
function hasErrors(form) {
  const first = form.querySelector('[aria-invalid="true"]');
  if (first) first.focus();
  return first !== null;
}
function phoneIsValid(phone) {
  return /^[+0-9 ()-]+$/.test(phone) && phone.replace(/\D/g, '').length >= 8;
}
function showMessage(id, text) {
  $(id).hidden = false;
  $(id).textContent = text;
}
function initHome() {
  const button = $('open-services');
  const box = $('sherbimet');
  button.addEventListener('click', () => {
    box.hidden = !box.hidden;
    button.setAttribute('aria-expanded', !box.hidden);
    button.textContent = box.hidden ? 'Shiko shërbimet' : 'Mbyll shërbimet';
    if (!box.hidden) box.scrollIntoView({ behavior: 'smooth' });
  });
}
function initSlider() {
  const track = $('track');
  const dots = $('dots').children;
  const total = track.children.length;
  let current = 0;
  function goTo(n) {
    current = (n + total) % total;
    track.style.transform = 'translateX(-' + current * 100 + '%)';
    [...dots].forEach((dot, i) => dot.setAttribute('aria-current', i === current));
  }
  for (let i = 0; i < total; i++) {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'dot';
    dot.setAttribute('aria-label', 'Foto ' + (i + 1));
    dot.addEventListener('click', () => goTo(i));
    $('dots').appendChild(dot);
  }
  $('prev').addEventListener('click', () => goTo(current - 1));
  $('next').addEventListener('click', () => goTo(current + 1));
  $('slider').addEventListener('keydown', (e) => {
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
    lists.forEach((list) => (list.hidden = list.dataset.group !== cat));
    tabs.forEach((tab) => tab.setAttribute('aria-pressed', tab.dataset.cat === cat));
  }
  tabs.forEach((tab) => tab.addEventListener('click', () => showCategory(tab.dataset.cat)));
  showCategory(tabs[0].dataset.cat);
}
function initPasswordButtons() {
  document.querySelectorAll('.toggle-pass').forEach((button) => {
    button.addEventListener('click', () => {
      const input = $(button.dataset.for);
      const isHidden = input.type === 'password';
      const label = isHidden ? 'Fshih' : 'Shfaq';
      input.type = isHidden ? 'text' : 'password';
      button.textContent = label;
      button.setAttribute('aria-pressed', isHidden);
      button.setAttribute('aria-label', label + ' fjalëkalimin');
    });
  });
}
function initLogin() {
  const form = $('login-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = getValue('l-email');
    setError('l-email', emailRegex.test(email) ? '' : 'Shkruaj një email të vlefshëm.');
    setError('l-pass', $('l-pass').value.length >= 8 ? '' : passError);
    if (hasErrors(form)) return;
    showMessage('login-ok', 'Të dhënat u pranuan për ' + email + '. (Demonstrim: hyrja do të lidhet me server në fazën e ardhshme.)');
    form.reset();
  });
}
function initRegister() {
  const form = $('register-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = getValue('r-name');
    const password = $('r-pass').value;
    setError('r-name', name ? '' : 'Shkruaj emrin.');
    setError('r-email', emailRegex.test(getValue('r-email')) ? '' : 'Shkruaj një email të vlefshëm.');
    setError('r-phone', phoneIsValid(getValue('r-phone')) ? '' : 'Shkruaj një numër telefoni të vlefshëm.');
    setError('r-city', getValue('r-city') ? '' : 'Zgjedh qytetin.');
    setError('r-pass', password.length >= 8 ? '' : passError);
    setError('r-confirm', $('r-confirm').value === password ? '' : 'Fjalëkalimet nuk përputhen.');
    setError('r-terms', $('r-terms').checked ? '' : 'Duhet të pranosh kushtet.');
    if (hasErrors(form)) return;
    const contactWay = form.querySelector('input[name="kontakti"]:checked').value;
    showMessage('register-ok', 'Faleminderit, ' + name + '. Të dhënat u pranuan dhe do të të kontaktojmë me ' + contactWay + '. (Demonstrim: llogaria nuk ruhet ende.)');
    form.reset();
  });
}
initPasswordButtons();
if (page === 'home') {
  initHome();
  initSlider();
}
if (page === 'shop') initShop();
if (page === 'login') initLogin();
if (page === 'register') initRegister();
