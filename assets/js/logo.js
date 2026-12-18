/* ------------------------------------------------------------------
   Code Line logo — single source of truth.
   The header and footer both render from the LOGO value below, so the
   final logo only has to be changed here, once.

   To swap in the chosen logo, either:
     a) edit LOGO to the final markup (text lockup, or an inline <svg>), or
     b) point it at an image file:  var LOGO = '<img src="assets/img/logo.svg" alt="Code Line" height="26">';
   Nothing else in the site needs to change.
------------------------------------------------------------------ */
(function () {
  var LOGO = '<span class="logo-mark">CODELINE</span><span class="logo-dot">.</span>';

  function paint() {
    var slots = document.querySelectorAll('[data-logo]');
    for (var i = 0; i < slots.length; i++) slots[i].innerHTML = LOGO;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', paint);
  } else {
    paint();
  }
})();
