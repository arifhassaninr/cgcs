const menuButton = document.querySelector('#mobileMenuBtn');
const menu = document.querySelector('#mobileMenu');
const form = document.querySelector('#consultationForm');

function setMenu(open) {
  menu.classList.toggle('hidden', !open);
  menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.addEventListener('click', () => setMenu(menu.classList.contains('hidden')));
menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !menu.classList.contains('hidden')) {
    setMenu(false);
    menuButton.focus();
  }
});

document.querySelectorAll('[data-profile]').forEach((link) => {
  link.addEventListener('click', () => {
    form.elements.status.value = link.dataset.profile;
  });
});

const faqItems = [...document.querySelectorAll('.faq-item')].map((item, index) => {
  const button = item.querySelector('.faq-toggle');
  const content = item.querySelector('.faq-content');
  content.id = 'faq-answer-' + (index + 1);
  button.setAttribute('aria-controls', content.id);
  return { item, button, content };
});

function setFAQ(entry, open) {
  entry.item.classList.toggle('active', open);
  entry.button.setAttribute('aria-expanded', String(open));
  entry.content.setAttribute('aria-hidden', String(!open));
}

faqItems.forEach((entry) => {
  setFAQ(entry, entry.item.classList.contains('active'));
  entry.button.addEventListener('click', () => {
    const open = !entry.item.classList.contains('active');
    faqItems.forEach((candidate) => setFAQ(candidate, open && entry === candidate));
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const get = (field) => form.elements[field].value.trim();
  const message = [
    'Hi CGC, I would like to discuss IT career support.',
    'Name: ' + get('fullName'),
    'Profile: ' + get('status'),
    'Gap duration: ' + get('gapDuration'),
    'Target role: ' + get('targetRole'),
  ];
  const project = get('projectInfo');
  if (project) message.push('Project or skill: ' + project);
  const url = new URL(form.action);
  url.searchParams.set('text', message.join('\n'));
  window.location.assign(url);
});
