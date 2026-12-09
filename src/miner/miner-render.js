(function (root) {
  'use strict';

  var data = root.MINER_DATA;
  if (!data) {
    console.error('[MinerRender] MINER_DATA nao encontrado.');
    return;
  }

  var R = root.NexusRender;
  if (!R) {
    console.error('[MinerRender] NexusRender nao encontrado.');
    return;
  }

  var make = R.make;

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
      icon.appendChild(R.buildBlockRender({ src: entry.src, alt: entry.alt, type: entry.type || '3d' }));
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

  function renderStructures() {
    var viewer = document.getElementById('miner-structure');
    if (!viewer) return;
    viewer.setAttribute('data-structures', (data.structures || []).join(', '));
    if (data.textureDir) viewer.setAttribute('data-texture-dir', data.textureDir);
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

  renderStructures();
  R.renderSections(data, { buildEntry: buildEntry });
  R.renderCommands(data);
  R.renderInfo(data);
})(window);
