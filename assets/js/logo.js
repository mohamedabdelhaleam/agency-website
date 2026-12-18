/* ------------------------------------------------------------------
   Code Line logo — single source of truth.
   The header and footer both render from this file, so the final logo
   only has to be changed here, once.

   Kit: mark 01 Interlock monogram (C + L in one outline), Archivo
   SemiBold wordmark, mono. Header uses the compact lockup (no
   descriptor, min height 20px), footer the horizontal lockup with the
   "SOFTWARE COMPANY" descriptor (min height 44px for the descriptor).

   Colours are baked into the files (ink #0B0F14 / white #FFFFFF), so
   the colour never has to come from CSS. Size comes from CSS
   (.logo img / .logo-lg img { height: ... }).

   To swap a logo, change the markup in the map below. Any HTML works,
   for example an inline <svg> or:
       '<img src="assets/img/logo/code-line-icon-block.svg" alt="" height="26">'
------------------------------------------------------------------ */
(function () {
  var LOGO = {
    header: '<img src="assets/img/logo/code-line-compact-ink.svg" alt="" width="150" height="26" decoding="async">',
    footer: '<img src="assets/img/logo/code-line-horizontal-white.svg" alt="" width="165" height="34" decoding="async">'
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
