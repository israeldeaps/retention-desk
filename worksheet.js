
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
