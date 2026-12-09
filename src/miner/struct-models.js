(function (root) {
  'use strict';

  var script = document.currentScript;
  var base = script && script.src ? new URL('.', script.src) : new URL('.', root.location.href);

  function asset(path) {
    return new URL(path, base).href;
  }

  root.STRUCT_MODELS = root.STRUCT_MODELS || {};

  // Registra um bloco com modelo custom (sprite sheet de 6 faces).
  // model = { src, cols, rows, order, region }
  //   src    -> caminho do PNG
  //   cols   -> colunas do sprite sheet
  //   rows   -> linhas do sprite sheet
  //   order  -> ordem dos frames (padrao: top, bottom, north, south, east, west)
  //   region -> [x, y, w, h] opcional para ignorar padding transparente
  root.registerStructModel = function (id, model) {
    root.STRUCT_MODELS[id] = model;
  };

  root.registerStructModel('infinity_nexus_miner:miner', {
    src: asset('../assets/miner/blocks/miner_faces.png'),
    cols: 3,
    rows: 2
  });

  root.registerStructModel('infinity_nexus_miner:compact_miner', {
    src: asset('../assets/miner/blocks/compact_miner_miner_faces.png'),
    cols: 3,
    rows: 2,
    region: [0, 0, 96, 64]
  });
})(window);
