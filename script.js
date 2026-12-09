const filters = document.querySelectorAll('.filter');
const sections = document.querySelectorAll('.menu-section');
const search = document.getElementById('search');
const empty = document.getElementById('empty');
let category = 'todos';

// Ignora acentos e maiúsculas: "agua" encontra "Água"
const normalize = (text) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function updateMenu() {
  const term = normalize(search.value.trim());
  let total = 0;

  sections.forEach((section) => {
    const inCategory = category === 'todos' || section.dataset.category === category;
    let visible = 0;

    section.querySelectorAll('.item').forEach((item) => {
      const name = item.querySelector('.item-name').textContent;
      item.hidden = !normalize(name).includes(term);
      if (!item.hidden) visible++;
    });

    section.hidden = !inCategory || visible === 0;
    if (!section.hidden) total += visible;
  });

  empty.hidden = total > 0;
}

filters.forEach((button) => {
  button.addEventListener('click', () => {
    category = button.dataset.filter;
    filters.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    updateMenu();
  });
});

search.addEventListener('input', updateMenu);
