(function (root) {
  "use strict";

  var ITEM = "../assets/infinity/items/";
  var BLOCK = "../assets/infinity/blocks/";

  function item(name, id, file, sub, obtain, attrs) {
    return {
      name: name,
      id: "infinity_nexus_mod:" + id,
      src: ITEM + file + ".png",
      alt: name,
      type: "item",
      sub: sub,
      obtain: obtain || "",
      attrs: attrs || []
    };
  }

  function block(name, id, file, sub, obtain, attrs) {
    return {
      name: name,
      id: "infinity_nexus_mod:" + id,
      src: BLOCK + file + ".png",
      alt: name,
      type: "3d",
      sub: sub,
      obtain: obtain || "",
      attrs: attrs || []
    };
  }

  var metals = [
    { id: "copper", name: "Cobre" },
    { id: "lead", name: "Chumbo" },
    { id: "tin", name: "Estanho" },
    { id: "iron", name: "Ferro" },
    { id: "gold", name: "Ouro" },
    { id: "silver", name: "Prata" },
    { id: "nickel", name: "Níquel" },
    { id: "zinc", name: "Zinco" },
    { id: "brass", name: "Latão" },
    { id: "bronze", name: "Bronze" },
    { id: "aluminum", name: "Alumínio" },
    { id: "steel", name: "Aço" },
    { id: "industrial", name: "Industrial" },
    { id: "infinity", name: "Infinity" }
  ];

  function metalLabel(prefix, metal) {
    if (metal.id === "industrial") return prefix + " Industrial";
    return prefix + " de " + metal.name;
  }

  var wires = metals.map(function (metal) {
    return item(metalLabel("Arame", metal), metal.id + "_wire", metal.id + "_wire", "Arame", "Produzido na Fabricadora ou na Prensa a partir do lingote ou da chapa.");
  });

  var screws = metals.map(function (metal) {
    return item(metalLabel("Parafuso", metal), metal.id + "_screw", metal.id + "_screw", "Parafuso", "Produzido na Fabricadora a partir de arame, vareta ou chapa.");
  });

  var rods = metals.map(function (metal) {
    return item(metalLabel("Vareta", metal), metal.id + "_rod", metal.id + "_rod", "Vareta", "Produzida na Fabricadora ou na Prensa.");
  });

  var sheets = [
    { id: "copper", name: "Cobre" },
    { id: "lead", name: "Chumbo" },
    { id: "tin", name: "Estanho" },
    { id: "iron", name: "Ferro" },
    { id: "gold", name: "Ouro" },
    { id: "silver", name: "Prata" },
    { id: "nickel", name: "Níquel" },
    { id: "zinc", name: "Zinco" },
    { id: "brass", name: "Latão" },
    { id: "bronze", name: "Bronze" },
    { id: "aluminum", name: "Alumínio" },
    { id: "steel", name: "Aço" },
    { id: "industrial", name: "Industrial" },
    { id: "infinity", name: "Infinity" }
  ].map(function (metal) {
    return item(metalLabel("Chapa", metal), metal.id + "_sheet", metal.id + "_sheet", "Chapa", "Produzida na Prensa ou na Fabricadora.");
  });

  sheets.push(item("Grade de Irídio", "iridium_mesh", "iridium_mesh", "Chapa", "Produzida com irídio; usada em componentes de alto tier."));

  var ingots = [
    { id: "infinium_stellarum_ingot", name: "Infinium Stellarum" },
    { id: "infinity_ingot", name: "Infinity" },
    { id: "lead_ingot", name: "Chumbo" },
    { id: "aluminum_ingot", name: "Alumínio" },
    { id: "nickel_ingot", name: "Níquel" },
    { id: "zinc_ingot", name: "Zinco" },
    { id: "silver_ingot", name: "Prata" },
    { id: "tin_ingot", name: "Estanho" },
    { id: "invar_ingot", name: "Invar" },
    { id: "uranium_ingot", name: "Urânio" },
    { id: "brass_ingot", name: "Latão" },
    { id: "bronze_ingot", name: "Bronze" },
    { id: "steel_ingot", name: "Aço" },
    { id: "graphite_ingot", name: "Grafite" },
    { id: "iridium_ingot", name: "Irídio" }
  ].map(function (metal) {
    return item("Lingote de " + metal.name, metal.id, metal.id, "Lingote", "Produzido no Smeltery ou na Fabricadora.");
  });

  var nuggets = [
    { id: "infinity_nugget", name: "Infinity" },
    { id: "lead_nugget", name: "Chumbo" },
    { id: "aluminum_nugget", name: "Alumínio" },
    { id: "nickel_nugget", name: "Níquel" },
    { id: "zinc_nugget", name: "Zinco" },
    { id: "silver_nugget", name: "Prata" },
    { id: "tin_nugget", name: "Estanho" },
    { id: "invar_nugget", name: "Invar" },
    { id: "uranium_nugget", name: "Urânio" },
    { id: "brass_nugget", name: "Latão" },
    { id: "bronze_nugget", name: "Bronze" },
    { id: "steel_nugget", name: "Aço" }
  ].map(function (metal) {
    return item("Pepita de " + metal.name, metal.id, metal.id, "Pepita", "Obtida ao processar lingotes ou pelo Triturador.");
  });

  var dusts = [
    { id: "infinity_dust", name: "Infinity" },
    { id: "copper_dust", name: "Cobre" },
    { id: "iron_dust", name: "Ferro" },
    { id: "gold_dust", name: "Ouro" },
    { id: "lead_dust", name: "Chumbo" },
    { id: "aluminum_dust", name: "Alumínio" },
    { id: "nickel_dust", name: "Níquel" },
    { id: "zinc_dust", name: "Zinco" },
    { id: "silver_dust", name: "Prata" },
    { id: "tin_dust", name: "Estanho" },
    { id: "invar_dust", name: "Invar" },
    { id: "uranium_dust", name: "Urânio" },
    { id: "brass_dust", name: "Latão" },
    { id: "bronze_dust", name: "Bronze" },
    { id: "steel_dust", name: "Aço" }
  ].map(function (metal) {
    return item("Pó de " + metal.name, metal.id, metal.id, "Pó", "Produzido no Triturador ou na Fabricadora.");
  });

  dusts.push(item("Grafite em Pó", "graphite_dust", "graphite_dust", "Pó", "Produzido no Triturador ou na Fabricadora."));
  dusts.push(item("Pó de Diamante", "diamond_dust", "diamond_dust", "Pó", "Produzido no Triturador."));

  var raws = [
    { id: "raw_infinity", name: "Infinity" },
    { id: "raw_lead", name: "Chumbo" },
    { id: "raw_aluminum", name: "Alumínio" },
    { id: "raw_nickel", name: "Níquel" },
    { id: "raw_zinc", name: "Zinco" },
    { id: "raw_silver", name: "Prata" },
    { id: "raw_tin", name: "Estanho" },
    { id: "raw_uranium", name: "Urânio" }
  ].map(function (metal) {
    return item(metal.name + " Bruto", metal.id, metal.id, "Bruto", "Obtido ao minerar o minério correspondente.");
  });

  var casts = [
    item("Forma de Ingot de Ouro", "gold_ingot_cast", "gold_ingot_cast", "Forma", "Criada na mesa de trabalho e usada em fundição."),
    item("Forma de Arame de Ouro", "gold_wire_cast", "gold_wire_cast", "Forma", "Criada na mesa de trabalho e usada em fundição."),
    item("Forma de Parafuso de Ouro", "gold_screw_cast", "gold_screw_cast", "Forma", "Criada na mesa de trabalho e usada em fundição."),
    item("Forma de Vareta de Ouro", "gold_rod_cast", "gold_rod_cast", "Forma", "Criada na mesa de trabalho e usada em fundição."),
    item("Forma de Chapa de Ouro", "gold_sheet_cast", "gold_sheet_cast", "Forma", "Criada na mesa de trabalho e usada em fundição."),
    item("Forma de Grade de Infinity", "infinity_mesh_cast", "infinity_mesh_cast", "Forma", "Criada na mesa de trabalho e usada em fundição.")
  ];

  var clayModels = [
    item("Modelo de Argila de Arame", "wire_clay_model", "wire_clay_model", "Modelo", "Modelado com argila; endurecido para virar forma."),
    item("Modelo de Argila de Parafuso", "screw_clay_model", "screw_clay_model", "Modelo", "Modelado com argila; endurecido para virar forma."),
    item("Modelo de Argila de Vareta", "rod_clay_model", "rod_clay_model", "Modelo", "Modelado com argila; endurecido para virar forma."),
    item("Modelo de Argila de Chapa", "sheet_clay_model", "sheet_clay_model", "Modelo", "Modelado com argila; endurecido para virar forma."),
    item("Modelo de Argila de Arame Bruto", "raw_wire_clay_model", "raw_wire_clay_model", "Modelo", "Modelo inicial usado para criar a forma de arame."),
    item("Modelo de Argila de Parafuso Bruto", "raw_screw_clay_model", "raw_screw_clay_model", "Modelo", "Modelo inicial usado para criar a forma de parafuso."),
    item("Modelo de Argila de Vareta Bruta", "raw_rod_clay_model", "raw_rod_clay_model", "Modelo", "Modelo inicial usado para criar a forma de vareta."),
    item("Modelo de Argila de Chapa Bruta", "raw_sheet_clay_model", "raw_sheet_clay_model", "Modelo", "Modelo inicial usado para criar a forma de chapa.")
  ];

  var orbs = [];
  var orbTypes = [
    {
      id: "t",
      name: "Criatividade",
      icon: "fas fa-wand-magic-sparkles",
      attrs: [
        "Clique direito abre o menu de estruturas.",
        "Shift + clique direito copia/cola a estrutura selecionada.",
        "Limite 16×16×16 (4.096 blocos) no estágio 0; 64×64×64 no estágio 1; 256×256×256 no estágio 2."
      ]
    },
    {
      id: "d",
      name: "Decoração",
      icon: "fas fa-palette",
      attrs: [
        "Substitui blocos expostos usando o bloco na mão secundária.",
        "Alcance de 32, 64 ou 128 blocos conforme o estágio.",
        "Não substitui blocos que não sejam do mesmo tipo."
      ]
    },
    {
      id: "n",
      name: "Tecnologia",
      icon: "fas fa-location-crosshairs",
      attrs: [
        "Shift + clique salva a localização.",
        "Mão principal teleporta para o ponto salvo; mão secundária retorna ao ponto anterior.",
        "Estágio 2 também teleporta entidades."
      ]
    },
    {
      id: "s",
      name: "Recurso",
      icon: "fas fa-gem",
      attrs: [
        "Shift + uso no chão consome o orbe e traz os minérios do raio para a superfície.",
        "Alcance de 5, 10 ou 15 blocos conforme o estágio.",
        "Funciona no mundo de exploração, no Nether e no End."
      ]
    },
    {
      id: "w",
      name: "Mágica",
      icon: "fas fa-hat-wizard",
      attrs: [
        "Clique direito em bloco transforma o bloco.",
        "Shift + clique direito no ar fertiliza plantas na área.",
        "Clique direito em mob converte o mob; alcance de 4, 8 ou 16 blocos."
      ]
    },
    {
      id: "e",
      name: "Exploração",
      icon: "fas fa-feather",
      attrs: [
        "Shift + uso consome o orbe.",
        "Concede voo por Levitação, Visão Noturna, Brilho e Velocidade II.",
        "Duração de 10, 20 ou 30 minutos conforme o estágio."
      ]
    }
  ];

  orbTypes.forEach(function (type) {
    [
      { suffix: "", label: "Estágio 0", stage: 0 },
      { suffix: "_basic", label: "Estágio 1", stage: 1 },
      { suffix: "_advanced", label: "Estágio 2", stage: 2 }
    ].forEach(function (tier) {
      var name = "Orbe de " + type.name + (tier.stage === 0 ? "" : (tier.stage === 1 ? " Básico" : " Avançado"));
      var id = "voxel_" + type.id + tier.suffix;
      orbs.push(item(name, id, id, tier.label, "Obtido pela progressão do Cubo de Voxel e usado com Shift + botão direito.", type.attrs));
    });
  });

  var carbonArmorAttrs = [
    "Durabilidade 1.500.",
    "Armadura 4 (elmo), 6 (peitoral), 8 (perneiras) e 3 (botas).",
    "Toughness 2 e knockback resistance 0,1.",
    "Set completo: 50% de redução de dano; 200% do dano recebido vira consumo de durabilidade."
  ];

  var infinityArmorAttrs = [
    "Durabilidade 1 (inquebrável).",
    "Armadura 15 (elmo), 25 (peitoral), 20 (perneiras) e 13 (botas); total 73.",
    "Toughness 4 e knockback resistance 8.",
    "Set completo concede voo; tooltip cita Regeneração e Absorção."
  ];

  var imperialArmorAttrs = [
    "Durabilidade 1 (inquebrável).",
    "Armadura 0 nos itens; valor de corpo 1.000.000.",
    "Toughness 4 e knockback resistance 8.",
    "Modelo customizado de alto tier."
  ];

  var data = {
    mod: {
      name: "Infinity Nexus Mod",
      id: "infinity_nexus_mod",
      category: "Principal",
      author: "Reavik",
      curseId: 909962
    },
    prints: [
      {
        src: "../assets/infinity/prints/screenshot_4.png",
        alt: "Sala de exposição com máquinas, itens, orbes e equipamentos",
        caption: "Vitrine do mod: máquinas, itens, orbes, pedestais e equipamentos em exposição."
      },
      {
        src: "../assets/infinity/prints/2023-09-24_00 (1).png",
        alt: "Armas, ferramentas e armaduras exibidas em item frames e suportes",
        caption: "Equipamentos por tier: espadas, picaretas, machados e pás em item frames, com armaduras em stands."
      },
      {
        src: "../assets/infinity/prints/2023-09-24_00.png",
        alt: "Estruturas de máquina coloridas, gemas e blocos de minério",
        caption: "Estruturas de máquina (casings) coloridas, gemas em item frames e blocos de minério/matéria."
      },
      {
        src: "../assets/infinity/prints/2024-01-02_15.png",
        alt: "Fileira com estruturas de máquina de diferentes materiais",
        caption: "Estruturas de máquina (casings) lado a lado, em diferentes materiais e tiers."
      },
      {
        src: "../assets/infinity/prints/2025-10-05_09-12-34-png.png",
        alt: "Interface do Cubo de Voxel com efeito de voo ativo",
        caption: "Cubo de Voxel: seleção dos seis orbes e efeito ativo de voo (Levitation Fly)."
      },
      {
        src: "../assets/infinity/prints/2025-10-05_09-14-27-png.png",
        alt: "Orbe de Mágica fertilizando uma plantação",
        caption: "Orbe de Mágica: Shift + clique direito fertiliza as plantas da área (27 plantas no exemplo)."
      },
      {
        src: "../assets/infinity/prints/screenshot_10.png",
        alt: "Vista geral de uma base com portal e estruturas multibloco",
        caption: "Base de exemplo com Portal de Exploração, estruturas multibloco e máquinas."
      },
      {
        src: "../assets/infinity/prints/screenshot_5.png",
        alt: "Estrutura multibloco e área de automação no mundo",
        caption: "Estrutura multibloco em funcionamento, com farms e automação ao redor."
      }
    ],
    sections: [
      {
        key: "blocos",
        title: "Blocos",
        icon: "fas fa-cubes",
        kind: "blocks",
        render: "grid",
        desc: "Estruturas, blocos de armazenamento, minérios, utilitários, decoração e os nove blocos de fluido do mod. Passe o mouse sobre um card para ver o ID e os detalhes.",
        groups: [
          {
            key: "casings",
            title: "Estruturas de Máquina",
            code: "CASING",
            type: "ESTRUTURA",
            icon: "fas fa-border-all",
            desc: "As 12 estruturas usadas para montar máquinas e multiblocos.",
            entries: [
              block("Estrutura de Alumínio", "aluminum_machine_casing", "aluminum_machine_casing", "Casing", "Craftada com chapas de alumínio e componentes."),
              block("Estrutura de Latão", "brass_machine_casing", "brass_machine_casing", "Casing", "Craftada com chapas de latão e componentes."),
              block("Estrutura de Bronze", "bronze_machine_casing", "bronze_machine_casing", "Casing", "Craftada com chapas de bronze e componentes."),
              block("Estrutura de Vidro", "glass_machine_casing", "glass_machine_casing", "Casing", "Craftada com vidro e componentes."),
              block("Estrutura Industrial", "industrial_machine_casing", "industrial_machine_casing", "Casing", "Craftada com chapas industriais e componentes."),
              block("Estrutura de Infinity", "infinity_machine_casing", "infinity_machine_casing", "Casing", "Craftada com materiais de Infinity."),
              block("Estrutura de Chumbo", "lead_machine_casing", "lead_machine_casing", "Casing", "Craftada com chapas de chumbo e componentes."),
              block("Estrutura de Níquel", "nickel_machine_casing", "nickel_machine_casing", "Casing", "Craftada com chapas de níquel e componentes."),
              block("Estrutura de Plástico", "plastic_machine_casing", "plastic_machine_casing", "Casing", "Craftada com plástico biodegradável e componentes."),
              block("Estrutura de Prata", "silver_machine_casing", "silver_machine_casing", "Casing", "Craftada com chapas de prata e componentes."),
              block("Estrutura de Aço", "steel_machine_casing", "steel_machine_casing", "Casing", "Craftada com chapas de aço e componentes."),
              block("Estrutura de Estanho", "tin_machine_casing", "tin_machine_casing", "Casing", "Craftada com chapas de estanho e componentes.")
            ]
          },
          {
            key: "armazenamento",
            title: "Blocos de Armazenamento",
            code: "BLOCO",
            type: "BLOCO",
            icon: "fas fa-cube",
            desc: "Blocos compactos de metais e materiais.",
            entries: [
              block("Bloco de Estellarium", "infinium_stellarum_block", "infinium_stellarum_block", "Armazenamento", "Craftado com 9 lingotes de Infinium Stellarum."),
              block("Bloco de Infinity", "infinity_block", "infinity_block", "Armazenamento", "Craftado com 9 lingotes de Infinity."),
              block("Bloco de Chumbo", "lead_block", "lead_block", "Armazenamento", "Craftado com 9 lingotes de chumbo."),
              block("Bloco de Alumínio", "aluminum_block", "aluminum_block", "Armazenamento", "Craftado com 9 lingotes de alumínio."),
              block("Bloco de Níquel", "nickel_block", "nickel_block", "Armazenamento", "Craftado com 9 lingotes de níquel."),
              block("Bloco de Zinco", "zinc_block", "zinc_block", "Armazenamento", "Craftado com 9 lingotes de zinco."),
              block("Bloco de Prata", "silver_block", "silver_block", "Armazenamento", "Craftado com 9 lingotes de prata."),
              block("Bloco de Estanho", "tin_block", "tin_block", "Armazenamento", "Craftado com 9 lingotes de estanho."),
              block("Bloco de Latão", "brass_block", "brass_block", "Armazenamento", "Craftado com 9 lingotes de latão."),
              block("Bloco de Bronze", "bronze_block", "bronze_block", "Armazenamento", "Craftado com 9 lingotes de bronze."),
              block("Bloco de Aço", "steel_block", "steel_block", "Armazenamento", "Craftado com 9 lingotes de aço."),
              block("Bloco de Urânio", "uranium_block", "uranium_block", "Armazenamento", "Craftado com 9 lingotes de urânio."),
              block("Bloco de Invar", "invar_block", "invar_block", "Armazenamento", "Craftado com 9 lingotes de invar.")
            ]
          },
          {
            key: "brutos",
            title: "Blocos Brutos",
            code: "BLOCO",
            type: "BLOCO",
            icon: "fas fa-cubes-stacked",
            desc: "Blocos compactos de minério bruto.",
            entries: [
              block("Bloco de Infinity Cru", "raw_infinity_block", "raw_infinity_block", "Bruto", "Craftado com 9 Infinity Bruto."),
              block("Bloco de Chumbo Cru", "raw_lead_block", "raw_lead_block", "Bruto", "Craftado com 9 Chumbo Bruto."),
              block("Bloco de Alumínio Cru", "raw_aluminum_block", "raw_aluminum_block", "Bruto", "Craftado com 9 Alumínio Bruto."),
              block("Bloco de Níquel Cru", "raw_nickel_block", "raw_nickel_block", "Bruto", "Craftado com 9 Níquel Bruto."),
              block("Bloco de Zinco Cru", "raw_zinc_block", "raw_zinc_block", "Bruto", "Craftado com 9 Zinco Bruto."),
              block("Bloco de Prata Cru", "raw_silver_block", "raw_silver_block", "Bruto", "Craftado com 9 Prata Bruta."),
              block("Bloco de Estanho Cru", "raw_tin_block", "raw_tin_block", "Bruto", "Craftado com 9 Estanho Bruto."),
              block("Bloco de Urânio Cru", "raw_uranium_block", "raw_uranium_block", "Bruto", "Craftado com 9 Urânio Bruto.")
            ]
          },
          {
            key: "minerios",
            title: "Minérios",
            code: "MINÉRIO",
            type: "MINÉRIO",
            icon: "fas fa-mountain",
            desc: "Minérios de pedra e de ardósia adicionados pelo mod.",
            entries: [
              block("Minério de Infinity", "infinity_ore", "infinity_ore", "Minério", "Gerado no mundo; requer ferramenta adequada."),
              block("Minério de Infinity de Ardósia", "deepslate_infinity_ore", "deepslate_infinity_ore", "Minério", "Gerado nas camadas de ardósia."),
              block("Minério de Chumbo", "lead_ore", "lead_ore", "Minério", "Gerado no mundo; dropa Chumbo Bruto."),
              block("Minério de Chumbo de Ardósia", "deepslate_lead_ore", "deepslate_lead_ore", "Minério", "Gerado nas camadas de ardósia."),
              block("Minério de Alumínio", "aluminum_ore", "aluminum_ore", "Minério", "Gerado no mundo; dropa Alumínio Bruto."),
              block("Minério de Alumínio de Ardósia", "deepslate_aluminum_ore", "deepslate_aluminum_ore", "Minério", "Gerado nas camadas de ardósia."),
              block("Minério de Estanho", "tin_ore", "tin_ore", "Minério", "Gerado no mundo; dropa Estanho Bruto."),
              block("Minério de Estanho de Ardósia", "deepslate_tin_ore", "deepslate_tin_ore", "Minério", "Gerado nas camadas de ardósia."),
              block("Minério de Níquel", "nickel_ore", "nickel_ore", "Minério", "Gerado no mundo; dropa Níquel Bruto."),
              block("Minério de Níquel de Ardósia", "deepslate_nickel_ore", "deepslate_nickel_ore", "Minério", "Gerado nas camadas de ardósia."),
              block("Minério de Prata", "silver_ore", "silver_ore", "Minério", "Gerado no mundo; dropa Prata Bruta."),
              block("Minério de Prata de Ardósia", "deepslate_silver_ore", "deepslate_silver_ore", "Minério", "Gerado nas camadas de ardósia."),
              block("Minério de Zinco", "zinc_ore", "zinc_ore", "Minério", "Gerado no mundo; dropa Zinco Bruto."),
              block("Minério de Zinco de Ardósia", "deepslate_zinc_ore", "deepslate_zinc_ore", "Minério", "Gerado nas camadas de ardósia."),
              block("Minério de Urânio", "uranium_ore", "uranium_ore", "Minério", "Gerado no mundo; dropa Urânio Bruto."),
              block("Minério de Urânio de Ardósia", "deepslate_uranium_ore", "deepslate_uranium_ore", "Minério", "Gerado nas camadas de ardósia.")
            ]
          },
          {
            key: "utilitarios",
            title: "Utilitários e Decoração",
            code: "BLOCO",
            type: "BLOCO",
            icon: "fas fa-toolbox",
            desc: "Portal, cubo de progressão, exibição de entidades, decoração, grades e depósitos.",
            entries: [
              block("Bloco de Portal", "explorar_portal_frame", "explorar_portal_frame", "Portal", "Craftado com ouro, concreto branco e Pó de Infinity."),
              block("Cubo de Voxel", "voxel_cube", "voxel_cube", "Progressão", "Bloco central da progressão dos orbes."),
              block("Centralizador de Entidade", "entity_centralizer", "entity_centralizer", "Centralizador", "Criado com funil, espada e machado de ferro e pérola do End. Deixa mobs lentos e os puxa para o centro."),
              block("Exibidor de Entidade", "entity_display", "entity_display", "Exibição", "Prende e exibe um mob no lugar (sem IA, invulnerável). Ao quebrar, o mob é liberado."),
              block("Ladrilhos de Ouro", "gold_tiles", "gold_tiles", "Decoração", "Bloco decorativo com textura de ladrilhos de ouro."),
              block("Bloco de Pó de Infinity", "infinity_dust_block", "infinity_dust_block", "Decoração", "Bloco decorativo feito de pó de Infinity."),
              block("Asfalto", "asphalt", "asphalt", "Decoração", "Craftado com cascalho, areia e corante cinza; acelera o movimento."),
              block("Grade Lateral", "catwalk", "catwalk", "Decoração", "Craftada com metais; as variantes compartilham a mesma textura base."),
              block("Depósito", "depot", "depot", "Utilitário", "Exibe o item colocado acima; o item não pode ser coletado."),
              block("Depósito de Pedra", "depot_stone", "depot_stone", "Utilitário", "Versão de pedra que cobre uma área 3×3."),
              block("Exibidor de itens", "display", "display", "Utilitário", "Gira e exibe um item; a velocidade é configurável.")
            ]
          },
          {
            key: "fluidos_bloco",
            title: "Blocos de Fluido",
            code: "FLUIDO",
            type: "FLUIDO",
            icon: "fas fa-droplet",
            desc: "Os nove fluidos do mod, cada um com versão fonte e fluxo. Podem ser armazenados em baldes, no Tanque e no Barril de Fermentação.",
            entries: [
              item("Lubrificante", "lubricant", "bucket_lubricant", "Fluido", "Produzido a partir de óleo; usado em máquinas e automação.", [
                { label: "Balde", value: "Balde de Lubrificante" }
              ]),
              item("Óleo", "oil", "bucket_oil", "Fluido", "Fluido bruto processado no Espremedor e usado para fazer lubrificante.", [
                { label: "Balde", value: "Balde de Óleo" }
              ]),
              item("Álcool", "ethanol", "bucket_ethanol", "Fluido", "Obtido pela fermentação de garapa no Barril de Fermentação.", [
                { label: "Balde", value: "Balde de Álcool" }
              ]),
              item("Vinagre de Maçã", "vinegar", "bucket_vinegar", "Fluido", "Obtido pela fermentação de maçã no Barril de Fermentação.", [
                { label: "Balde", value: "Balde de Vinagre de Maçã" }
              ]),
              item("Garapa", "sugarcane_juice", "bucket_sugarcane_juice", "Fluido", "Extraída de cana-de-açúcar no Espremedor; fermenta em álcool.", [
                { label: "Balde", value: "Balde de Garapa" }
              ]),
              item("Suco de Batata", "potato_juice", "bucket_potato_juice", "Fluido", "Extraído de batatas no Espremedor.", [
                { label: "Balde", value: "Balde de Suco de Batata" }
              ]),
              item("Experiência", "experience", "bucket_experience", "Fluido", "Armazena experiência líquida em baldes e tanques.", [
                { label: "Balde", value: "Balde de Experiência" }
              ]),
              item("Estrela Líquida", "starliquid", "bucket_starliquid", "Fluido", "Fluido de alto tier; sua versão em bloco aparece como Estrela Líquida Fundida.", [
                { label: "Balde", value: "Balde de Estrela Líquida" }
              ]),
              item("Vinho", "wine", "bucket_wine", "Fluido", "Obtido pela fermentação de uvas no Barril de Fermentação.", [
                { label: "Balde", value: "Balde de Vinho" }
              ])
            ]
          }
        ]
      },
      {
        key: "pedestais",
        title: "Pedestais",
        icon: "fas fa-monument",
        kind: "blocks",
        render: "grid",
        desc: "Os seis pedestais usados no altar do Infusor. São estruturais (não guardam itens); cada categoria de receita exige pedestais específicos.",
        groups: [
          {
            key: "pedestais",
            title: "Pedestais do Infusor",
            code: "PEDESTAL",
            type: "PEDESTAL",
            icon: "fas fa-monument",
            desc: "Posicione os pedestais ao redor do Infusor conforme a tabela de posições.",
            entries: [
              block("Pedestal de Tecnologia", "tech_pedestal", "tech_pedestal", "2 a oeste, 1 ao sul", "Craftado com materiais tecnológicos; exigido por receitas de tecnologia.", [
                { label: "Posição", value: "2 blocos a oeste e 1 bloco ao sul do Infusor" }
              ]),
              block("Pedestal de Mágica", "magic_pedestal", "magic_pedestal", "2 blocos ao norte", "Craftado com materiais mágicos; exigido por receitas de magia.", [
                { label: "Posição", value: "2 blocos ao norte do Infusor" }
              ]),
              block("Pedestal de Criatividade", "creativity_pedestal", "creativity_pedestal", "2 a leste, 1 ao sul", "Craftado com materiais de criatividade.", [
                { label: "Posição", value: "2 blocos a leste e 1 bloco ao sul do Infusor" }
              ]),
              block("Pedestal de Decoração", "decor_pedestal", "decor_pedestal", "2 a leste, 1 ao norte", "Craftado com materiais de decoração.", [
                { label: "Posição", value: "2 blocos a leste e 1 bloco ao norte do Infusor" }
              ]),
              block("Pedestal de Exploração", "exploration_pedestal", "exploration_pedestal", "2 blocos ao sul", "Craftado com materiais de exploração.", [
                { label: "Posição", value: "2 blocos ao sul do Infusor" }
              ]),
              block("Pedestal de Recurso", "resource_pedestal", "resource_pedestal", "2 a oeste, 1 ao norte", "Craftado com materiais de recursos.", [
                { label: "Posição", value: "2 blocos a oeste e 1 bloco ao norte do Infusor" }
              ])
            ]
          }
        ]
      },
      {
        key: "itens",
        title: "Itens",
        icon: "fas fa-gem",
        kind: "items",
        render: "grid",
        desc: "Armas, ferramentas, armaduras, orbes, materiais, componentes e fluidos. Passe o mouse para ver os atributos e o ID.",
        groups: [
          {
            key: "armas",
            title: "Armas",
            code: "ARMA",
            type: "ARMA",
            icon: "fas fa-khanda",
            entries: [
              item("Espada de Carbono", "carbon_sword", "carbon_sword", "Tier Carbono", "Craftada com carbono; tier inicial.", [
                { label: "Durabilidade", value: "1.500" },
                { label: "Dano base", value: "12" },
                { label: "Encantabilidade", value: "30" }
              ]),
              item("Espada de Infinity", "infinity_sword", "infinity_sword", "Tier Infinity", "Craftada com materiais de Infinity.", [
                { label: "Durabilidade", value: "1 (inquebrável)" },
                { label: "Dano base", value: "55" },
                { label: "Efeito", value: "Fraqueza III + Definhamento III por 200 ticks" }
              ]),
              item("Espada de Infinity 3D", "infinity_3d_sword", "infinity_3d_sword", "Tier Infinity", "Variante 3D da espada de Infinity.", [
                { label: "Efeito", value: "Fraqueza + Definhamento ao acertar" }
              ]),
              item("Espada Imperial de Infinity", "imperial_infinity_sword", "imperial_infinity_sword", "Tier Imperial", "Craftada com materiais imperiais.", [
                { label: "Durabilidade", value: "1 (inquebrável)" },
                { label: "Dano base", value: "65" },
                { label: "Efeito", value: "Fraqueza IV + Definhamento IV + Veneno IV por 200 ticks" }
              ]),
              item("Espada Imperial de Infinity 3D", "imperial_infinity_3d_sword", "imperial_infinity_3d_sword", "Tier Imperial", "Variante 3D da espada imperial.", [
                { label: "Efeito", value: "Fraqueza + Definhamento ao acertar" }
              ]),
              item("Lâmina de Energia", "energy_blade", "energy_blade", "Arma de energia", "Craftada com circuitos e materiais energéticos.", [
                { label: "Energia", value: "Armazenada no próprio item; exibida no tooltip" },
                { label: "Ataque", value: "Dispara um projétil de relâmpago e trovão" }
              ]),
              item("Arco de Carbono", "carbon_bow", "carbon_bow", "Tier Carbono", "Craftado com carbono.", [
                { label: "Durabilidade", value: "1.500" }
              ]),
              item("Arco de Infinity", "infinity_bow", "infinity_bow", "Tier Infinity", "Craftado com materiais de Infinity.", [
                { label: "Durabilidade", value: "1 (inquebrável)" }
              ]),
              item("Arco Imperial de Infinity", "imperial_infinity_bow", "imperial_infinity_bow", "Tier Imperial", "Craftado com materiais imperiais.", [
                { label: "Durabilidade", value: "1 (inquebrável)" }
              ]),
              item("Faca", "knife", "knife", "Ferramenta", "Craftada com ferro e madeira; usada para colheita e drops.", [
                { label: "Durabilidade", value: "500" },
                { label: "Encantabilidade", value: "1" }
              ])
            ]
          },
          {
            key: "ferramentas",
            title: "Ferramentas",
            code: "FERRAMENTA",
            type: "FERRAMENTA",
            icon: "fas fa-hammer",
            entries: [
              item("Picareta de Carbono", "carbon_pickaxe", "carbon_pickaxe", "Tier Carbono", "Craftada com carbono."),
              item("Machado de Carbono", "carbon_axe", "carbon_axe", "Tier Carbono", "Craftado com carbono."),
              item("Pá de Carbono", "carbon_shovel", "carbon_shovel", "Tier Carbono", "Craftada com carbono."),
              item("Enxada de Carbono", "carbon_hoe", "carbon_hoe", "Tier Carbono", "Craftada com carbono."),
              item("Picareta de Infinity", "infinity_pickaxe", "infinity_pickaxe", "Tier Infinity", "Craftada com materiais de Infinity."),
              item("Machado de Infinity", "infinity_axe", "infinity_axe", "Tier Infinity", "Craftado com materiais de Infinity."),
              item("Pá de Infinity", "infinity_shovel", "infinity_shovel", "Tier Infinity", "Craftada com materiais de Infinity."),
              item("Enxada de Infinity", "infinity_hoe", "infinity_hoe", "Tier Infinity", "Craftada com materiais de Infinity."),
              item("Páxicor de Infinity", "infinity_paxel", "infinity_paxel", "Tier Infinity", "Ferramenta combinada de fim de jogo.", [
                { label: "Durabilidade", value: "1 (inquebrável)" },
                { label: "Uso", value: "Minera madeira, pedra, terra e areia" }
              ]),
              item("Martelo de Infinity", "infinity_hammer", "infinity_hammer", "Tier Infinity", "Minera em área; aceita Ampliação de Área.", [
                { label: "Durabilidade", value: "1 (inquebrável)" }
              ]),
              item("Picareta Imperial de Infinity", "imperial_infinity_pickaxe", "imperial_infinity_pickaxe", "Tier Imperial", "Craftada com materiais imperiais."),
              item("Machado Imperial de Infinity", "imperial_infinity_axe", "imperial_infinity_axe", "Tier Imperial", "Craftado com materiais imperiais."),
              item("Pá Imperial de Infinity", "imperial_infinity_shovel", "imperial_infinity_shovel", "Tier Imperial", "Craftada com materiais imperiais."),
              item("Enxada Imperial de Infinity", "imperial_infinity_hoe", "imperial_infinity_hoe", "Tier Imperial", "Craftada com materiais imperiais."),
              item("Páxicor Imperial de Infinity", "imperial_infinity_paxel", "imperial_infinity_paxel", "Tier Imperial", "Ferramenta combinada imperial.", [
                { label: "Durabilidade", value: "1 (inquebrável)" },
                { label: "Bônus", value: "Chance de 0,01% de soltar Pepita de Infinity ao minerar" }
              ]),
              item("Martelo Imperial de Infinity", "imperial_infinity_hammer", "imperial_infinity_hammer", "Tier Imperial", "Minera em área.", [
                { label: "Durabilidade", value: "1 (inquebrável)" }
              ]),
              item("Ampliação de Área para Hammer", "hammer_range_upgrade", "hammer_range_upgrade", "Upgrade", "Aplicada ao martelo para aumentar a área de mineração."),
              item("Toolkit", "toolkit", "toolkit", "Utilitário", "Craftado com couro e componentes.", [
                { label: "Armazenamento", value: "18 pilhas" },
                { label: "Durabilidade", value: "Pode consumir durabilidade do componente (configurável)" }
              ]),
              item("Deslocador de Itens", "item_dislocator", "item_dislocator", "Utilitário", "Craftado com materiais de Infinity.", [
                { label: "Coleta", value: "Itens dropados em uma área 10×10" }
              ]),
              item("Marcador de Terreno", "terrain_marker", "terrain_marker", "Utilitário", "Marca e delimita áreas para construção e estruturas."),
              item("Link de Translocador", "translocator_link", "translocator_link", "Utilitário", "Copia e cola coordenadas entre translocadores.", [
                { label: "Uso", value: "Copia a coordenada de um translocador e cola em outro" },
                { label: "Requisito", value: "Translocador de envio precisa da Ampliação de Ejetor" }
              ])
            ]
          },
          {
            key: "armaduras",
            title: "Armaduras",
            code: "ARMADURA",
            type: "ARMADURA",
            icon: "fas fa-shield-halved",
            entries: [
              item("Elmo de Carbono", "carbon_helmet", "carbon_helmet", "Tier Carbono", "Craftado com carbono.", carbonArmorAttrs),
              item("Peitoral de Carbono", "carbon_chestplate", "carbon_chestplate", "Tier Carbono", "Craftado com carbono.", carbonArmorAttrs),
              item("Perneiras de Carbono", "carbon_leggings", "carbon_leggings", "Tier Carbono", "Craftado com carbono.", carbonArmorAttrs),
              item("Botas de Carbono", "carbon_boots", "carbon_boots", "Tier Carbono", "Craftado com carbono.", carbonArmorAttrs),
              item("Elmo de Infinity", "infinity_helmet", "infinity_helmet", "Tier Infinity", "Craftado com materiais de Infinity.", infinityArmorAttrs),
              item("Peitoral de Infinity", "infinity_chestplate", "infinity_chestplate", "Tier Infinity", "Craftado com materiais de Infinity.", infinityArmorAttrs),
              item("Perneiras de Infinity", "infinity_leggings", "infinity_leggings", "Tier Infinity", "Craftado com materiais de Infinity.", infinityArmorAttrs),
              item("Botas de Infinity", "infinity_boots", "infinity_boots", "Tier Infinity", "Craftado com materiais de Infinity.", infinityArmorAttrs),
              item("Elmo Imperial de Infinity", "imperial_infinity_helmet", "imperial_infinity_helmet", "Tier Imperial", "Craftado com materiais imperiais.", imperialArmorAttrs),
              item("Peitoral Imperial de Infinity", "imperial_infinity_chestplate", "imperial_infinity_chestplate", "Tier Imperial", "Craftado com materiais imperiais.", imperialArmorAttrs),
              item("Perneiras Imperiais de Infinity", "imperial_infinity_leggings", "imperial_infinity_leggings", "Tier Imperial", "Craftado com materiais imperiais.", imperialArmorAttrs),
              item("Botas Imperiais de Infinity", "imperial_infinity_boots", "imperial_infinity_boots", "Tier Imperial", "Craftado com materiais imperiais.", imperialArmorAttrs),
              item("Fractal", "fractal", "fractal", "Cosmético", "Peitoral cosmético com variações de modelo.", [
                { label: "Função", value: "Aparência e animação de voo; não concede atributos" }
              ])
            ]
          },
          {
            key: "orbes",
            title: "Orbes de Voxel",
            code: "ORBE",
            type: "ORBE",
            icon: "fas fa-circle-nodes",
            desc: "Seis tipos de orbe, cada um em três estágios. Use com Shift + botão direito para ativar a habilidade.",
            entries: orbs
          },
          {
            key: "materiais",
            title: "Materiais",
            code: "MATERIAL",
            type: "MATERIAL",
            icon: "fas fa-layer-group",
            desc: "Lingotes, pepitas, pós, brutos, arames, parafusos, varetas, chapas, formas e modelos de argila.",
            subgroups: [
              { title: "Lingotes", entries: ingots },
              { title: "Pepitas", entries: nuggets },
              { title: "Pós", entries: dusts },
              { title: "Brutos", entries: raws },
              { title: "Arames", entries: wires },
              { title: "Parafusos", entries: screws },
              { title: "Varetas", entries: rods },
              { title: "Chapas", entries: sheets },
              { title: "Formas", entries: casts },
              { title: "Modelos de Argila", entries: clayModels }
            ]
          },
          {
            key: "componentes",
            title: "Componentes",
            code: "COMPONENTE",
            type: "COMPONENTE",
            icon: "fas fa-microchip",
            entries: [
              item("Circuito Básico", "basic_circuit", "basic_circuit", "Componente", "Craftado com redstone, ferro e ouro."),
              item("Circuito Avançado", "advanced_circuit", "advanced_circuit", "Componente", "Craftado com circuitos básicos e materiais avançados."),
              item("Núcleo Solar", "solar_core", "solar_core", "Componente solar", "Craftado com vidro, redstone e materiais solares."),
              item("Núcleo Solar Avançado", "advanced_solar_core", "advanced_solar_core", "Componente solar", "Craftado com núcleos solares e materiais avançados."),
              item("Núcleo Solar Quântico", "quantum_solar_core", "quantum_solar_core", "Componente solar", "Componente solar de alto tier."),
              item("Matéria Residual", "residual_matter", "residual_matter", "Matéria", "Produzida pelo Reciclador a partir de itens."),
              item("Matéria Instável", "unstable_matter", "unstable_matter", "Matéria", "Produzida pelo Condensador a partir de energia; Matéria Residual acelera."),
              item("Matéria Estável", "stable_matter", "stable_matter", "Matéria", "Fabricada em crafting com 8 Matérias Instáveis."),
              item("Irídio", "iridium", "iridium", "Material", "Obtido em estruturas e processamento avançado."),
              item("Plástico Biodegradável", "plastic", "plastic", "Polímero", "Produzido a partir de biomassa e glicerina."),
              item("Gosma Plástica", "plastic_goo", "plastic_goo", "Polímero", "Intermediário da produção de plástico."),
              item("Amido", "starch", "starch", "Organic", "Extraído de plantas e usado na produção de biomassa."),
              item("Coador", "strainer", "strainer", "Ferramenta", "Usado para coar líquidos e obter subprodutos."),
              item("Glicerina", "glycerin", "glycerin", "Organic", "Subproduto da fermentação e da produção de biodiesel."),
              item("Maçã Cortada", "sliced_apple", "sliced_apple", "Comida", "Obtida ao cortar maçãs com a Faca."),
              item("Biomassa", "bio_mass", "bio_mass", "Organic", "Produzida a partir de matéria orgânica."),
              item("Placa de Carbono", "carbon_plate", "carbon_plate", "Componente", "Produzida com carbono; usada em armaduras e ferramentas."),
              item("Ativador de Portal", "catalyst", "catalyst", "Portal", "Usado para ativar o Bloco de Portal."),
              item("Singularidade de Infinity", "infinity_singularity", "infinity_singularity", "Componente", "Componente de fim de jogo."),
              item("Fragmento de Estrela do Nether", "star_fragment", "star_fragment", "Componente", "Obtido no Nether; usado em receitas avançadas.")
            ]
          },
          {
            key: "paineis",
            title: "Painéis Solares",
            code: "PAINEL",
            type: "PAINEL",
            icon: "fas fa-solar-panel",
            desc: "Cinco painéis que definem a geração da Base de Painel Solar. Instale o painel no slot de componente do bloco. O tooltip do item mostra 125/1.000/8.000/64.000/512.000 FE/t, mas a geração efetiva no bloco é 8/72/648/5.832/52.488 FE/t.",
            entries: [
              item("Painel Solar", "solar_pane", "solar_pane", "Painel Solar", "Craftado com fragmentos de ametista, Circuito Básico e Arame de Cobre.", [
                { label: "Geração (dia)", value: "8 FE/t" },
                { label: "Geração (noite)", value: "1 FE/t" }
              ]),
              item("Painel Solar Avançado", "solar_pane_advanced", "solar_pane_advanced", "Painel Solar", "Craftado com 8 Painéis Solares e um Circuito Avançado ao centro.", [
                { label: "Geração (dia)", value: "72 FE/t" },
                { label: "Geração (noite)", value: "9 FE/t" }
              ]),
              item("Painel Solar Ultimate", "solar_pane_ultimate", "solar_pane_ultimate", "Painel Solar", "Craftado com 8 Painéis Solares Avançados e um Núcleo Solar ao centro.", [
                { label: "Geração (dia)", value: "648 FE/t" },
                { label: "Geração (noite)", value: "81 FE/t" }
              ]),
              item("Painel Solar Quantum", "solar_pane_quantum", "solar_pane_quantum", "Painel Solar", "Craftado com 8 Painéis Solares Ultimate e um Núcleo Solar Avançado ao centro.", [
                { label: "Geração (dia)", value: "5.832 FE/t" },
                { label: "Geração (noite)", value: "729 FE/t" }
              ]),
              item("Painel Solar Fotônico", "solar_pane_photonic", "solar_pane_photonic", "Painel Solar", "Craftado com 8 Painéis Solares Quantum e um Núcleo Solar Quântico ao centro.", [
                { label: "Geração (dia)", value: "52.488 FE/t" },
                { label: "Geração (noite)", value: "6.561 FE/t" }
              ])
            ]
          },
          {
            key: "fluidos",
            title: "Baldes e Frascos",
            code: "FLUIDO",
            type: "FLUIDO",
            icon: "fas fa-flask",
            entries: [
              item("Balde de Lubrificante", "bucket_lubricant", "bucket_lubricant", "Balde", "Produzido a partir de óleo."),
              item("Balde de Óleo", "bucket_oil", "bucket_oil", "Balde", "Extraído de fluidos de óleo."),
              item("Balde de Álcool", "bucket_ethanol", "bucket_ethanol", "Balde", "Produzido pela fermentação de caldo de cana."),
              item("Balde de Vinagre de Maçã", "bucket_vinegar", "bucket_vinegar", "Balde", "Produzido pela fermentação de maçã."),
              item("Balde de Garapa", "bucket_sugarcane_juice", "bucket_sugarcane_juice", "Balde", "Extraído de cana-de-açúcar."),
              item("Balde de Suco de Batata", "bucket_potato_juice", "bucket_potato_juice", "Balde", "Extraído de batatas."),
              item("Balde de Experiência", "bucket_experience", "bucket_experience", "Balde", "Armazena experiência líquida."),
              item("Balde de Estrela Líquida", "bucket_starliquid", "bucket_starliquid", "Balde", "Fluido de alto tier."),
              item("Balde de Vinho", "bucket_wine", "bucket_wine", "Balde", "Produzido pela fermentação de uvas."),
              item("Álcool", "alcohol_bottle", "alcohol_bottle", "Frasco", "Produzido pela fermentação de caldo de cana."),
              item("Vinho", "wine_bottle", "wine_bottle", "Frasco", "Produzido pela fermentação de uvas."),
              item("Vinagre de Maçã", "vinegar_bottle", "vinegar_bottle", "Frasco", "Produzido pela fermentação de maçã."),
              item("Caldo de Cana", "sugarcane_juice_bottle", "sugarcane_juice_bottle", "Frasco", "Extraído de cana-de-açúcar.")
            ]
          }
        ]
      }
    ],
    machines: [
      {
        id: "assembler",
        name: "Fabricadora",
        icon: "fas fa-industry",
        src: "../assets/infinity/blocks/assembler.png",
        alt: "Fabricadora",
        sub: "Crafting automatizado",
        desc: "A **Fabricadora** executa receitas de crafting em série. Ela aceita até oito ingredientes, um componente de nível, quatro upgrades e dois slots de fluido.",
        how: [
          {
            title: "Slots",
            list: [
              "Entradas: 0–7.",
              "Saída: 8.",
              "Upgrades: 9–12.",
              "Componente: 13.",
              "Recipientes/fluidos: 14–15."
            ]
          },
          {
            title: "Funcionamento",
            list: [
              "Energia padrão: **600.000 FE** de capacidade e transferência, **32 FE** por estágio.",
              "Tanque interno de **10.000 mB**.",
              "Entradas apenas por cima; saída e entradas pelas laterais e por baixo.",
              "Velocidade e consumo seguem a fórmula de progresso e o nível do componente."
            ]
          }
        ],
        recipe: {
          title: "Receita de exemplo (JSON) • voxel_d_basic.json",
          code: {
            type: "infinity_nexus_mod:assembler",
            duration: 200,
            energy: 1000,
            ingredients: [
              "#infinity_nexus_core:up_5",
              "infinity_nexus_mod:steel_sheet",
              "infinity_nexus_mod:voxel_d",
              "infinity_nexus_mod:steel_sheet",
              "infinity_nexus_mod:carbon_plate",
              "infinity_nexus_mod:carbon_plate",
              "infinity_nexus_mod:steel_rod",
              "minecraft:quartz",
              "infinity_nexus_mod:steel_rod"
            ],
            output: {
              id: "infinity_nexus_mod:voxel_d_basic",
              count: 1
            }
          }
        }
      },
      {
        id: "crusher",
        name: "Triturador",
        icon: "fas fa-compress",
        src: "../assets/infinity/blocks/crusher.png",
        alt: "Triturador",
        sub: "Moagem e duplicação",
        desc: "O **Triturador** transforma minérios em pós e pode duplicar receitas marcadas como duplicáveis conforme o nível da máquina.",
        how: [
          {
            title: "Slots",
            list: [
              "Entrada: 0.",
              "Saída: 1.",
              "Upgrades: 2–5.",
              "Componente: 6."
            ]
          },
          {
            title: "Duplicação",
            list: [
              "Receitas marcadas com `canDuplicate` geram cópias extras.",
              "A fórmula usa `resultCount × machineLevel / 2`, arredondado.",
              "O bônus só é aplicado quando o resultado é maior que 1; senão, a receita segue o resultado normal.",
              "Energia padrão: **600.000 FE**, **32 FE** por estágio."
            ]
          }
        ],
        recipe: {
          title: "Receita de exemplo (JSON) • aluminum_dust_from_aluminum_ingot.json",
          code: {
            type: "infinity_nexus_mod:crushing",
            energy: 2400,
            duration: 130,
            can_duplicate: false,
            ingredients: [
              { ingredient: "#infinity_nexus_core:up_2", count: 1 },
              { ingredient: "infinity_nexus_mod:aluminum_ingot", count: 1 }
            ],
            output: {
              id: "infinity_nexus_mod:aluminum_dust",
              count: 1
            }
          }
        }
      },
      {
        id: "press",
        name: "Prensa",
        icon: "fas fa-arrows-down-to-line",
        src: "../assets/infinity/blocks/press.png",
        alt: "Prensa",
        sub: "Chapas e compressão",
        desc: "A **Prensa** transforma lingotes e materiais em chapas e outros itens comprimidos.",
        how: [
          {
            title: "Slots",
            list: [
              "Entradas: 0–1.",
              "Saída: 2.",
              "Upgrades: 3–6.",
              "Componente: 7."
            ]
          },
          {
            title: "Funcionamento",
            list: [
              "Energia padrão: **600.000 FE** de capacidade e transferência.",
              "Aceita dois ingredientes por receita.",
              "Entradas apenas por cima; saída pelas laterais e por baixo."
            ]
          }
        ],
        recipe: {
          title: "Receita de exemplo (JSON) • aluminum_rod.json",
          code: {
            type: "infinity_nexus_mod:pressing",
            energy: 19200,
            duration: 130,
            ingredients: [
              "#infinity_nexus_core:up_5",
              { ingredient: "infinity_nexus_mod:aluminum_sheet", count: 1 },
              "infinity_nexus_mod:gold_rod_cast"
            ],
            output: {
              id: "infinity_nexus_mod:aluminum_rod",
              count: 1
            }
          }
        }
      },
      {
        id: "factory",
        name: "Fábrica",
        icon: "fas fa-building",
        src: "../assets/infinity/blocks/factory.png",
        alt: "Fábrica",
        sub: "Produção em massa",
        desc: "A **Fábrica** é a versão de grande porte da Fabricadora: dezesseis entradas, uma saída e automação completa por faces.",
        how: [
          {
            title: "Slots",
            list: [
              "Entradas: 0–15.",
              "Saída: 16.",
              "Upgrades: 17–20.",
              "Componente: 21."
            ]
          },
          {
            title: "Funcionamento",
            list: [
              "Energia padrão: **600.000 FE** de capacidade e transferência, **32 FE** por estágio.",
              "Aceita receitas maiores e produz em maior escala.",
              "Entradas por cima; saída e entradas pelas laterais e por baixo."
            ]
          }
        ],
        recipe: {
          title: "Receita de exemplo (JSON) • energy_blade.json",
          code: {
            type: "infinity_nexus_mod:factory",
            duration: 15200,
            energy: 100000,
            ingredients: [
              "#infinity_nexus_core:up_3",
              "infinity_nexus_mod:copper_wire",
              "infinity_nexus_mod:copper_wire",
              "infinity_nexus_mod:copper_wire",
              "minecraft:redstone",
              "minecraft:lightning_rod",
              "infinity_nexus_mod:copper_wire",
              "minecraft:redstone",
              "infinity_nexus_mod:battery",
              "infinity_nexus_mod:copper_wire",
              "infinity_nexus_mod:carbon_plate",
              "infinity_nexus_mod:copper_wire",
              "infinity_nexus_mod:voxel_w",
              "infinity_nexus_mod:carbon_plate",
              "infinity_nexus_mod:copper_wire",
              "infinity_nexus_mod:copper_wire",
              "infinity_nexus_mod:plastic"
            ],
            output: {
              id: "infinity_nexus_mod:energy_blade",
              count: 1
            }
          }
        }
      },
      {
        id: "smeltery",
        name: "Smeltery",
        icon: "fas fa-fire",
        src: "../assets/infinity/blocks/smeltery.png",
        alt: "Smeltery",
        sub: "Fundição de itens",
        desc: "A **Smeltery** funde minérios, lingotes e outros itens em **itens** (como lingotes e ligas). Ela **não produz fluidos** — não tem tanque nem saída de fluido.",
        how: [
          {
            title: "Slots",
            list: [
              "Entradas: 0–2.",
              "Saída: 3.",
              "Upgrades: 4–7.",
              "Componente: 8."
            ]
          },
          {
            title: "Funcionamento",
            list: [
              "Energia padrão: **600.000 FE** de capacidade e **320.000 FE** de transferência.",
              "Consome **32 FE** por estágio.",
              "Trabalha com receitas de fundição que têm entradas de itens e **saída de item**."
            ]
          }
        ],
        recipe: {
          title: "Receita de exemplo (JSON) • brass_from_smeltery.json",
          code: {
            type: "infinity_nexus_mod:melting",
            energy: 1200,
            duration: 130,
            ingredients: [
              { ingredient: "#infinity_nexus_core:up_3", count: 1 },
              { ingredient: "infinity_nexus_mod:zinc_ingot", count: 1 },
              { ingredient: "minecraft:copper_ingot", count: 1 }
            ],
            output: {
              id: "infinity_nexus_mod:brass_ingot",
              count: 3
            }
          }
        }
      },
      {
        id: "squeezer",
        name: "Espremedor",
        icon: "fas fa-droplet",
        src: "../assets/infinity/blocks/squeezer.png",
        alt: "Espremedor",
        sub: "Extração de líquidos",
        desc: "O **Espremedor** extrai líquidos de itens, como sucos, óleo e outros fluidos.",
        how: [
          {
            title: "Slots",
            list: [
              "Entrada: 0.",
              "Saída de item: 1.",
              "Fluido: recipiente vazio em 2 e recipiente cheio em 3.",
              "Upgrades: 4–7.",
              "Componente: 8."
            ]
          },
          {
            title: "Funcionamento",
            list: [
              "Energia padrão: **600.000 FE** de capacidade e transferência.",
              "Tanque interno de **5.000 mB**.",
              "Entradas por cima; saída pelas laterais e por baixo."
            ]
          }
        ],
        recipe: {
          title: "Receita de exemplo (JSON) • bio_mass_from_melon.json",
          code: {
            type: "infinity_nexus_mod:squeezing",
            energy: 1200,
            duration: 130,
            fluidType: {
              id: "infinity_nexus_mod:lubricant_water_fluid",
              amount: 10
            },
            ingredients: [
              "#infinity_nexus_core:up_2",
              { ingredient: "minecraft:melon_seeds", count: 3 }
            ],
            output: {
              id: "infinity_nexus_mod:bio_mass",
              count: 1
            }
          }
        }
      },
      {
        id: "infuser",
        name: "Infusor",
        icon: "fas fa-sparkles",
        src: "../assets/infinity/blocks/infuser.png",
        alt: "Infusor",
        sub: "Infusão de 1 item",
        desc: "O **Infusor** infunde **um único item por vez**: ele tem só um slot de entrada e um de saída. Não há interface — clique com o item no bloco para inseri-lo. Algumas receitas exigem pedestais específicos ao redor do altar 5×5.",
        how: [
          {
            title: "Montagem",
            list: [
              "Coloque o Infusor no centro de uma área 5×5.",
              "Posicione os pedestais exigidos pela receita: Tecnologia (2 a oeste, 1 ao sul), Recurso (2 a oeste, 1 ao norte), Mágica (2 ao norte), Decoração (2 a leste, 1 ao norte), Criatividade (2 a leste, 1 ao sul) e Exploração (2 ao sul).",
              "Os pedestais são **estruturais**: não guardam itens. Cada receita lista quais índices (1–6) precisam existir; algumas não exigem todos.",
              "Se faltar um pedestal exigido, a infusão não inicia."
            ]
          },
          {
            title: "Uso",
            list: [
              "Clique com o item no Infusor para colocá-lo no slot de entrada (não aceita upgrades nem componentes).",
              "A máquina consome a quantidade definida pela receita (ex.: 3 blocos de carvão) e gera o resultado no slot de saída.",
              "Tempo base: **200 ticks** por infusão. Não consome energia.",
              "Com a mão vazia, clique para pegar a saída; Shift+clique com a mão vazia pega a entrada.",
              "Um sinal de redstone silencia o altar (sem raio/som), mas ele continua funcionando."
            ]
          }
        ],
        prints: [
          {
            src: "../assets/infinity/prints/infuser_gui.png",
            alt: "Interface do Infusor",
            caption: "Exemplo de receita: monte o altar 5×5 com os pedestais exigidos e infunda um item por vez.",
            gui: true
          }
        ],
        recipe: {
          title: "Receita de exemplo (JSON) • coal_block_to_diamond.json",
          code: {
            type: "infinity_nexus_mod:infuser",
            ingredients: [
              { ingredient: "minecraft:coal_block", count: 3 }
            ],
            output: {
              id: "minecraft:diamond",
              count: 1
            },
            pedestals: [1, 2, 3, 4, 5, 6]
          }
        }
      },
      {
        id: "recycler",
        name: "Reciclador",
        icon: "fas fa-recycle",
        src: "../assets/infinity/blocks/recycler.png",
        alt: "Reciclador",
        sub: "Matéria Residual",
        desc: "O **Reciclador** transforma itens em **Matéria Residual**. Cada item custa **1.500 FE** e leva **130 ticks**.",
        how: [
          {
            title: "Slots",
            list: [
              "Entrada: 0.",
              "Saída: 1.",
              "Upgrades: 2–5.",
              "Componente: 6."
            ]
          },
          {
            title: "Funcionamento",
            list: [
              "Energia por item: **1.500 FE**.",
              "Tempo base: **130 ticks**.",
              "Chance de Matéria Residual: **5% fixo** no código atual.",
              "O guia in-game sugere escala por nível; a implementação usa 5% fixo."
            ]
          }
        ],
        prints: [
          {
            src: "../assets/infinity/prints/recycler_gui.png",
            alt: "Interface do Reciclador",
            caption: "Exemplo de receita: cada item no slot 0 custa 1.500 FE e leva 130 ticks.",
            gui: true
          }
        ]
      },
      {
        id: "matter_condenser",
        name: "Condensador de Matéria",
        icon: "fas fa-atom",
        src: "../assets/infinity/blocks/matter_condenser.png",
        alt: "Condensador de Matéria",
        sub: "Energia → Matéria Instável",
        desc: "O **Condensador de Matéria** converte energia em **Matéria Instável**. A Matéria Residual é opcional: vira catalisador interno e acelera a conversão. A Matéria Estável não é produzida aqui — ela é fabricada à parte (8 Instáveis → 1 Estável).",
        how: [
          {
            title: "Slots",
            list: [
              "Entrada: 0 — só aceita Matéria Residual.",
              "Saída: 1 — Matéria Instável.",
              "Componente: 2.",
              "Não aceita upgrades."
            ]
          },
          {
            title: "Funcionamento",
            list: [
              "Precisa de um componente instalado e de energia; um sinal de redstone pausa a máquina.",
              "Energia por tick: `(2.147.483.640 / 5000) × nível do componente` = **429.496 × nível** FE/t (limitada ao total armazenado).",
              "Cada tick soma a energia extraída ao progresso; o progresso máximo é **107.374.182**.",
              "Cada Matéria Residual no slot 0 vira 1 de catalisador (até **500.000**).",
              "Enquanto o catalisador está ativo (20 ticks por unidade): progresso **×1,2** e energia gasta **×0,8** (−20%).",
              "O ciclo entrega **1 Matéria Instável**; a Matéria Estável é feita em crafting (8 Instáveis)."
            ]
          },
          {
            title: "Energia",
            list: [
              "Capacidade: **2.147.483.640 FE**.",
              "Transferência: **214.748.364 FE/t**.",
              "O JEI exibe 26.843.545 FE na receita, mas o consumo real é o cálculo por tick acima."
            ]
          }
        ],
        prints: [
          {
            src: "../assets/infinity/prints/condenser_gui.png",
            alt: "Interface do Condensador de Matéria",
            caption: "Exemplo de receita: o condensador converte energia em Matéria Instável; a Matéria Residual acelera o processo.",
            gui: true
          }
        ],
        recipe: {
          title: "Receita de exemplo (JEI) • unstable_matter.json",
          code: {
            type: "infinity_nexus_mod:condensing",
            energy: 26843545,
            ingredients: [
              "#infinity_nexus_core:up_1",
              { ingredient: "infinity_nexus_mod:residual_matter", count: 1 }
            ],
            output: {
              id: "infinity_nexus_mod:unstable_matter",
              count: 1
            }
          }
        }
      },
      {
        id: "generator",
        name: "Gerador",
        icon: "fas fa-bolt",
        src: "../assets/infinity/blocks/generator.png",
        alt: "Gerador",
        sub: "Energia por combustível",
        desc: "O **Gerador** queima combustíveis sólidos e produz energia. A geração escala com o nível da máquina e com a Ampliação de Força.",
        how: [
          {
            title: "Slots",
            list: [
              "Combustível: 0.",
              "Upgrades: 1–4.",
              "Componente: 5."
            ]
          },
          {
            title: "Geração",
            list: [
              "Fórmula: **30 × (machineLevel + strength)** FE/t.",
              "Capacidade e transferência padrão: **600.000 FE**.",
              "A velocidade de queima diminui com nível e velocidade."
            ]
          }
        ]
      },
      {
        id: "solar",
        name: "Base de Painel Solar",
        icon: "fas fa-sun",
        src: "../assets/infinity/blocks/solar.png",
        alt: "Base de Painel Solar",
        sub: "Energia solar",
        desc: "A **Base de Painel Solar** instala painéis solares e gera energia durante o dia. À noite, a geração é dividida por 8.",
        how: [
          {
            title: "Painéis",
            list: [
              "Os painéis são itens separados: Solar, Avançado, Ultimate, Quantum e Fotônico.",
              "Geração diurna: 8, 72, 648, 5.832 e 52.488 FE/t.",
              "A geração é distribuída em até **5.832 FE/t por lado**.",
              "Capacidade real no código: **512.000 FE**."
            ]
          },
          {
            title: "Config",
            list: [
              "A config traz `solar_energy_capacity = 64000` e `solar_energy_transfer = 512000`, valores legados/trocados em relação ao código.",
              "A wiki descreve o comportamento efetivo do código."
            ]
          }
        ]
      },
      {
        id: "battery",
        name: "Bateria de Energia",
        icon: "fas fa-battery-full",
        src: "../assets/infinity/blocks/battery.png",
        alt: "Bateria de Energia",
        sub: "Armazenamento",
        desc: "A **Bateria de Energia** armazena grandes quantidades de FE e pode ser usada como buffer entre geradores e máquinas.",
        how: [
          {
            title: "Números",
            list: [
              "Capacidade base: **540.000.000 FE**.",
              "Transferência base: **512.000 FE/t**.",
              "Capacidade escala com `((level+1)/10)^1.5`.",
              "Transferência escala com `((level+1)/10)^1.2`."
            ]
          }
        ]
      },
      {
        id: "compactor",
        name: "Compactador",
        icon: "fas fa-cubes",
        src: "../assets/infinity/blocks/compactor.png",
        alt: "Compactador",
        sub: "3×3×3 manual",
        desc: "O **Compactador** lê um cubo 3×3×3 (27 posições): **26 blocos** ao redor e **um item jogado no chão no centro**. Ele não usa energia nem upgrades e é acionado por um pulso de redstone.",
        how: [
          {
            title: "Montagem",
            list: [
              "Monte o cubo 3×3×3 sobre o Compactador; as 8 posições ao redor dele viram barreiras automaticamente.",
              "Preencha as 26 posições externas com os blocos da receita.",
              "Jogue no chão, no centro do cubo, o item da receita: ele precisa ser uma pilha de exatamente **1** e ocupa a 27ª entrada.",
              "A área precisa estar limpa; caso contrário o Compactador fica inativo."
            ]
          },
          {
            title: "Ordem de leitura",
            list: [
              "A leitura é de baixo para cima.",
              "Em cada camada, norte→sul e, em cada linha, oeste→leste.",
              "Emita um pulso de redstone: os blocos são destruídos, o item é consumido e o resultado é ejetado no topo do cubo."
            ]
          }
        ],
        prints: [
          {
            src: "../assets/infinity/prints/compactor_gui.png",
            alt: "Interface do Compactador",
            caption: "Exemplo de receita: monte o padrão 3×3×3, defina a ordem e emita um pulso de redstone para compactar.",
            gui: true
          }
        ],
        recipe: {
          title: "Receita de exemplo (JSON) • factory.json",
          code: {
            type: "infinity_nexus_mod:compacting",
            ingredients: [
              "minecraft:polished_basalt",
              "minecraft:polished_basalt",
              "minecraft:polished_basalt",
              "minecraft:polished_basalt",
              "minecraft:polished_basalt",
              "minecraft:polished_basalt",
              "minecraft:polished_basalt",
              "minecraft:polished_basalt",
              "minecraft:polished_basalt",
              "minecraft:obsidian",
              "minecraft:obsidian",
              "minecraft:obsidian",
              "minecraft:obsidian",
              "#infinity_nexus_mod:machine_tier_6",
              "minecraft:obsidian",
              "minecraft:obsidian",
              "minecraft:obsidian",
              "minecraft:obsidian",
              "minecraft:quartz_block",
              "minecraft:quartz_block",
              "minecraft:quartz_block",
              "minecraft:quartz_block",
              "minecraft:gold_block",
              "minecraft:quartz_block",
              "minecraft:quartz_block",
              "minecraft:quartz_block",
              "minecraft:quartz_block"
            ],
            output: {
              id: "infinity_nexus_mod:factory",
              count: 1
            }
          }
        }
      },
      {
        id: "compactor_auto",
        name: "Auto Compactador",
        icon: "fas fa-arrows-spin",
        src: "../assets/infinity/blocks/compactor_auto.png",
        alt: "Auto Compactador",
        sub: "Compactação automática",
        desc: "O **Auto Compactador** automatiza a compactação 3×3×3. Ele tem 27 slots de entrada e um de saída.",
        how: [
          {
            title: "Números",
            list: [
              "Entradas: 0–26 (27 slots).",
              "Saída: 27.",
              "Componente: 28.",
              "Tempo: **480 ticks** por operação.",
              "Energia: **16.000 FE** por operação.",
              "Capacidade: **64.000 FE**; transferência: **512.000 FE/t**."
            ]
          }
        ],
        recipe: {
          title: "Receita de exemplo (JSON) • factory.json",
          code: {
            type: "infinity_nexus_mod:compacting",
            ingredients: [
              "minecraft:polished_basalt",
              "minecraft:polished_basalt",
              "minecraft:polished_basalt",
              "minecraft:polished_basalt",
              "minecraft:polished_basalt",
              "minecraft:polished_basalt",
              "minecraft:polished_basalt",
              "minecraft:polished_basalt",
              "minecraft:polished_basalt",
              "minecraft:obsidian",
              "minecraft:obsidian",
              "minecraft:obsidian",
              "minecraft:obsidian",
              "#infinity_nexus_mod:machine_tier_6",
              "minecraft:obsidian",
              "minecraft:obsidian",
              "minecraft:obsidian",
              "minecraft:obsidian",
              "minecraft:quartz_block",
              "minecraft:quartz_block",
              "minecraft:quartz_block",
              "minecraft:quartz_block",
              "minecraft:gold_block",
              "minecraft:quartz_block",
              "minecraft:quartz_block",
              "minecraft:quartz_block",
              "minecraft:quartz_block"
            ],
            output: {
              id: "infinity_nexus_mod:factory",
              count: 1
            }
          }
        }
      },
      {
        id: "fermentation_barrel",
        name: "Barril de Fermentação",
        icon: "fas fa-wine-bottle",
        src: "../assets/infinity/blocks/fermentation_barrel.png",
        alt: "Barril de Fermentação",
        sub: "Fermentação",
        desc: "O **Barril de Fermentação** processa frutas, caldo de cana e outros líquidos em álcool, vinho e vinagre.",
        how: [
          {
            title: "Funcionamento",
            list: [
              "Quatro slots.",
              "Tanque de entrada e saída de **8.000 mB** cada.",
              "Não aceita upgrades.",
              "Coloque mycelium abaixo para dobrar a velocidade."
            ]
          }
        ],
        prints: [
          {
            src: "../assets/infinity/prints/fermentation_barrel_gui.png",
            alt: "Interface do Barril de Fermentação",
            caption: "Exemplo de receita: processe frutas, caldo de cana e outros líquidos com mycelium abaixo para acelerar.",
            gui: true
          }
        ],
        recipe: {
          title: "Receita de exemplo (JSON) • bio_plastic.json",
          code: {
            type: "infinity_nexus_mod:fermentation",
            duration: 240,
            fluidInput: {
              id: "infinity_nexus_mod:potato_juice_water_fluid",
              amount: 250
            },
            ingredients: [
              { ingredient: "infinity_nexus_mod:strainer", count: 1 }
            ],
            output: {
              id: "infinity_nexus_mod:starch",
              count: 1
            }
          }
        }
      },
      {
        id: "tank",
        name: "Tanque de Líquido",
        icon: "fas fa-database",
        src: "../assets/infinity/blocks/tank.png",
        alt: "Tanque de Líquido",
        sub: "Armazenamento de fluidos",
        desc: "O **Tanque de Líquido** armazena até **16.000.000 mB** de um fluido. Pode ficar infinito quando cheio, conforme a config.",
        how: [
          {
            title: "Detalhes",
            list: [
              "Capacidade: **16.000.000 mB**.",
              "Modo infinito quando cheio: `tank_can_endless = true`.",
              "A lista `blacklist_tank_fluids` impede fluidos específicos de ficarem infinitos.",
              "O modo `blacklist_tank_fluids_toggle` alterna entre blacklist e whitelist."
            ]
          }
        ]
      },
      {
        id: "translocator",
        name: "Translocador de Itens",
        icon: "fas fa-right-left",
        src: "../assets/infinity/blocks/translocator.png",
        alt: "Translocador de Itens",
        sub: "Logística de itens",
        desc: "O **Translocador de Itens** move itens entre inventários. Ele precisa da Ampliação de Ejetor para enviar e aceita links de coordenadas.",
        how: [
          {
            title: "Detalhes",
            list: [
              "Um slot de filtro.",
              "Alcance máximo: **100 blocos**.",
              "Delay: **20 ticks**; itens recebidos de outro translocador ignoram **15 ticks**.",
              "Até **9 links** por translocador.",
              "A automação por Pusher é necessária para enviar."
            ]
          }
        ]
      },
      {
        id: "translocator_energy",
        name: "Translocador de Energia",
        icon: "fas fa-bolt-lightning",
        src: "../assets/infinity/blocks/translocator_energy.png",
        alt: "Translocador de Energia",
        sub: "Logística de energia",
        desc: "O **Translocador de Energia** move FE entre máquinas e baterias.",
        how: [
          {
            title: "Detalhes",
            list: [
              "Buffer interno: **1.240.000 FE**.",
              "Alcance, delay e links seguem as mesmas regras do translocador de itens.",
              "Também aceita link de coordenadas."
            ]
          }
        ]
      },
      {
        id: "translocator_fluid",
        name: "Translocador de Líquido",
        icon: "fas fa-faucet-drip",
        src: "../assets/infinity/blocks/translocator_fluid.png",
        alt: "Translocador de Líquido",
        sub: "Logística de fluidos",
        desc: "O **Translocador de Líquido** move fluidos entre tanques e máquinas.",
        how: [
          {
            title: "Detalhes",
            list: [
              "Buffer interno: **10.000 mB**.",
              "Usa a mesma mecânica de links, alcance e delay dos outros translocadores.",
              "Pode ser configurado para enviar ou receber."
            ]
          }
        ]
      },
      {
        id: "placer",
        name: "Colocador de Blocos",
        icon: "fas fa-arrow-down-up-across-line",
        src: "../assets/infinity/blocks/placer.png",
        alt: "Colocador de Blocos",
        sub: "Colocação automática",
        desc: "O **Colocador de Blocos** posiciona blocos automaticamente à frente, usando um componente de nível.",
        how: [
          {
            title: "Detalhes",
            list: [
              "Tempo base: **20 ticks** por operação.",
              "Não coloca blocos com dados (NBT) nem itens da lista `list_of_non_placeable_blocks`.",
              "A lista padrão bloqueia `minecraft:redstone`."
            ]
          }
        ]
      },
      {
        id: "display",
        name: "Exibidor de itens",
        icon: "fas fa-rotate",
        src: "../assets/infinity/blocks/display.png",
        alt: "Exibidor de itens",
        sub: "Exibição",
        desc: "O **Exibidor de itens** gira e mostra um item. A velocidade de rotação é configurável.",
        how: [
          {
            title: "Detalhes",
            list: [
              "Velocidade padrão: **0,05**.",
              "Configurável de 0,0 a 1,0.",
              "Use para expor itens em lojas, museus e builds."
            ]
          }
        ]
      },
      {
        id: "depot",
        name: "Depósito",
        icon: "fas fa-display",
        src: "../assets/infinity/blocks/depot.png",
        alt: "Depósito",
        sub: "Exibição simples",
        desc: "O **Depósito** exibe o item colocado acima como um item flutuante. O item não pode ser coletado.",
        how: [
          {
            title: "Uso",
            list: [
              "Clique com o item para colocá-lo no depósito.",
              "Clique novamente para trocar ou remover.",
              "O **Depósito de Pedra** cobre uma área 3×3."
            ]
          }
        ]
      },
      {
        id: "depot_stone",
        name: "Depósito de Pedra",
        icon: "fas fa-table-cells",
        src: "../assets/infinity/blocks/depot_stone.png",
        alt: "Depósito de Pedra",
        sub: "Exibição 3×3",
        desc: "O **Depósito de Pedra** é uma versão ampliada do Depósito, cobrindo uma área 3×3.",
        how: [
          {
            title: "Uso",
            list: [
              "Coloque o item para exibi-lo acima da área.",
              "O item exibido não pode ser coletado.",
              "Ideal para exposições e decoração."
            ]
          }
        ]
      },
      {
        id: "mob_crusher",
        name: "Matador de Mobs",
        icon: "fas fa-skull",
        src: "../assets/infinity/blocks/mob_crusher.png",
        alt: "Matador de Mobs",
        sub: "Farm de mobs",
        desc: "O **Matador de Mobs** mata mobs em uma área ao redor da máquina, coleta drops e pode usar uma espada no slot de arma.",
        how: [
          {
            title: "Slots",
            list: [
              "Saídas: 0–8.",
              "Upgrades: 9–12.",
              "Componente: 13.",
              "Espada: 14.",
              "Link: 15.",
              "Combustível: 16."
            ]
          },
          {
            title: "Números",
            list: [
              "Constantes da classe: **60.000 FE** de capacidade, **640 FE/t** de transferência e **32 FE** de requisito.",
              "Progresso máximo: **20 ticks**.",
              "Tanque: **10.000 mB**.",
              "Config padrão: **600.000 FE** e **20 ticks**.",
              "`mob_crusher_kill_named_mobs = false` por padrão.",
              "A área cresce com o nível: Redstone 3×3, Básico 5×5 e assim por diante (largura 2×nível+1; altura 4)."
            ]
          }
        ]
      }
    ],
    commands: [
      { command: "/inm hand", description: "Mostra o ID, a contagem, o dano/meta e os componentes do item na mão." },
      { command: "/inm reloadStructures", description: "Recarrega as estruturas usando StructureLoader.loadStructures()." },
      { command: "/inm pedestals", description: "Mostra ou gerencia os pedestais do Infusor." }
    ],
    config: [
      { key: "assembler_energy_capacity", default: "600000", description: "Capacidade de energia da Fabricadora." },
      { key: "assembler_energy_transfer", default: "600000", description: "Transferência de energia da Fabricadora por tick." },
      { key: "assembler_energy_request", default: "32", description: "Energia gasta por estágio da receita na Fabricadora." },
      { key: "assembler_fluid_capacity", default: "10000", description: "Capacidade de fluido da Fabricadora." },
      { key: "assembler_minimum_tick", default: "1", description: "Menor tempo de operação da Fabricadora." },
      { key: "crusher_energy_capacity", default: "600000", description: "Capacidade de energia do Triturador." },
      { key: "crusher_energy_transfer", default: "600000", description: "Transferência de energia do Triturador por tick." },
      { key: "crusher_energy_request", default: "32", description: "Energia gasta por estágio da receita no Triturador." },
      { key: "crusher_minimum_tick", default: "1", description: "Menor tempo de operação do Triturador." },
      { key: "factory_energy_capacity", default: "600000", description: "Capacidade de energia da Fábrica." },
      { key: "factory_energy_transfer", default: "600000", description: "Transferência de energia da Fábrica por tick." },
      { key: "factory_energy_request", default: "32", description: "Energia gasta por estágio da receita na Fábrica." },
      { key: "factory_minimum_tick", default: "1", description: "Menor tempo de operação da Fábrica." },
      { key: "generator_energy_capacity", default: "600000", description: "Capacidade de energia do Gerador." },
      { key: "generator_energy_transfer", default: "600000", description: "Transferência de energia do Gerador por tick." },
      { key: "matter_condenser_energy_capacity", default: "2147483640", description: "Capacidade de energia do Condensador de Matéria." },
      { key: "matter_condenser_energy_transfer", default: "214748364", description: "Transferência de energia do Condensador de Matéria." },
      { key: "matter_condenser_energy_request", default: "1", description: "Energia gasta por estágio no Condensador." },
      { key: "matter_condenser_maximum_catalyst_storage", default: "500000", description: "Máximo de Matéria Residual armazenada no Condensador." },
      { key: "miner_energy_capacity", default: "600000", description: "Capacidade de energia da Mineradora." },
      { key: "miner_energy_transfer", default: "600000", description: "Transferência de energia da Mineradora." },
      { key: "miner_experience_capacity", default: "10000", description: "Capacidade de experiência da Mineradora." },
      { key: "miner_tier_crystal_chance", default: "100", description: "Chance base do cristal de próximo nível da Mineradora." },
      { key: "miner_old_tier_crystal_chance", default: "100", description: "Multiplicador legado da chance de cristal por nível." },
      { key: "miner_minimum_tick", default: "1", description: "Menor tempo de operação da Mineradora." },
      { key: "mob_crusher_energy_capacity", default: "600000", description: "Capacidade de energia do Matador de Mobs." },
      { key: "mob_crusher_energy_transfer", default: "600000", description: "Transferência de energia do Matador de Mobs." },
      { key: "mob_crusher_energy_require", default: "600000", description: "Energia exigida por operação do Matador de Mobs." },
      { key: "mob_crusher_experience_capacity", default: "10000", description: "Capacidade de experiência do Matador de Mobs." },
      { key: "mob_crusher_work_slow", default: "20", description: "Tempo de trabalho do Matador de Mobs em ticks." },
      { key: "mob_crusher_kill_named_mobs", default: "false", description: "Se verdadeiro, mata mobs com nome." },
      { key: "press_energy_capacity", default: "600000", description: "Capacidade de energia da Prensa." },
      { key: "press_energy_transfer", default: "600000", description: "Transferência de energia da Prensa." },
      { key: "press_minimum_tick", default: "1", description: "Menor tempo de operação da Prensa." },
      { key: "recycler_energy_capacity", default: "600000", description: "Capacidade de energia do Reciclador." },
      { key: "recycler_energy_transfer", default: "320000", description: "Transferência de energia do Reciclador." },
      { key: "recycler_energy_require", default: "1500", description: "Energia gasta por item no Reciclador." },
      { key: "recycler_minimum_tick", default: "1", description: "Menor tempo de operação do Reciclador." },
      { key: "smelter_energy_capacity", default: "600000", description: "Capacidade de energia da Smeltery." },
      { key: "smelter_energy_transfer", default: "320000", description: "Transferência de energia da Smeltery." },
      { key: "smelter_energy_require", default: "32", description: "Energia gasta por estágio na Smeltery." },
      { key: "smelter_minimum_tick", default: "1", description: "Menor tempo de operação da Smeltery." },
      { key: "solar_energy_capacity", default: "64000", description: "Capacidade configurada do Painel Solar (legado/trocado em relação ao código)." },
      { key: "solar_energy_transfer", default: "512000", description: "Transferência configurada do Painel Solar (legado/trocado em relação ao código)." },
      { key: "battery_energy_capacity", default: "540000000", description: "Capacidade base da Bateria de Energia." },
      { key: "battery_energy_transfer", default: "512000", description: "Transferência base da Bateria de Energia." },
      { key: "compactor_auto_energy_capacity", default: "64000", description: "Capacidade de energia do Auto Compactador." },
      { key: "compactor_auto_energy_transfer", default: "512000", description: "Transferência de energia do Auto Compactador." },
      { key: "squeezer_energy_capacity", default: "600000", description: "Capacidade de energia do Espremedor." },
      { key: "squeezer_energy_transfer", default: "600000", description: "Transferência de energia do Espremedor." },
      { key: "squeezer_fluid_capacity", default: "10000", description: "Capacidade de fluido do Espremedor." },
      { key: "squeezer_minimum_tick", default: "1", description: "Menor tempo de operação do Espremedor." },
      { key: "list_of_non_placeable_blocks", default: "[\"minecraft:redstone\"]", description: "Blocos que o Colocador não pode colocar." },
      { key: "display_rotation_speed_multiplier", default: "0.05", description: "Velocidade de rotação dos itens no Exibidor (0,0 a 1,0)." },
      { key: "tank_capacity", default: "16000000", description: "Capacidade do Tanque de Líquido em mB." },
      { key: "tank_can_endless", default: "true", description: "Permite que o tanque fique infinito quando cheio." },
      { key: "blacklist_tank_fluids_toggle", default: "false", description: "false = blacklist; true = whitelist de fluidos do tanque." },
      { key: "blacklist_tank_fluids", default: "[\"infinity_nexus_mod:sugarcane_juice_water_fluid\", \"infinity_nexus_mod:wine_water_fluid\", \"infinity_nexus_mod:potato_juice_water_fluid\", \"infinity_nexus_mod:vinegar_water_fluid\"]", description: "Fluidos que não podem ficar infinitos no tanque." },
      { key: "translocator_delay", default: "20", description: "Ticks entre operações do translocador." },
      { key: "translocator_range_limit", default: "100", description: "Distância máxima de envio do translocador." },
      { key: "translocator_skip_progress", default: "15", description: "Ticks ignorados ao receber item de outro translocador." },
      { key: "list_of_structures_to_sync", default: "[\"hephestus_forge\"]", description: "Estruturas sincronizadas entre cliente e servidor." },
      { key: "list_of_ignored_blockstates", default: "[\"age\", \"stage\", \"moisture\", ...]", description: "Propriedades ignoradas ao colar estruturas." },
      { key: "enable_creativity_orb", default: "true", description: "Ativa o Orbe de Criatividade." },
      { key: "enable_decorative_orb", default: "true", description: "Ativa o Orbe de Decoração." },
      { key: "enable_exploration_orb", default: "true", description: "Ativa o Orbe de Exploração." },
      { key: "enable_magic_orb", default: "true", description: "Ativa o Orbe de Mágica." },
      { key: "enable_resource_orb", default: "true", description: "Ativa o Orbe de Recurso." },
      { key: "enable_technology_orb", default: "true", description: "Ativa o Orbe de Tecnologia." },
      { key: "toolkit_component_durability", default: "true", description: "Define se ações automáticas da Toolkit consomem durabilidade do componente." }
    ],
    configFile: "config/InfinityNexus/config.toml",
    configCode: [
      "assembler_energy_capacity = 600000",
      "assembler_energy_transfer = 600000",
      "assembler_energy_request = 32",
      "assembler_fluid_capacity = 10000",
      "assembler_minimum_tick = 1",
      "crusher_energy_capacity = 600000",
      "crusher_energy_transfer = 600000",
      "crusher_energy_request = 32",
      "crusher_minimum_tick = 1",
      "factory_energy_capacity = 600000",
      "factory_energy_transfer = 600000",
      "factory_energy_request = 32",
      "factory_minimum_tick = 1",
      "generator_energy_capacity = 600000",
      "generator_energy_transfer = 600000",
      "matter_condenser_energy_capacity = 2147483640",
      "matter_condenser_energy_transfer = 214748364",
      "matter_condenser_energy_request = 1",
      "matter_condenser_maximum_catalyst_storage = 500000",
      "miner_energy_capacity = 600000",
      "miner_energy_transfer = 600000",
      "miner_experience_capacity = 10000",
      "miner_tier_crystal_chance = 100",
      "miner_old_tier_crystal_chance = 100",
      "miner_minimum_tick = 1",
      "mob_crusher_energy_capacity = 600000",
      "mob_crusher_energy_transfer = 600000",
      "mob_crusher_energy_require = 600000",
      "mob_crusher_experience_capacity = 10000",
      "mob_crusher_work_slow = 20",
      "mob_crusher_kill_named_mobs = false",
      "press_energy_capacity = 600000",
      "press_energy_transfer = 600000",
      "press_minimum_tick = 1",
      "recycler_energy_capacity = 600000",
      "recycler_energy_transfer = 320000",
      "recycler_energy_require = 1500",
      "recycler_minimum_tick = 1",
      "smelter_energy_capacity = 600000",
      "smelter_energy_transfer = 320000",
      "smelter_energy_require = 32",
      "smelter_minimum_tick = 1",
      "solar_energy_capacity = 64000",
      "solar_energy_transfer = 512000",
      "battery_energy_capacity = 540000000",
      "battery_energy_transfer = 512000",
      "compactor_auto_energy_capacity = 64000",
      "compactor_auto_energy_transfer = 512000",
      "squeezer_energy_capacity = 600000",
      "squeezer_energy_transfer = 600000",
      "squeezer_fluid_capacity = 10000",
      "squeezer_minimum_tick = 1",
      "list_of_non_placeable_blocks = [\"minecraft:redstone\"]",
      "display_rotation_speed_multiplier = 0.05",
      "tank_capacity = 16000000",
      "tank_can_endless = true",
      "blacklist_tank_fluids_toggle = false",
      "blacklist_tank_fluids = [\"infinity_nexus_mod:sugarcane_juice_water_fluid\", \"infinity_nexus_mod:wine_water_fluid\", \"infinity_nexus_mod:potato_juice_water_fluid\", \"infinity_nexus_mod:vinegar_water_fluid\"]",
      "translocator_delay = 20",
      "translocator_range_limit = 100",
      "translocator_skip_progress = 15",
      "list_of_structures_to_sync = [\"hephestus_forge\"]",
      "list_of_ignored_blockstates = [\"age\", \"stage\", \"moisture\", \"growth\", \"germinating\", \"level\", \"layers\", \"honey_level\", \"eggs\", \"pickles\", \"bites\", \"berries\", \"charges\", \"flower_amount\", \"power\", \"triggered\", \"enabled\", \"lit\", \"signal_fire\", \"has_book\", \"has_record\", \"damage\", \"rotation\", \"note\", \"attachment\", \"hanging\", \"drag\", \"shrieking\", \"bloom\", \"candles\", \"conditional\", \"delay\", \"locked\", \"mode\", \"scroll\", \"shape\", \"short\", \"unstable\"]",
      "enable_creativity_orb = true",
      "enable_decorative_orb = true",
      "enable_exploration_orb = true",
      "enable_magic_orb = true",
      "enable_resource_orb = true",
      "enable_technology_orb = true",
      "toolkit_component_durability = true"
    ].join("\n"),
    info: [
      { icon: "fas fa-tag", label: "Nome", value: "Infinity Nexus Mod" },
      { icon: "fas fa-barcode", label: "ID", value: "infinity_nexus_mod" },
      { icon: "fas fa-star", label: "Categoria", value: "Principal" },
      { icon: "fas fa-user", label: "Autor", value: "Reavik" },
      { icon: "fas fa-gamepad", label: "Minecraft", value: "26.1.2" },
      { icon: "fas fa-code", label: "NeoForge", value: "26.1.2.124" },
      { icon: "fas fa-tag", label: "Versão", value: "7.1.3-26.1.2" },
      {
        icon: "fas fa-cubes",
        label: "Dependências",
        items: [
          { name: "Infinity Nexus Core", required: true },
          { name: "Infinity Nexus Miner", required: true }
        ]
      },
      { icon: "fas fa-cubes-stacked", label: "Blocos", count: "blocos" },
      { icon: "fas fa-gem", label: "Itens", count: "itens" },
      { icon: "fas fa-industry", label: "Máquinas", value: "24" },
      { icon: "fas fa-sliders", label: "Config", value: "config/InfinityNexus/config.toml" },
      {
        icon: "fas fa-code-branch",
        label: "Versões",
        badge: "versions",
        badgeAlt: "Versões disponíveis do mod"
      },
      {
        icon: "fas fa-download",
        label: "Downloads",
        badge: "downloads",
        badgeAlt: "Total de downloads do mod"
      }
    ]
  };

  var FLAT_BLOCK_IDS = {
    aluminum_machine_casing: 1, brass_machine_casing: 1, bronze_machine_casing: 1,
    glass_machine_casing: 1, industrial_machine_casing: 1, infinity_machine_casing: 1,
    lead_machine_casing: 1, nickel_machine_casing: 1, plastic_machine_casing: 1,
    silver_machine_casing: 1, steel_machine_casing: 1, tin_machine_casing: 1,
    tech_pedestal: 1, magic_pedestal: 1, creativity_pedestal: 1, decor_pedestal: 1,
    exploration_pedestal: 1, resource_pedestal: 1,
    voxel_cube: 1, display: 1, depot: 1, depot_stone: 1, catwalk: 1,
    entity_centralizer: 1, entity_display: 1
  };
  var FLAT_MACHINES = {
    factory: 1, compactor: 1, compactor_auto: 1, tank: 1, fermentation_barrel: 1,
    translocator: 1, translocator_energy: 1, translocator_fluid: 1,
    infuser: 1, display: 1, depot: 1, depot_stone: 1
  };

  function markFlatEntries(entries) {
    (entries || []).forEach(function (entry) {
      var key = entry.id ? entry.id.split(":").pop() : "";
      if (FLAT_BLOCK_IDS[key]) entry.type = "image";
    });
  }

  data.sections.forEach(function (section) {
    markFlatEntries(section.entries);
    (section.groups || []).forEach(function (group) {
      markFlatEntries(group.entries);
      (group.subgroups || []).forEach(function (sub) {
        markFlatEntries(sub.entries);
      });
    });
  });

  (data.machines || []).forEach(function (machine) {
    if (FLAT_MACHINES[machine.id]) machine.flat = true;
  });

  root.INFINITY_DATA = data;
})(window);
