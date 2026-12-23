/* Light/dark theme + footer year. The only JavaScript on the site.
   The pre-paint snippet in each page's <head> sets data-mode before first
   render to avoid a flash; this file wires up the toggle and persistence. */
(function () {
  var root = document.documentElement; // <html class="d1" data-mode="...">

  function current() {
    return root.getAttribute('data-mode') === 'dark' ? 'dark' : 'light';
  }

  function apply(mode, remember) {
    root.setAttribute('data-mode', mode);
    if (remember) {
      try { localStorage.setItem('theme', mode); } catch (e) {}
    }
    var btn = document.querySelector('.theme-toggle');
    if (btn) {
      var isDark = mode === 'dark';
      btn.setAttribute('aria-pressed', String(isDark));
      btn.textContent = isDark ? 'Light mode' : 'Dark mode';
      btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    apply(current(), false);

    var btn = document.querySelector('.theme-toggle');
    if (btn) {
      btn.addEventListener('click', function () {
        apply(current() === 'dark' ? 'light' : 'dark', true);
      });
    }

    // Follow system changes only while the visitor hasn't chosen manually.
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var onChange = function (e) {
        var stored = null;
        try { stored = localStorage.getItem('theme'); } catch (err) {}
        if (!stored) apply(e.matches ? 'dark' : 'light', false);
      };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }

    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  });
})();
