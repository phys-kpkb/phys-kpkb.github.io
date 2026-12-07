// Старі й короткі адреси phys-kpkb.github.io → нові сайти на cluckh.github.io
(function () {
  var NEW = 'https://cluckh.github.io/';
  var GAME = NEW + 'phys-kpkb-delta/', RATING = NEW + 'phys-kpkb-gamma/';
  var parts = location.pathname.replace(/^\/+|\/+$/g, '').split('/');
  var first = (parts.shift() || '').toLowerCase(), rest = parts.join('/');
  var tail = location.search + location.hash;
  var to = null;
  if (first === 'delta' || first === 'gra' || first === 'game') to = GAME + rest;
  else if (first === 'gamma' || first === 'r' || first === 'reityng' || first === 'rating') to = RATING + rest;
  else if (/^\d{3}$/.test(first)) to = RATING + first;   // phys-kpkb.github.io/201 → рейтинг групи 201
  if (to) location.replace(to + tail);
})();
