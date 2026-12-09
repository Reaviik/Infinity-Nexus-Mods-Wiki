(function (root) {
  'use strict';

  var data = root.GREENHOUSE_DATA;
  if (!data) {
    console.error('[GreenhouseRender] GREENHOUSE_DATA nao encontrado.');
    return;
  }

  var R = root.NexusRender;
  if (!R) {
    console.error('[GreenhouseRender] NexusRender nao encontrado.');
    return;
  }

  var make = R.make;
  var ASSET_BASE = '../assets/greenhouse/';

  function buildEntry(entry, group, section) {
    var card = make('div', 'entry');
    var details = R.entryDetails(entry);
    if (details) card.setAttribute('data-more', details);
    card.setAttribute('data-more-title', entry.obtainTitle || entry.moreTitle || 'Detalhes');

    var icon = make('div', 'entry-icon');
    var isItem = section.kind === 'items' || entry.type === 'item';
    if (isItem) {
      icon.appendChild(R.buildItemRender({ src: entry.src, alt: entry.alt }));
    } else {
      icon.appendChild(R.buildBlockRender({
        src: entry.src,
        alt: entry.alt,
        type: entry.type || '3d',
        faces: entry.faces,
        assetBase: entry.assetBase || ASSET_BASE
      }));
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

  R.renderMachineList(data, {
    buildIcon: function (machine, parts) {
      parts.icon.appendChild(make('i', machine.icon));
      if (machine.src) {
        var img = make('img');
        img.src = machine.src;
        img.alt = machine.alt || machine.name;
        img.addEventListener('error', function () { img.remove(); });
        parts.icon.appendChild(img);
      }
    }
  });

  R.renderSections(data, { buildEntry: buildEntry });
  R.renderCommands(data);
  R.renderInfo(data);
})(window);
