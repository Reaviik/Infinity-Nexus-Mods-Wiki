// Renderiza a pagina do Infinity Nexus Multiblock a partir dos dados em multiblock-data.js.
(function (root) {
  'use strict';

  function make(tag, className) {
    return R.make(tag, className);
  }

  function buildEntry(entry, group, section) {
    var card = make('div', 'entry');
    var details = R.entryDetails(entry);
    if (details) card.setAttribute('data-more', details);
    card.setAttribute('data-more-title', entry.detailsTitle || entry.name || 'Detalhes');

    var icon = make('div', 'entry-icon');
    icon.appendChild(make('i', entry.icon || group.icon || 'fas fa-cube'));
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
    console.error("[MultiblockRender] NexusRender nao encontrado.");
    return;
  }

  var data = root.MULTIBLOCK_DATA || { sections: [], info: [] };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
