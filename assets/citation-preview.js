// Read the preview from the numbered note so edits to the source appear immediately.
(() => {
  const preview = document.createElement('aside');
  preview.className = 'citation-preview';
  preview.hidden = true;
  preview.setAttribute('aria-hidden', 'true');
  document.body.append(preview);

  let activeLink = null;
  let closeTimer;

  function close() {
    clearTimeout(closeTimer);
    preview.hidden = true;
    activeLink = null;
  }

  function position() {
    if (!activeLink) return;
    const link = activeLink.getBoundingClientRect();
    const margin = 8;
    const width = document.documentElement.clientWidth;
    const height = document.documentElement.clientHeight;
    if (link.bottom < 0 || link.top > height) {
      close();
      return;
    }
    const below = link.bottom + margin;
    const spaceBelow = height - below - margin;
    const spaceAbove = link.top - 2 * margin;
    preview.style.maxHeight = Math.floor(Math.max(1, spaceAbove, spaceBelow)) + 'px';
    const left = Math.min(link.left, width - preview.offsetWidth - margin);
    const above = link.top - preview.offsetHeight - margin;
    const top = preview.offsetHeight <= spaceBelow ? below : Math.max(margin, above);
    preview.style.left = Math.max(margin, left) + 'px';
    preview.style.top = top + 'px';
  }

  function show(link, note) {
    clearTimeout(closeTimer);
    if (activeLink === link) return;
    const excerpt = document.createRange();
    excerpt.selectNodeContents(note);
    const source = note.querySelector('a');
    if (source) excerpt.setEndBefore(source);
    preview.replaceChildren(excerpt.cloneContents());
    if (source) {
      const path = document.createElement('small');
      path.textContent = source.textContent;
      preview.append(path);
    }
    activeLink = link;
    preview.hidden = false;
    preview.scrollTop = 0;
    position();
  }

  function scheduleClose() {
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => {
      if (activeLink?.matches(':hover, :focus') || preview.matches(':hover')) return;
      close();
    }, 180);
  }

  for (const link of document.querySelectorAll('sup a[href^="#ref-"]')) {
    const note = document.getElementById(link.hash.slice(1));
    if (!note) continue;
    link.setAttribute('aria-describedby', note.id);
    link.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch') show(link, note);
    });
    link.addEventListener('pointerleave', scheduleClose);
    link.addEventListener('focus', () => show(link, note));
    link.addEventListener('blur', scheduleClose);
    link.addEventListener('click', close);
  }
  preview.addEventListener('pointerenter', () => clearTimeout(closeTimer));
  preview.addEventListener('pointerleave', scheduleClose);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') close();
  });
  window.addEventListener('resize', position);
  window.addEventListener('scroll', position, { passive: true });
})();

// v2 (2026-12-13): 링크가 접힌 <details>(심화 읽기 등) 안을 가리키면 펼친 뒤 그 자리로 이동한다.
(() => {
  const reveal = (hash, scroll) => {
    if (!hash || hash.length < 2) return;
    let target;
    try { target = document.getElementById(decodeURIComponent(hash.slice(1))); } catch (e) { return; }
    if (!target) return;
    let d = target.closest('details');
    let opened = false;
    while (d) { if (!d.open) { d.open = true; opened = true; } d = d.parentElement && d.parentElement.closest('details'); }
    if (opened || scroll) target.scrollIntoView();
  };
  const onReady = () => reveal(location.hash, false);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', onReady); else onReady();
  window.addEventListener('hashchange', () => reveal(location.hash, true));
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (a && a.getAttribute('href') === location.hash) reveal(location.hash, true);
  });
})();
