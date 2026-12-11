(function (root) {
  'use strict';

  var data = root.INFINITY_DATA;
  if (!data) {
    console.error('[InfinityRender] INFINITY_DATA nao encontrado.');
    return;
  }

  var R = root.NexusRender;
  if (!R) {
    console.error('[InfinityRender] NexusRender nao encontrado.');
    return;
  }

  var make = R.make;

  // Texturas por face (topo/frente/lado) das máquinas em cubo, no nível Redstone (0).
  var ASSET_BASE = '../assets/infinity/';
  var MACHINE_FACES = {
    assembler: { top: 'faces/assembler_top_0.png', front: 'faces/assembler_front_0.png', right: 'faces/machine_side_0.png' },
    crusher: { top: 'faces/crusher_top_0.png', front: 'faces/crusher_front_0.png', right: 'faces/machine_side_0.png' },
    press: { top: 'faces/press_top_0.png', front: 'faces/press_front_0.png', right: 'faces/machine_side_0.png' },
    smeltery: { top: 'faces/smeltery_top_0.png', front: 'faces/smeltery_front_0.png', right: 'faces/machine_side_0.png' },
    squeezer: { top: 'faces/squeezer_top_0.png', front: 'faces/squeezer_front_0.png', right: 'faces/machine_side_0.png' },
    recycler: { top: 'faces/recycler_top_0.png', front: 'faces/recycler_front_0.png', right: 'faces/machine_side_0.png' },
    generator: { top: 'faces/generator_top_0.png', front: 'faces/generator_front_0.png', right: 'faces/machine_side_0.png' },
    matter_condenser: { top: 'faces/condenser_top_0.png', front: 'faces/condenser_front_0.png', right: 'faces/machine_side_0.png' },
    placer: { top: 'faces/placer_top_0.png', front: 'faces/placer_front_0.png', right: 'faces/machine_side_0.png' },
    mob_crusher: { top: 'faces/mob_crusher_top_0.png', front: 'faces/machine_side_0.png', right: 'faces/machine_side_0.png' },
    battery: { top: 'faces/battery_top.png', front: 'faces/battery_side_0.png', right: 'faces/battery_side_0.png' },
    solar: { top: 'faces/solar_top.png', front: 'faces/solar_side.png', right: 'faces/solar_side.png' }
  };

  function buildMachineIcon(machine, parts) {
    var faces = MACHINE_FACES[machine.id];
    if (faces) {
      parts.icon.appendChild(R.buildBlockRender({
        faces: faces,
        assetBase: ASSET_BASE,
        alt: machine.alt || machine.name,
        animate: false
      }));
      return;
    }
    if (!machine.src) {
      parts.icon.appendChild(make('i', machine.icon));
      return;
    }
    if (machine.flat) {
      var img = make('img');
      img.src = machine.src;
      img.alt = machine.alt || machine.name;
      img.addEventListener('error', function () {
        img.remove();
        parts.icon.appendChild(make('i', machine.icon));
      });
      parts.icon.appendChild(img);
      return;
    }
    parts.icon.appendChild(R.buildBlockRender({
      src: machine.src,
      alt: machine.alt || machine.name,
      type: '3d'
    }));
  }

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

  R.renderMachineList(data, {
    buildIcon: buildMachineIcon
  });

  R.renderSections(data, { buildEntry: buildEntry });
  R.renderCommands(data);
  R.renderInfo(data);
})(window);
