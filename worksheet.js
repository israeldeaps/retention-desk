
for (const field of document.querySelectorAll('input[type="checkbox"], textarea')) {
  const key = location.pathname + '#' + field.id;
  try {
    const stored = localStorage.getItem(key);
    if (field.type === 'checkbox') field.checked = stored === 'true';
    else field.value = stored ?? '';
    field.addEventListener('input', () => {
      try { localStorage.setItem(key, field.type === 'checkbox' ? field.checked : field.value); }
      catch { /* The worksheet remains usable with storage disabled. */ }
    });
  } catch { /* Storage may be unavailable in a private or restricted browser. */ }
}
const search = document.querySelector('#resource-search');
if (search) {
  const status = document.querySelector('#search-status');
  const groups = document.querySelectorAll('.directory section');
  search.closest('.search-box').hidden = false;
  search.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    for (const section of groups) {
      let matched = 0;
      const category = section.querySelector('h3').textContent.toLowerCase();
      for (const item of section.querySelectorAll('li')) {
        item.hidden = !(item.textContent.toLowerCase().includes(query) || category.includes(query));
        if (!item.hidden) matched += 1;
      }
      section.hidden = matched === 0;
      visible += matched;
    }
    status.hidden = !query;
    status.textContent = visible ? visible + (visible === 1 ? ' guide found' : ' guides found') : 'No matching guides.';
  });
}
