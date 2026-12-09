(function (root) {
  'use strict';

  var data = root.RUIN_DATA;
  if (!data) {
    console.error('[RuinRender] RUIN_DATA nao encontrado.');
    return;
  }

  var R = root.NexusRender;
  if (!R) {
    console.error('[RuinRender] NexusRender nao encontrado.');
    return;
  }

  var make = R.make;
  var ASSET_BASE = '../assets/ruin/';
  var BLOCK_FACES = {
    composter: { top: 'composter_top.png', front: 'composter_side.png', right: 'composter_side.png' },
    dispenser: { top: 'furnace_top.png', front: 'dispenser_front.png', right: 'furnace_side.png' },
    barrel: { top: 'barrel_top.png', front: 'barrel_side.png', right: 'barrel_side.png' },
    lodestone: { top: 'lodestone_top.png', front: 'lodestone_side.png', right: 'lodestone_side.png' }
  };

  function buildEntry(entry, group, section) {
    var card = make('div', 'entry');
    var detail = R.entryDetails(entry);
    if (detail) {
      card.setAttribute('data-more', detail);
      card.setAttribute('data-more-title', entry.obtainTitle || entry.moreTitle || 'Detalhes');
    }

    var icon = make('div', 'entry-icon');
    var isItem = section.kind === 'items' || entry.type === 'item';
    if (isItem) {
      icon.appendChild(R.buildItemRender({ src: entry.src, alt: entry.alt || entry.name }));
    } else {
      icon.appendChild(R.buildBlockRender({
        src: entry.src,
        alt: entry.alt || entry.name,
        type: entry.render === 'image' ? 'image' : '3d',
        faces: BLOCK_FACES[R.entryKey(entry)],
        assetBase: ASSET_BASE
      }));
    }
    card.appendChild(icon);

    var name = make('span', 'entry-name');
    name.textContent = entry.name;
    card.appendChild(name);

    var sub = make('span', 'entry-sub' + (entry.subClass ? ' ' + entry.subClass : ''));
    sub.textContent = entry.sub || group.code || group.type || '';
    card.appendChild(sub);

    return card;
  }

  R.renderMachineList(data, {
    buildIcon: function (machine, parts) {
      var icon = parts.icon;

      if (machine.src && machine.src.indexOf('/entities/') !== -1) {
        var entityImg = make('img');
        entityImg.src = machine.src;
        entityImg.alt = machine.alt || machine.name;
        entityImg.loading = 'lazy';
        icon.appendChild(entityImg);
      } else if (machine.src) {
        var machineEntry = { src: machine.src, alt: machine.alt, name: machine.name };
        var isItem = machine.src.indexOf('/items/') !== -1;
        var render = isItem
          ? R.buildItemRender({ src: machine.src, alt: machine.alt || machine.name })
          : R.buildBlockRender({
            src: machine.src,
            alt: machine.alt || machine.name,
            type: /lectern\.png$/i.test(machine.src) ? 'image' : '3d',
            faces: BLOCK_FACES[R.entryKey(machineEntry)],
            assetBase: ASSET_BASE
          });
        render.style.setProperty(isItem ? '--item-size' : '--block-size', '44px');
        icon.appendChild(render);
      } else {
        icon.appendChild(make('i', machine.icon));
      }
    }
  });

  R.renderSections(data, { buildEntry: buildEntry });
  R.renderCommands(data);
  R.renderInfo(data);
})(window);
