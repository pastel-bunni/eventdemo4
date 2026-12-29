const days = Math.ceil((new Date(2027, 5, 12) - new Date()) / 864e5);
document.getElementById('count').textContent = days > 0 ? days + ' days to go' : 'Just married!';
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const yes = document.getElementById('going').value === 'yes';
  document.getElementById('msg').textContent = yes ? `See you there, ${name}!` : `We’ll miss you, ${name}.`;
  document.getElementById('thanks').showModal();
  e.target.reset();
});

const intro = document.getElementById('intro');
const page = document.querySelector('main');
intro.hidden = false;
page.inert = true;
document.getElementById('seal').addEventListener('click', () => {
  intro.classList.add('open');
  page.inert = false;
});
