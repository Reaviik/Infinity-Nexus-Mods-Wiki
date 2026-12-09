// Renderiza a pagina do Infinity Mining Dimension a partir dos dados em miningdimension-data.js.
(function (root) {
  'use strict';

  function make(tag, className) {
    return R.make(tag, className);
  }

  function buildEntry(entry, group, section) {
    var card = make('div', 'entry');
    card.setAttribute('data-more', R.entryDetails(entry));
    card.setAttribute('data-more-title', entry.detailsTitle || 'Mod suportado');

    var icon = make('div', 'entry-icon');
    icon.appendChild(make('i', entry.icon || group.icon || 'fas fa-gem'));
    card.appendChild(icon);

    var name = make('span', 'entry-name');
    name.textContent = entry.name;
    card.appendChild(name);

    var sub = make('span', 'entry-sub');
    sub.textContent = entry.sub || group.code || group.type || '';
    card.appendChild(sub);

    return card;
  }

  function init() {
    R.renderSections(data, { buildEntry: buildEntry });
    R.renderCommands(data);
    R.renderInfo(data);
  }

  if (typeof document === 'undefined') return;

  var R = root.NexusRender;
  if (!R) {
    console.error('[MiningDimensionRender] NexusRender nao encontrado.');
    return;
  }

  var data = root.MININGDIMENSION_DATA || { sections: [], info: [] };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
