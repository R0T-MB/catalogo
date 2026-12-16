// Cuenta visitas y clics en totales, sin cookies ni datos de la persona. Recuerda la red de origen en los enlaces.
(() => {
  const PORTAL = 'https://portal-hogar.martbongroup.workers.dev';
  const REDES = ['instagram', 'facebook', 'tiktok', 'youtube', 'whatsapp', 'google', 'correo', 'hotmart', 'payhip'];
  const url = new URL(location.href), prueba = url.searchParams.get('prueba') === '1';
  const pagina = url.pathname.replace(/^\/catalogo(?=\/|$)/, '').replace(/index\.html$/, '').replace(/\//g, '') || 'inicio';
  let red = (url.searchParams.get('utm_source') || '').toLowerCase();
  if (!REDES.includes(red)) {
    let sitio = '';
    try { sitio = new URL(document.referrer).hostname; } catch {}
    red = [['instagram.com', 'instagram'], ['facebook.com', 'facebook'], ['tiktok.com', 'tiktok'], ['youtube.com', 'youtube'], ['whatsapp.com', 'whatsapp'], ['google.', 'google']]
      .find(([parte]) => sitio.includes(parte))?.[1] || '';
  }
  const avisar = evento => {
    if (prueba || location.hostname !== 'r0t-mb.github.io') return;
    const destino = PORTAL + '/contar?evento=' + evento + '&pagina=' + pagina + '&de=' + (red || 'directo');
    // fetch y no sendBeacon: Brave descarta sendBeacon hacia otro sitio sin avisar.
    fetch(destino, { method: 'POST', mode: 'no-cors', keepalive: true, credentials: 'omit' }).catch(() => {});
  };
  for (const enlace of document.querySelectorAll('a[href]')) {
    let d; try { d = new URL(enlace.href); } catch { continue; }
    const muestra = d.origin === PORTAL, interno = d.origin === location.origin && d.pathname.startsWith('/catalogo') && d.pathname !== location.pathname;
    if (muestra || (interno && red)) d.searchParams.set('utm_source', red || 'catalogo');
    if (prueba && (muestra || interno)) d.searchParams.set('prueba', '1');
    if (muestra || interno) enlace.href = d.href;
    if (d.hostname === 'payhip.com') enlace.addEventListener('click', () => avisar('payhip'));
  }
  avisar('catalogo');
})();
