// Renderiza a pagina do Infinity Nexus Cables a partir de cables-data.js.
(function (root) {
  'use strict';

  var ASSET_BASE = '../assets/cables/';

  function make(tag, className) {
    return R.make(tag, className);
  }

  function buildEntry(entry, group, section) {
    var card = make('div', 'entry');
    card.setAttribute('data-more', R.entryDetails(entry));
    card.setAttribute('data-more-title', entry.detailsTitle || 'Detalhes');

    var icon = make('div', 'entry-icon');
    var key = R.entryKeyFromId(entry.id).replace(/_t\d+$/, '');
    if (entry.block) {
      icon.appendChild(R.buildBlockRender({
        src: ASSET_BASE + 'blocks/' + key + '.png',
        alt: entry.name,
        animate: false
      }));
    } else if (entry.item3d) {
      icon.appendChild(R.buildItemRender({
        src: ASSET_BASE + 'items/' + key + '.png',
        alt: entry.name,
        animate: false
      }));
    } else {
      var img = make('img');
      img.src = ASSET_BASE + 'items/' + key + '.png';
      img.alt = entry.name;
      img.loading = 'lazy';
      icon.appendChild(img);
    }
    card.appendChild(icon);

    var name = make('span', 'entry-name');
    name.textContent = entry.name;
    card.appendChild(name);

    var sub = make('span', 'entry-sub');
    sub.textContent = entry.sub || group.code || '';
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
    console.error('[CablesRender] NexusRender nao encontrado.');
    return;
  }

  var data = root.CABLES_DATA || { sections: [], info: [] };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
