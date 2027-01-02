// HupiON-sidorna: språk efter ?lang, sparat val eller navigator.language (sv, fi, nb, da, annars en).
(function () {
  var LANGS = ['sv', 'fi', 'nb', 'da', 'en'];
  function norm(v) {
    if (!v) return null;
    v = String(v).toLowerCase();
    if (/^(nb|no|nn)\b/.test(v)) return 'nb';
    var p = v.slice(0, 2);
    return LANGS.indexOf(p) >= 0 ? p : null;
  }
  function fromNavigator() {
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    for (var i = 0; i < list.length; i++) { var l = norm(list[i]); if (l) return l; }
    return 'en';
  }
  var q = null, saved = null;
  try { q = norm(new URLSearchParams(location.search).get('lang')); } catch (e) {}
  // 'lang' delas med navet på daroselapps.com.
  try { saved = norm(localStorage.getItem('lang')); } catch (e) {}
  if (q) { try { localStorage.setItem('lang', q); } catch (e) {} }
  function apply(l) {
    document.documentElement.lang = l === 'nb' ? 'nb' : l;
    var els = document.querySelectorAll('[data-l]');
    for (var i = 0; i < els.length; i++) els[i].hidden = els[i].getAttribute('data-l') !== l;
    var bs = document.querySelectorAll('.lang button');
    for (var j = 0; j < bs.length; j++) bs[j].setAttribute('aria-pressed', String(bs[j].getAttribute('data-lang') === l));
    var hs = document.querySelectorAll('a[data-hub]');
    for (var h = 0; h < hs.length; h++) hs[h].href = '/?lang=' + l;
    var g = document.querySelector('.lang');
    if (g) g.setAttribute('aria-label', g.getAttribute('data-aria-' + l));
    var t = document.querySelector('meta[name="x-title-' + l + '"]');
    if (t) document.title = t.getAttribute('content');
    var d = document.querySelector('meta[name="x-desc-' + l + '"]');
    if (d) document.querySelector('meta[name="description"]').content = d.content;
    var im = document.querySelectorAll('img[data-alt-' + l + ']');
    for (var m = 0; m < im.length; m++) im[m].alt = im[m].getAttribute('data-alt-' + l);
  }
  apply(q || saved || fromNavigator());
  var buttons = document.querySelectorAll('.lang button');
  for (var k = 0; k < buttons.length; k++) buttons[k].addEventListener('click', function () {
    var l = this.getAttribute('data-lang'); apply(l);
    try { localStorage.setItem('lang', l); } catch (e) {}
    if (q) { try { var u = new URL(location.href); u.searchParams.set('lang', l); history.replaceState(null, '', u); } catch (e) {} }
  });
})();
