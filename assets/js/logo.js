/* ------------------------------------------------------------------
   Triqly logo — single source of truth.
   The header and footer both render from this file, so the final logo
   only has to be changed here, once.

   Triqly brand kit v1.0: mark (three arcs) + Bricolage Grotesque
   wordmark, orange accent #E4572E on one arc and the q. The tagline
   "SOFTWARE HOUSE" is separate text in the markup, not part of the SVG.

   Header uses the horizontal lockup without the descriptor (-on-light,
   ink artwork for the #D2CFC8 header). Footer uses the same lockup in
   -on-dark (white artwork for the ink footer). Colour is baked into the
   files; size comes from CSS (.logo img / .logo-lg img { height }).

   To swap a logo, change the markup in the map below. Any HTML works.
------------------------------------------------------------------ */
(function () {
  var LOGO = {
    header: '<img src="assets/img/logo/logo-horizontal-no-descriptor-on-light.svg" alt="" width="104" height="28" decoding="async">',
    footer: '<img src="assets/img/logo/logo-horizontal-no-descriptor-on-dark.svg" alt="" width="149" height="40" decoding="async">'
  };

  function paint() {
    var slots = document.querySelectorAll('[data-logo]');
    for (var i = 0; i < slots.length; i++) {
      var key = slots[i].getAttribute('data-logo') || 'header';
      slots[i].innerHTML = LOGO[key] || LOGO.header;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', paint);
  } else {
    paint();
  }
})();
