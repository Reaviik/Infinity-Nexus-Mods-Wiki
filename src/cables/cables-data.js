// Dados da wiki do Infinity Nexus Cables.
// Schema base: mod, sections (render/groups/entries), config, configCode, configFile e info.
(function (root) {
  'use strict';

  var TYPES = [
    {
      key: 'item',
      noun: 'Itens',
      title: 'Cabos de Itens',
      code: 'ITEM',
      icon: 'fas fa-box',
      color: '#FFC98A',
      unit: 'itens',
      ticks: [20, 15, 10, 5],
      amounts: [8, 16, 32, 64],
      ops: [1, 1, 1, 1],
      hops: [64, 64, 64, 64],
      desc: 'Move itens entre inventários, baús, barris e máquinas.',
      more: 'Aceita filtro por item ou tag, NBT match, lista de slots, Keep here/dest e distribuição NEAREST/RANDOM/ROUND_ROBIN. Também extrai mel de colmeias e apiários quando o toggle está ativo.'
    },
    {
      key: 'fluid',
      noun: 'Fluidos',
      title: 'Cabos de Fluidos',
      code: 'FLUID',
      icon: 'fas fa-droplet',
      color: '#9CC2FF',
      unit: 'mB',
      ticks: [20, 15, 10, 5],
      amounts: [1000, 2000, 4000, 8000],
      ops: [1, 1, 1, 1],
      hops: [64, 64, 64, 64],
      desc: 'Move fluidos entre tanques, máquinas e caldeirões.',
      more: 'Filtro por fluido ou tag, Keep here/dest, lista de slots e distribuição. Caldeirões só aceitam fluidos com balde e trabalham em incrementos de 1000 mB.'
    },
    {
      key: 'energy',
      noun: 'Energia',
      title: 'Cabos de Energia',
      code: 'ENERGY',
      icon: 'fas fa-bolt',
      color: '#FF9C9C',
      unit: 'FE',
      ticks: [20, 15, 10, 5],
      amounts: [1000, 4000, 16000, 64000],
      ops: [1, 1, 1, 1],
      hops: [64, 64, 64, 64],
      desc: 'Transfere energia (FE) entre geradores, baterias e máquinas.',
      more: 'O tier define a taxa por operação. Filtros, Keep here/dest e distribuição funcionam como nos demais canais de transferência.'
    },
    {
      key: 'redstone',
      noun: 'Redstone',
      title: 'Cabos de Redstone',
      code: 'REDSTONE',
      icon: 'fas fa-signal',
      color: '#E06060',
      unit: 'sinal',
      ticks: [20, 15, 10, 5],
      amounts: [0, 0, 0, 0],
      ops: [1, 1, 1, 1],
      hops: [64, 64, 64, 64],
      desc: 'Transporta sinal de redstone como uma rede, sem fios.',
      more: 'Funciona como sinal de rede (HIGH/LOW/IGNORED) ou canal de saída com comparadores (=, !=, >, >=, <, <=) e transformações DIRECT/NEGATE/PULSE/FLIP.'
    },
    {
      key: 'gas',
      noun: 'Gás',
      title: 'Cabos de Gás',
      code: 'GAS',
      icon: 'fas fa-flask',
      color: '#8EF0B5',
      unit: 'mB',
      ticks: [20, 15, 10, 5],
      amounts: [1000, 2000, 4000, 8000],
      ops: [1, 1, 1, 1],
      hops: [64, 64, 64, 64],
      desc: 'Move produtos químicos gasosos via Mekanism.',
      more: 'Integração opcional: sem Mekanism os cabos de gás continuam registrados, mas ficam inertes, ocultos na aba criativa e sem receita T1. Usa a capability mekanism:chemical_handler.'
    },
    {
      key: 'entity',
      noun: 'Entidade',
      title: 'Cabos de Entidade',
      code: 'ENTITY',
      icon: 'fas fa-person',
      color: '#FFA6F2',
      unit: 'entidades',
      ticks: [20, 15, 10, 5],
      amounts: [1, 2, 4, 8],
      ops: [1, 1, 1, 1],
      hops: [64, 64, 64, 64],
      desc: 'Move players, mobs, itens dropados e orbs de XP por endpoints de ar.',
      more: 'Categorias independentes (Player/Mob/Item/XP), filtro por ID/tag, grupo All/Passive/Hostile, idade All/Baby/Adult e Keep here/dest. Entidades copiáveis recebem UUID novo; players usam teleporte.'
    },
    {
      key: 'universal',
      noun: 'Universal',
      title: 'Cabos Universais',
      code: 'UNIVERSAL',
      icon: 'fas fa-cubes',
      color: '#D4A6FF',
      unit: 'canais',
      ticks: [20, 15, 10, 5],
      amounts: [0, 0, 0, 0],
      ops: [1, 1, 1, 1],
      hops: [64, 64, 64, 64],
      desc: 'Combina item, fluido, energia, redstone, gás e entidade em um só cabo.',
      more: 'Não tem seção de config própria: cada canal usa hops, ticks, transferAmount e operationsPerCycle do tipo correspondente. Timers de transferência são independentes por canal.'
    }
  ];

  function typeEntry(type) {
    var attrs = [
      { label: 'Tiers', value: 'T1 / T2 / T3 / T4' },
      { label: 'Intervalo', value: type.ticks.join(' / ') + ' ticks' }
    ];

    if (type.key === 'redstone') {
      attrs.push({ label: 'Modos', value: 'INSERT / EXTRACT / DISABLED' });
      attrs.push({ label: 'Sinal', value: '0–15 (HIGH / LOW / IGNORED)' });
      attrs.push({ label: 'Hops', value: '64 por tier' });
    } else if (type.key === 'universal') {
      attrs.push({ label: 'Canais', value: '6 (item, fluido, energia, redstone, gás, entidade)' });
      attrs.push({ label: 'Config', value: 'Por canal' });
      attrs.push({ label: 'Hops', value: '64 por canal' });
    } else {
      var amounts = type.amounts.map(function (amount) {
        if (type.key === 'entity') return amount + (amount === 1 ? ' entidade' : ' entidades');
        return amount + ' ' + type.unit;
      }).join(' / ');
      attrs.push({ label: 'Quantidade', value: amounts + ' (T1–T4)' });
      attrs.push({ label: 'Operações/ciclo', value: '1 por tier' });
      attrs.push({ label: 'Hops', value: '64 por tier' });
      if (type.key === 'entity') {
        attrs.push({ label: 'Tamanho máx.', value: '1.0×1.0 / 1.5×2.0 / 2.5×3.0 / 4.0×4.0' });
      }
    }

    var sub;
    if (type.key === 'redstone') sub = '4 tiers • rede de sinal';
    else if (type.key === 'universal') sub = '4 tiers • 6 canais';
    else if (type.key === 'entity') sub = '4 tiers • 1→8 entidades/op';
    else sub = '4 tiers • ' + type.amounts[0] + '→' + type.amounts[3] + ' ' + type.unit + '/op';

    var entryName = type.title
      .replace(/^Cabos de /, 'Cabo de ')
      .replace(/^Cabos Universais$/, 'Cabo Universal');

    return {
      name: entryName,
      id: 'infinity_nexus_cables:cable_' + type.key + '_t1',
      sub: sub,
      desc: type.desc,
      more: type.more + ' Cada card representa os quatro tiers; os valores completos por tier estão nos atributos.',
      attrs: attrs
    };
  }

  var DATA = {
    mod: {
      name: 'Infinity Nexus Cables',
      id: 'infinity_nexus_cables',
      category: 'Tecnologia',
      author: 'Reavik',
      curseId: 1755333
    },
    sections: [
      {
        key: 'blocos',
        title: 'Blocos',
        icon: 'fas fa-cube',
        kind: 'blocks',
        render: 'grid',
        desc: 'A Fachada é o único bloco adicionado pelo mod. Ela copia a aparência de outros blocos para esconder os cabos.',
        groups: [
          {
            key: 'facades',
            title: 'Fachadas',
            code: 'BLOCK',
            icon: 'fas fa-palette',
            entries: [
              {
                name: 'Fachada',
                id: 'infinity_nexus_cables:facade',
                sub: 'Facade / Cover • bloco',
                block: true,
                desc: 'Cópia cosmética da aparência de um bloco.',
                more: 'Clique com o botão direito em um bloco com a fachada vazia para copiar a aparência. Depois clique em um cabo para aplicar nas 6 faces. A fachada é 100% visual e não altera conexões, configs ou redstone.',
                attrs: [
                  { label: 'Receita', value: '4 iron nuggets + 1 glass → 4' },
                  { label: 'Cobertura', value: 'Todas as 6 faces' },
                  { label: 'Remoção', value: 'Wrench + shift + attack' }
                ]
              }
            ]
          }
        ]
      },
      {
        key: 'itens',
        title: 'Itens',
        icon: 'fas fa-gem',
        kind: 'items',
        render: 'grid',
        desc: 'Cabos e a Chave de Cabos. Cada card de cabo representa os quatro tiers; passe o mouse para ver os valores de T1 a T4.',
        groups: [
          {
            key: 'cabos',
            title: 'Cabos',
            code: 'CABOS',
            icon: 'fas fa-ethernet',
            desc: '7 tipos × 4 tiers = 28 cabos. Os valores completos de T1–T4 aparecem nos detalhes de cada card.',
            entries: TYPES.map(typeEntry)
          },
          {
            key: 'tools',
            title: 'Ferramentas',
            code: 'TOOLS',
            icon: 'fas fa-toolbox',
            entries: [
              {
                name: 'Chave de Cabos',
                id: 'infinity_nexus_cables:wrench',
                sub: 'Wrench',
                item3d: true,
                desc: 'Ferramenta de configuração das faces.',
                more: 'Shift+click desconecta/reconecta uma face ou cria/remove um endpoint de entidade no ar. Click normal alterna INSERT/EXTRACT. Shift+attack remove a fachada completa. Shift+click/attack em entidade copia o ID para o clipboard.',
                attrs: [
                  { label: 'Receita', value: '3 ferro + 2 gravetos' },
                  { label: 'Mão', value: 'Apenas main hand' },
                  { label: 'Uso', value: 'Faces, endpoints e fachadas' }
                ]
              }
            ]
          }
        ]
      }
    ],
    config: [
      { key: 'features.cauldronFluidInteraction', default: 'true', description: 'Permite que cabos de fluidos movam fluidos para dentro e fora de caldeirões (somente fluidos com balde).' },
      { key: 'features.beehiveHoneyInteraction', default: 'true', description: 'Permite que cabos de itens extraiam mel de colmeias e apiários (1 favo por nível de mel).' },
      { key: 'features.coversEnabled', default: 'true', description: 'Permite copiar blocos em fachadas e aplicá-las nos cabos; fachadas existentes continuam removíveis.' },
      { key: 'features.autoReconnectRetry', default: 'true', description: 'Recheca periodicamente faces desconectadas perto de blocos que podem ganhar capability depois.' },
      { key: 'entity.maxWidth', default: '[1.0, 1.5, 2.5, 4.0]', description: 'Largura máxima de entidade por tier.' },
      { key: 'entity.maxHeight', default: '[1.0, 2.0, 3.0, 4.0]', description: 'Altura máxima de entidade por tier.' },
      { key: 'entity.extractOnlyConnectedBlock', default: 'true', description: 'Extrai apenas entidades no bloco de ar conectado; desligue para usar o raio de scan.' },
      { key: 'entity.extractScanRadius', default: '[1, 1, 1, 1]', description: 'Raio de scan por tier quando extractOnlyConnectedBlock está desligado (1 = 3×3×3).' },
      { key: 'entity.blockedEntities', default: '[]', description: 'IDs de entidade que nunca passam pelos cabos de entidade.' },
      { key: 'entity.transferBosses', default: 'true', description: 'Permite transportar entidades do tipo boss.' },
      { key: 'entity.transferPlayers', default: 'true', description: 'Permite transportar players.' },
      { key: 'entity.transferNamed', default: 'true', description: 'Permite transportar entidades com nome personalizado.' },
      { key: 'rendering.renderCableUnderFacade', default: 'true', description: 'Desenha o modelo do cabo sob qualquer fachada (client).' }
    ],
    configFile: 'config/infinity_nexus_cables-common.toml',
    configCode: [
      '# Settings for item cables. Arrays are indexed by tier: [T1, T2, T3, T4].',
      '[item]',
      '\thops = [64, 64, 64, 64]',
      '\tticks = [20, 15, 10, 5]',
      '\ttransferAmount = [8, 16, 32, 64]',
      '\toperationsPerCycle = [1, 1, 1, 1]',
      '',
      '[fluid]',
      '\thops = [64, 64, 64, 64]',
      '\tticks = [20, 15, 10, 5]',
      '\ttransferAmount = [1000, 2000, 4000, 8000]',
      '\toperationsPerCycle = [1, 1, 1, 1]',
      '',
      '[energy]',
      '\thops = [64, 64, 64, 64]',
      '\tticks = [20, 15, 10, 5]',
      '\ttransferAmount = [1000, 4000, 16000, 64000]',
      '\toperationsPerCycle = [1, 1, 1, 1]',
      '',
      '[redstone]',
      '\thops = [64, 64, 64, 64]',
      '\tticks = [20, 15, 10, 5]',
      '',
      '[gas]',
      '\thops = [64, 64, 64, 64]',
      '\tticks = [20, 15, 10, 5]',
      '\ttransferAmount = [1000, 2000, 4000, 8000]',
      '\toperationsPerCycle = [1, 1, 1, 1]',
      '',
      '[entity]',
      '\thops = [64, 64, 64, 64]',
      '\tticks = [20, 15, 10, 5]',
      '\ttransferAmount = [1, 2, 4, 8]',
      '\toperationsPerCycle = [1, 1, 1, 1]',
      '\tmaxWidth = [1.0, 1.5, 2.5, 4.0]',
      '\tmaxHeight = [1.0, 2.0, 3.0, 4.0]',
      '\textractScanRadius = [1, 1, 1, 1]',
      '\tblockedEntities = []',
      '\ttransferBosses = true',
      '\ttransferPlayers = true',
      '\ttransferNamed = true',
      '\textractOnlyConnectedBlock = true',
      '',
      '[features]',
      '\tcauldronFluidInteraction = true',
      '\tbeehiveHoneyInteraction = true',
      '\tcoversEnabled = true',
      '\tautoReconnectRetry = true'
    ].join('\n'),
    info: [
      { label: 'Nome', value: 'Infinity Nexus Cables', icon: 'fas fa-tag' },
      { label: 'ID', value: 'infinity_nexus_cables', icon: 'fas fa-barcode' },
      { label: 'Categoria', value: 'Tecnologia', icon: 'fas fa-gem' },
      { label: 'Autor', value: 'Reavik', icon: 'fas fa-user' },
      {
        label: 'Versões',
        icon: 'fas fa-code-branch',
        badge: 'versions',
        badgeAlt: 'Versões disponíveis do mod'
      },
      {
        label: 'Downloads',
        icon: 'fas fa-download',
        badge: 'downloads',
        badgeAlt: 'Total de downloads do mod'
      }
    ]
  };

  root.CABLES_DATA = DATA;
})(typeof window !== 'undefined' ? window : globalThis);
