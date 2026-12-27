(() => {
  const indexUrl = document.body.dataset.indexUrl || '/index.json';
  const randomBtn = document.getElementById('random-btn');
  if (!randomBtn) return;

  let urlsCache = null;

  randomBtn.addEventListener('click', async () => {
    try {
      if (!urlsCache) {
        const res = await fetch(indexUrl);
        if (!res.ok) return;
        urlsCache = await res.json();
      }
      if (!urlsCache.length) return;
      const current = window.location.pathname;
      const pool = urlsCache.length > 1 ? urlsCache.filter((u) => u !== current) : urlsCache;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (pick) window.location.href = pick;
    } catch {
      // ignore
    }
  });
})();
