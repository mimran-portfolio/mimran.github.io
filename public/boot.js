// Establish enhanced layout before CSS paints to avoid navigation/filter shifts.
document.documentElement.classList.add('js');
// If the module cannot initialize, restore the fully navigable static layout.
window.setTimeout(function () {
  if (!document.documentElement.classList.contains('app-ready')) {
    document.documentElement.classList.remove('js');
  }
}, 4000);
