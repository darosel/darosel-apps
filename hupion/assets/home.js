// Startsidan för HupiON.
// När appen är släppt: ändra false till true, så byts "Kommer snart" mot Apples märke.
var SLAPPT = false;
var APP_STORE_URL = 'https://apps.apple.com/app/id6855252768';

(function () {
  var root = document.documentElement, store = document.getElementById('store'), badge = store.querySelector('img');
  var ALT = { sv: 'Hämta i App Store', fi: 'Lataa App Storesta', nb: 'Last ned fra App Store', da: 'Hent i App Store', en: 'Download on the App Store' };
  // Märkena per språk är samma filer som navet använder. site.js sätter <html lang>.
  function marke() { badge.src = '../img/badges/app-store-' + root.lang + '.svg'; badge.alt = ALT[root.lang]; }
  if (SLAPPT) {
    store.href = APP_STORE_URL; store.hidden = false; document.getElementById('soon').hidden = true;
    marke(); new MutationObserver(marke).observe(root, { attributes: true, attributeFilter: ['lang'] });
  }

  // Hemligheten: hjulet i loggan snurrar när man trycker på det.
  var hjul = document.getElementById('hjul'), varv = 0;
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
  document.getElementById('hjulyta').addEventListener('click', function () {
    if (calm && calm.matches) return;
    varv += 3;
    hjul.style.transform = 'rotate(' + varv * 360 + 'deg)';
  });
})();
