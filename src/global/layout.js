// Cabecalho e rodape compartilhados por todas as wikis de mods.
// Uso: <body data-layout-mod="MINER_DATA">
//      <header data-site-header></header> ... <footer data-site-footer></footer>
(function (root) {
  'use strict';

  function make(tag, className) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    return el;
  }

  function buildHeader() {
    var header = make('header', 'site-header');

    var logoArea = make('div', 'logo-area');
    var logo = make('img', 'logo-icon');
    logo.src = '../assets/icon.png';
    logo.alt = 'Infinity Nexus Mods';
    logoArea.appendChild(logo);

    var titles = make('div');
    var title = make('div', 'site-title');
    title.textContent = 'INFINITY NEXUS MODS';
    var subtitle = make('div', 'site-subtitle');
    subtitle.textContent = 'Minecraft 1.18.2 - 26.3';
    titles.appendChild(title);
    titles.appendChild(subtitle);
    logoArea.appendChild(titles);
    header.appendChild(logoArea);

    var themeButton = make('button', 'theme-toggle');
    themeButton.type = 'button';
    themeButton.setAttribute('data-theme-toggle', '');
    themeButton.appendChild(make('i', 'fas fa-moon'));
    var themeLabel = make('span');
    themeLabel.textContent = 'Escuro';
    themeButton.appendChild(themeLabel);
    if (root.NexusTheme) root.NexusTheme.bind(themeButton);
    header.appendChild(themeButton);

    return header;
  }

  function buildFooter(name, category) {
    var footer = make('footer', 'site-footer');

    var line = make('p');
    var brand = make('span');
    brand.textContent = 'Infinity Nexus Mods';
    line.appendChild(brand);
    line.appendChild(document.createTextNode(' — Base para organização de mods • Feito com ❤️ para a comunidade'));
    footer.appendChild(line);

    var modLine = make('p');
    modLine.style.fontSize = '0.75rem';
    modLine.style.marginTop = '5px';
    modLine.style.color = '#666';
    modLine.textContent = 'Página do mod ' + name + ' • Categoria ' + category;
    footer.appendChild(modLine);

    return footer;
  }

  function init() {
    var body = document.body;
    var source = body.getAttribute('data-layout-mod');
    var data = source ? root[source] : null;
    var mod = (data && data.mod) || {};
    var name = mod.name || body.getAttribute('data-layout-name') || document.title;
    var category = mod.category || body.getAttribute('data-layout-category') || 'Mod';

    var headerMount = document.querySelector('[data-site-header]');
    if (headerMount) headerMount.replaceWith(buildHeader());

    var footerMount = document.querySelector('[data-site-footer]');
    if (footerMount) footerMount.replaceWith(buildFooter(name, category));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
