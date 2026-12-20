<!doctype html>
<html lang="en">
  <head>
  <meta name="csp-nonce" content="9-5YjULamb3i-Vec7W3ABg">
  <script nonce="9-5YjULamb3i-Vec7W3ABg">
    (function() {
      var meta = document.querySelector('meta[name="csp-nonce"]');
      var nonce = meta && meta.content;
      if (!nonce) return;

      function applyNonce(el) {
        if (!el || !el.tagName) return;
        if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE') {
          if (!el.hasAttribute('nonce')) el.setAttribute('nonce', nonce);
        }
        if (typeof el.querySelectorAll === 'function') {
          var nested = el.querySelectorAll('script:not([nonce]), style:not([nonce])');
          for (var i = 0; i < nested.length; i++) nested[i].setAttribute('nonce', nonce);
        }
      }

      var originalCreateElement = document.createElement.bind(document);
      document.createElement = function(tagName, options) {
        var el = originalCreateElement(tagName, options);
        if ((tagName === 'script' || tagName === 'style') && nonce) el.setAttribute('nonce', nonce);
        return el;
      };

      try {
        var desc = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
        if (desc && desc.set) {
          Object.defineProperty(Element.prototype, 'innerHTML', {
            set: function(value) { desc.set.call(this, value); applyNonce(this); },
            get: desc.get,
            configurable: true,
            enumerable: true
          });
        }
      } catch (e) {}

      if ('insertAdjacentHTML' in Element.prototype) {
        var originalInsertAdjacentHTML = Element.prototype.insertAdjacentHTML;
        Element.prototype.insertAdjacentHTML = function(position, text) {
          originalInsertAdjacentHTML.call(this, position, text);
          applyNonce(this);
        };
      }

      if ('MutationObserver' in window) {
        var observer = new MutationObserver(function(mutations) {
          mutations.forEach(function(mutation) {
            for (var i = 0; i < mutation.addedNodes.length; i++) {
              var node = mutation.addedNodes[i];
              if (node.nodeType === 1) applyNonce(node);
            }
          });
        });
        observer.observe(document.documentElement, { childList: true, subtree: true });
      }

      var all = document.querySelectorAll('script:not([nonce]),style:not([nonce])');
      for (var i = 0; i < all.length; i++) all[i].setAttribute('nonce', nonce);
    })();
  </script>
    <meta charset="utf-8" />
    <link rel="icon" href="/static/favicon.ico" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#000000" />
    <link rel="apple-touch-icon" href="/static/apple-touch-icon.png" />
    <link rel="icon" type="image/png" sizes="32x32" href="/static/favicon-32x32.png" />
    <script type="module" src="/src/index.tsx" nonce="9-5YjULamb3i-Vec7W3ABg"></script>
    <title>WPP - Creative Studio</title>
  <script defer src="/static/js/lib-react.67c6491b.js" nonce="9-5YjULamb3i-Vec7W3ABg"></script><script defer src="/static/js/lib-router.6a84da00.js" nonce="9-5YjULamb3i-Vec7W3ABg"></script><script defer src="/static/js/8635.a6b50a1e.js" nonce="9-5YjULamb3i-Vec7W3ABg"></script><script defer src="/static/js/index.e317986d.js" nonce="9-5YjULamb3i-Vec7W3ABg"></script><link href="/static/css/8635.8f33c25a.css" rel="stylesheet" nonce="9-5YjULamb3i-Vec7W3ABg"><link href="/static/css/index.937b4f43.css" rel="stylesheet" nonce="9-5YjULamb3i-Vec7W3ABg"><meta name="unite-build-version" content="v1.0.10612-ff436b3"></head>
  <body>
    <noscript>You need to enable JavaScript to run this app.</noscript>
    <div id="root"></div>
  </body>
</html>
