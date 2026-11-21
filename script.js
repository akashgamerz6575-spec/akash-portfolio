'use strict';

/**
 * Akash V Portfolio - Client Script
 * Resilient DOM initialization and copyright update.
 */
(function () {
  function updateCopyrightYear(elementId) {
    try {
      var id = elementId || 'year';
      var el = document.getElementById(id);
      if (el) {
        el.textContent = new Date().getFullYear();
      }
    } catch (err) {
      if (typeof console !== 'undefined' && console.warn) {
        console.warn('[Portfolio] Failed to update year:', err);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      updateCopyrightYear();
    });
  } else {
    updateCopyrightYear();
  }
})();
