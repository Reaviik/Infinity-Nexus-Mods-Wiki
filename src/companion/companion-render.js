(function (root) {
  'use strict';

  var data = root.COMPANION_DATA;
  if (!data) {
    console.error('[CompanionRender] COMPANION_DATA nao encontrado.');
    return;
  }

  var R = root.NexusRender;
  if (!R) {
    console.error('[CompanionRender] NexusRender nao encontrado.');
    return;
  }

  var make = R.make;

  function buildEntry(entry, group, section) {
    var card = make('div', 'entry');
    var details = R.entryDetails(entry);
    if (details) card.setAttribute('data-more', details);
    card.setAttribute('data-more-title', entry.obtainTitle || entry.moreTitle || 'Detalhes');

    var icon = make('div', 'entry-icon');
    if (section.key === 'skins' || entry.type === 'image') {
      icon.appendChild(R.buildBlockRender({ src: entry.src, alt: entry.alt, type: 'image' }));
    } else {
      icon.appendChild(R.buildItemRender({ src: entry.src, alt: entry.alt }));
    }
    card.appendChild(icon);

    var name = make('span', 'entry-name');
    name.textContent = entry.name;
    card.appendChild(name);

    var subText = entry.sub || group.code || group.type || '';
    if (subText) {
      var sub = make('span', 'entry-sub' + (entry.subClass ? ' ' + entry.subClass : ''));
      sub.textContent = subText;
      card.appendChild(sub);
    }
    return card;
  }

  R.renderSections(data, { buildEntry: buildEntry });
  R.renderCommands(data);
  R.renderInfo(data);
})(window);
