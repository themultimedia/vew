// THE MULTIMEDIA — script.js
// Adds a soft shadow to the header once the page is scrolled.
(function () {
  "use strict";
  var header = document.querySelector("header");
  if (!header) return;
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
