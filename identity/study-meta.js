'use strict';
(() => {
  const root = document.documentElement;
  const title = document.querySelector('title[data-title-en]');
  const description = document.querySelector('meta[name=description]');
  const defaults = description.content;
  function show() {
    const lang = root.lang === 'es' ? 'es' : 'en';
    const target = document.querySelector('link[hreflang="' + lang + '"]').href;
    document.title = title.getAttribute('data-title-' + lang);
    description.content = description.getAttribute('data-description-' + lang) || defaults;
    document.querySelector('link[rel=canonical]').href = target;
    const set = (key, value) => {
      document.querySelector('meta[property="og:' + key + '"]').content = value;
    };
    set('url', target);
    set('title', document.title);
    set('description', description.content);
    set('locale', lang === 'es' ? 'es_ES' : 'en_US');
    set('locale:alternate', lang === 'es' ? 'en_US' : 'es_ES');
    document.querySelectorAll('[data-study-overview] [lang]').forEach(node => {
      node.hidden = node.lang !== lang;
    });
  }
  const requested = new URLSearchParams(location.search).get('lang');
  if (requested === 'en' || requested === 'es') root.lang = requested;
  show();
  document.addEventListener('DOMContentLoaded', () => {
    show();
    new MutationObserver(show).observe(root, {attributes:true, attributeFilter:['lang']});
  }, {once:true});
})();
