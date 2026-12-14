// Jump to the #section in the address bar once the page has finished loading (fonts and video shift the layout).
(function () {
  function go() {
    var id = decodeURIComponent(location.hash.slice(1));
    var el = id && document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'instant' });
  }
  if (document.readyState === 'complete') go(); else window.addEventListener('load', go);
})();
