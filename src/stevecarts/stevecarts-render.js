// Renderiza a pagina do Steve's Carts a partir dos dados em stevecarts-data.js.
(function (root) {
  'use strict';

  var ASSET_BASE = '../assets/stevecarts/';
  var IMAGE_OVERRIDES = {
    cart: 'items/modular_cart_icon.png',
    steves_arcade: 'items/steves_arcade_icon.png',
    junction_rail: 'blocks/junction_rail.png',
    advanced_detector_rail: 'blocks/advanced_detector_rail.png',
    batteries_upgrade: 'blocks/batteries_upgrade_icon.png',
    power_crystal_upgrade: 'blocks/power_crystal_upgrade_icon.png',
    module_knowledge_upgrade: 'blocks/module_knowledge_upgrade_icon.png',
    industrial_espionage_upgrade: 'blocks/industrial_espionage_upgrade_icon.png',
    experienced_assembler_upgrade: 'blocks/experienced_assembler_upgrade_icon.png',
    new_era_upgrade: 'blocks/new_era_upgrade_icon.png',
    co2_friendly_upgrade: 'blocks/co2_friendly_upgrade_icon.png',
    generic_engine_upgrade: 'blocks/generic_engine_upgrade_icon.png',
    module_input_upgrade: 'blocks/module_input_upgrade_icon.png',
    production_input_upgrade: 'blocks/production_input_upgrade_icon.png',
    cart_deployer_upgrade: 'blocks/cart_deployer_upgrade_icon.png',
    cart_modifier_upgrade: 'blocks/cart_modifier_upgrade_icon.png',
    cart_crane_upgrade: 'blocks/cart_crane_upgrade_icon.png',
    redstone_control_upgrade: 'blocks/redstone_control_upgrade_icon.png',
    creative_mode_upgrade: 'blocks/creative_mode_upgrade_icon.png',
    quick_demolisher_upgrade: 'blocks/quick_demolisher_upgrade_icon.png',
    entropy_upgrade: 'blocks/entropy_upgrade_icon.png',
    manager_bridge_upgrade: 'blocks/manager_bridge_upgrade_icon.png',
    thermal_engine_upgrade: 'blocks/thermal_engine_upgrade_icon.png',
    solar_panel_upgrade: 'blocks/solar_panel_upgrade_icon.png'
  };

  // Blocos com faces separadas em PNG: viram um cubo isometrico 3D.
  // Trilhos ficam de fora (usam a imagem plana); metais usam a mesma textura nas 3 faces.
  var BLOCK_FACES = {
    cart_assembler: { top: 'cart_assembler_top.png', front: 'cart_assembler_side_1.png', right: 'cart_assembler_side_1.png' },
    cargo_manager: { top: 'cargo_manager_top.png', front: 'cargo_manager_blue.png', right: 'cargo_manager_red.png' },
    fluid_manager: { top: 'fluid_manager_top.png', front: 'fluid_manager_blue.png', right: 'fluid_manager_red.png' },
    external_distributor: { top: 'cargo_distributor_orange.png', front: 'cargo_distributor_blue.png', right: 'cargo_distributor_red.png' },
    module_toggler: { top: 'module_toggler_top.png', front: 'module_toggler_side.png', right: 'module_toggler_side.png' },
    detector_manager: { top: 'detector_manager_top.png', front: 'detector_manager_blue.png', right: 'detector_manager_red.png' },
    detector_unit: { top: 'detector_manager_bot.png', front: 'detector_unit_blue.png', right: 'detector_unit_red.png' },
    detector_station: { top: 'detector_station_top.png', front: 'detector_station_blue.png', right: 'detector_station_red.png' },
    detector_junction: { top: 'detector_junction_top.png', front: 'detector_junction_blue.png', right: 'detector_junction_red.png' },
    detector_redstone_unit: { top: 'detector_redstone_bot.png', front: 'detector_redstone_blue.png', right: 'detector_redstone_red.png' },
    reinforced_metal_block: { top: 'reinforced_metal_block.png', front: 'reinforced_metal_block.png', right: 'reinforced_metal_block.png' },
    galgadorian_block: { top: 'galgadorian_block.png', front: 'galgadorian_block.png', right: 'galgadorian_block.png' },
    enhanced_galgadorian_block: { top: 'enhanced_galgadorian_block.png', front: 'enhanced_galgadorian_block.png', right: 'enhanced_galgadorian_block.png' }
  };

  function imagePath(id) {
    var key = R.entryKeyFromId(id);
    return ASSET_BASE + (IMAGE_OVERRIDES[key] || ('items/' + key + '.png'));
  }

  function isItemKey(key) {
    return /_upgrade$/.test(key) || key === 'junction_rail' || key === 'advanced_detector_rail';
  }

  function make(tag, className) {
    return R.make(tag, className);
  }

  function buildEntry(entry, group, section) {
    var card = make('div', 'entry');
    card.setAttribute('data-more', R.entryDetails(entry));
    card.setAttribute('data-more-title', entry.detailsTitle || 'Detalhes');

    var icon = make('div', 'entry-icon');
    var key = R.entryKeyFromId(entry.id);
    var faces = BLOCK_FACES[key];
    if (faces) {
      icon.appendChild(R.buildBlockRender({
        faces: faces,
        assetBase: ASSET_BASE,
        alt: entry.name,
        animate: false
      }));
    } else if (section.kind !== 'blocks' || isItemKey(key)) {
      icon.appendChild(R.buildItemRender({
        src: imagePath(entry.id),
        alt: entry.name,
        animate: false
      }));
    } else {
      var img = make('img');
      img.src = imagePath(entry.id);
      img.alt = entry.name;
      img.loading = 'lazy';
      img.addEventListener('error', function () {
        img.remove();
        icon.appendChild(make('i', group.icon || 'fas fa-cube'));
      });
      icon.appendChild(img);
    }
    card.appendChild(icon);

    var name = make('span', 'entry-name');
    name.textContent = entry.name;
    card.appendChild(name);

    var sub = make('span', 'entry-sub');
    sub.textContent = group.code || group.type || '';
    card.appendChild(sub);

    return card;
  }

  function buildMachine(entry, section) {
    var subText = entry.sub || entry.desc || section.kind || '';
    var parts = R.createMachine(entry, subText);
    var icon = parts.icon;

    var key = R.entryKeyFromId(entry.id);
    var faces = BLOCK_FACES[key];
    if (faces) {
      icon.appendChild(R.buildBlockRender({
        faces: faces,
        assetBase: ASSET_BASE,
        alt: entry.name,
        animate: false
      }));
    } else if (isItemKey(key)) {
      icon.appendChild(R.buildItemRender({
        src: imagePath(entry.id),
        alt: entry.name,
        animate: false
      }));
    } else {
      var img = make('img');
      img.src = imagePath(entry.id);
      img.alt = entry.name;
      img.loading = 'lazy';
      img.addEventListener('error', function () {
        img.remove();
        icon.appendChild(make('i', section.icon || 'fas fa-industry'));
      });
      icon.appendChild(img);
    }

    var body = make('div', 'machine-body');
    if (entry.desc) {
      var desc = make('p');
      desc.textContent = entry.desc;
      body.appendChild(desc);
    }
    if (entry.attrs && entry.attrs.length) {
      var list = make('ul');
      entry.attrs.forEach(function (attr) {
        var item = make('li');
        var label = make('strong');
        label.textContent = attr.label + ': ';
        item.appendChild(label);
        item.appendChild(document.createTextNode(attr.value));
        list.appendChild(item);
      });
      body.appendChild(list);
    }
    if (entry.details) {
      var detailsText = make('p');
      detailsText.textContent = entry.details;
      body.appendChild(detailsText);
    }
    var idLine = make('p');
    var idLabel = make('strong');
    idLabel.textContent = 'ID: ';
    idLine.appendChild(idLabel);
    var idCode = make('code');
    idCode.textContent = entry.id;
    idLine.appendChild(idCode);
    body.appendChild(idLine);
    parts.details.appendChild(body);

    return parts.details;
  }

  function init() {
    R.renderSections(data, { buildEntry: buildEntry, buildMachine: buildMachine });
    R.renderInfo(data);
  }

  if (typeof document === 'undefined') return;

  var R = root.NexusRender;
  if (!R) {
    console.error("[SteveCartsRender] NexusRender nao encontrado.");
    return;
  }

  var data = root.STEVECARTS_DATA || { sections: [], info: [] };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
