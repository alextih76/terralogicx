// RU-18. Reuse the existing counter and its consent decision.
(() => {
  const source = new URLSearchParams(location.search).get('via');
  let reported = false;
  function emit(name, params) {
    try {
      if (localStorage.getItem('tlx_cookie_consent') !== 'accepted' ||
          location.protocol !== 'https:' || !['terralogicx.com','www.terralogicx.com'].includes(location.hostname) ||
          typeof window.ym !== 'function') return false;
      window.ym(114999452, 'reachGoal', name, params);
      return true;
    } catch { return false; }
  }
  function arrival() {
    if (!reported && ['law56','build','water','yakunino','examples'].includes(source))
      reported = emit('ru18_arrival', {material:source});
  }
  arrival();
  document.getElementById('cookie-accept')?.addEventListener('click', () => setTimeout(arrival,0));
  document.addEventListener('click', e => {
    const a = e.target.closest('#compare18 a[data-action]');
    if (a) emit('ru18_compare', {action:a.dataset.action});
  });
})();
