const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
});
navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.focus();
  }
});
const filters = document.querySelectorAll('[data-filter]');
const cases = document.querySelectorAll('.case');
filters.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  filters.forEach(filter => {
    const selected = filter === button;
    filter.classList.toggle('active', selected);
    filter.setAttribute('aria-pressed', String(selected));
  });
  let visible = 0;
  cases.forEach(story => {
    story.hidden = category !== 'all' && story.dataset.category !== category;
    if (!story.hidden) visible++;
    else story.open = false;
  });
  document.querySelector('#filter-status').textContent = `Showing ${visible} case ${visible === 1 ? 'study' : 'studies'}.`;
}));
document.querySelector('#copy-email')?.addEventListener('click', async () => {
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText('ddang@alumni.harvard.edu');
    status.textContent = 'Email address copied.';
  } catch {
    status.textContent = 'Email: ddang@alumni.harvard.edu';
  }
});
