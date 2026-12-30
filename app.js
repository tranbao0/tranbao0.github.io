(() => {
  const buttons = Array.from(document.querySelectorAll('.filter-stamp'));
  const cards = Array.from(document.querySelectorAll('.project-card'));

  const applyFilter = (tag) => {
    for (const btn of buttons) {
      const active = btn.dataset.filter === tag;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    }
    for (const card of cards) {
      const tags = (card.dataset.tags || '').split(/\s+/).filter(Boolean);
      const show = tag === 'all' || tags.includes(tag);
      card.classList.toggle('is-hidden', !show);
    }
  };

  for (const btn of buttons) {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter || 'all'));
  }

  const copyButtons = Array.from(document.querySelectorAll('[data-copy-email]'));
  for (const btn of copyButtons) {
    const original = btn.textContent;
    btn.addEventListener('click', async () => {
      const email = btn.dataset.copyEmail || '';
      try {
        await navigator.clipboard.writeText(email);
        btn.textContent = 'Copied';
      } catch {
        window.location.href = `mailto:${email}`;
        return;
      }
      window.setTimeout(() => {
        btn.textContent = original;
      }, 1800);
    });
  }
})();
