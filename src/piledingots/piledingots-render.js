// Renderiza a pagina do Piled Ingots a partir dos dados em piledingots-data.js.
(function (root) {
  'use strict';

  var ASSET_BASE = '../assets/piledingots/';

  function make(tag, className) {
    return R.make(tag, className);
  }

  function buildEntry(entry, group, section) {
    var card = make('div', 'entry');
    card.setAttribute('data-more', R.entryDetails(entry));
    card.setAttribute('data-more-title', entry.detailsTitle || 'Detalhes');

    var icon = make('div', 'entry-icon');
    var img = make('img');
    img.src = ASSET_BASE + 'logo.png';
    img.alt = entry.name;
    img.loading = 'lazy';
    img.addEventListener('error', function () {
      img.remove();
      icon.appendChild(make('i', group.icon || 'fas fa-cubes'));
    });
    icon.appendChild(img);
    card.appendChild(icon);

    var name = make('span', 'entry-name');
    name.textContent = entry.name;
    card.appendChild(name);

    var sub = make('span', 'entry-sub');
    sub.textContent = group.code || group.type || '';
    card.appendChild(sub);

    return card;
  }

  function init() {
    R.renderSections(data, { buildEntry: buildEntry });
    R.renderInfo(data);
  }

  if (typeof document === 'undefined') return;

  var R = root.NexusRender;
  if (!R) {
    console.error("[PiledIngotsRender] NexusRender nao encontrado.");
    return;
  }

  var data = root.PILEDINGOTS_DATA || { sections: [], info: [] };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
