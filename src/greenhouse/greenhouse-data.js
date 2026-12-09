window.GREENHOUSE_DATA = {
  mod: {
    name: "Infinity Nexus Greenhouse",
    id: "infinity_nexus_greenhouse",
    category: "Recursos",
    author: "Reavik",
    curseId: 1297004
  },

  prints: [
    {
      src: "../assets/greenhouse/prints/gallery.png",
      alt: "Estufa em funcionamento com plantações",
      caption: "Estufa em funcionamento (imagem oficial do Modrinth)."
    },
    {
      src: "../assets/greenhouse/prints/greenhouse.png",
      alt: "Interior da estufa com plantações e aldeão",
      caption: "Interior da estufa com plantações e aldeão agricultor."
    },
    {
      src: "../assets/greenhouse/gui/gui.png",
      alt: "Interface da estufa",
      caption: "Interface da estufa."
    }
  ],

  sections: [
    {
      key: "blocos",
      title: "Blocos",
      icon: "fas fa-cube",
      desc: "O bloco da estufa. Passe o mouse sobre o card para ver os detalhes.",
      groups: [
        {
          key: "maquinas",
          title: "Estufa",
          icon: "fas fa-seedling",
          entries: [
            {
              id: "infinity_nexus_greenhouse:greenhouse",
              name: "Estufa",
              src: "../assets/greenhouse/blocks/machine_top.png",
              alt: "Estufa",
              type: "3d",
              sub: "Máquina multibloco",
              faces: {
                top: "machine_top.png",
                front: "machine_side_0.png",
                right: "machine_side_0.png"
              },
              desc: "Bloco principal do mod. Colhe plantações dentro de uma sala fechada e processa as receitas de estufa usando um componente de tier.",
              obtain: "Craftada com vidro, concreto preto, cobre e lama.\nColoque a estufa fazendo parte da vedação da sala; o interior é calculado automaticamente a partir dela."
            }
          ]
        }
      ]
    },
    {
      key: "itens",
      title: "Itens",
      icon: "fas fa-gem",
      desc: "Upgrades, componentes e ferramentas usados pela estufa. Passe o mouse sobre um card para ver os detalhes.",
      groups: [
        {
          key: "upgrades_estufa",
          title: "Upgrades da Estufa",
          icon: "fas fa-arrow-up",
          desc: "Upgrades próprios do mod, craftados com cobre e redstone.",
          entries: [
            {
              name: "Fertilizante",
              id: "infinity_nexus_greenhouse:fertilizer_upgrade",
              src: "../assets/greenhouse/items/fertilizer_upgrade.png",
              alt: "Upgrade de Fertilizante",
              type: "item",
              sub: "Upgrade",
              desc: "Aplica bone meal automaticamente nas plantações da área.",
              obtain: "Craftado com bone meal, cobre e redstone (B A B / A C A / B A B).\nExige bone meal no slot de fertilizante."
            },
            {
              name: "Irrigação",
              id: "infinity_nexus_greenhouse:irrigate_upgrade",
              src: "../assets/greenhouse/items/irrigate_upgrade.png",
              alt: "Upgrade de Irrigação",
              type: "item",
              sub: "Upgrade",
              desc: "Hidrata os blocos de farmland da área consumindo água do tanque interno.",
              obtain: "Craftado com vidro, cobre e redstone (B A B / A C A / B A B).\nA estufa também consegue transformar terra em farmland com uma enxada no slot 14."
            },
            {
              name: "Plantio",
              id: "infinity_nexus_greenhouse:planter_upgrade",
              src: "../assets/greenhouse/items/planter_upgrade.png",
              alt: "Upgrade de Plantio",
              type: "item",
              sub: "Upgrade",
              desc: "Planta sementes automaticamente quando há sementes no slot de sementes.",
              obtain: "Craftado com sementes de trigo, cobre e redstone (B A B / A C A / B A B)."
            },
            {
              name: "Coletor",
              id: "infinity_nexus_greenhouse:collector_upgrade",
              src: "../assets/greenhouse/items/collector_upgrade.png",
              alt: "Upgrade de Coletor",
              type: "item",
              sub: "Upgrade",
              desc: "Recolhe itens caídos dentro da área e os envia para o inventário da estufa.",
              obtain: "Craftado com ender pearl, cobre e redstone (B A B / A C A / B A B)."
            },
            {
              name: "Saída Secundária",
              id: "infinity_nexus_greenhouse:secondary_output_upgrade",
              src: "../assets/greenhouse/items/secondary_output_upgrade.png",
              alt: "Upgrade de Saída Secundária",
              type: "item",
              sub: "Upgrade",
              desc: "Aumenta em +25% a chance dos drops secundários de cada receita.",
              obtain: "Craftado com estrela do Nether, cobre e esmeralda (B A B / A C A / B A B).\nPode ser instalado até 4 vezes: +100% no total."
            }
          ]
        },
        {
          key: "upgrades_core",
          title: "Upgrades do Core",
          icon: "fas fa-microchip",
          desc: "Upgrades compartilhados do Infinity Nexus Core.",
          entries: [
            {
              name: "Velocidade",
              id: "infinity_nexus_core:speed_upgrade",
              src: "../assets/core/items/speed_upgrade.png",
              alt: "Upgrade de Velocidade",
              type: "item",
              sub: "Core",
              desc: "Acelera as operações da estufa, reduzindo o tempo por colheita.",
              obtain: "Craftado no Infinity Nexus Core."
            },
            {
              name: "Força",
              id: "infinity_nexus_core:strength_upgrade",
              src: "../assets/core/items/strength_upgrade.png",
              alt: "Upgrade de Força",
              type: "item",
              sub: "Core",
              desc: "Aumenta a força da máquina. No cálculo da estufa, cada upgrade adiciona +10 FE ao custo de energia.",
              obtain: "Craftado no Infinity Nexus Core."
            },
            {
              name: "Muffler",
              id: "infinity_nexus_core:muffler_upgrade",
              src: "../assets/core/items/muffler_upgrade.png",
              alt: "Upgrade Muffler",
              type: "item",
              sub: "Core",
              desc: "Silencia os sons da estufa.",
              obtain: "Craftado no Infinity Nexus Core."
            },
            {
              name: "Pusher",
              id: "infinity_nexus_core:pusher_upgrade",
              src: "../assets/core/items/pusher_upgrade.png",
              alt: "Upgrade Pusher",
              type: "item",
              sub: "Core",
              desc: "Ejeta os itens para o inventário acima ou para a direção configurada no upgrade.",
              obtain: "Craftado no Infinity Nexus Core."
            },
            {
              name: "Ferramenta de Linkagem",
              id: "infinity_nexus_core:linking_tool",
              src: "../assets/core/items/linking_tool.png",
              alt: "Ferramenta de Linkagem",
              type: "item",
              sub: "Core",
              desc: "Conecta a estufa a inventários para enviar os itens colhidos automaticamente.",
              obtain: "Craftada no Infinity Nexus Core.\nColoque no slot 15 da estufa para ativar o link."
            }
          ]
        },
        {
          key: "componentes",
          title: "Componentes",
          icon: "fas fa-layer-group",
          desc: "Definem o tier da estufa e a área interna máxima. Vêm do Infinity Nexus Core.",
          entries: [
            {
              name: "Redstone",
              id: "infinity_nexus_core:redstone_component",
              src: "../assets/core/items/redstone_component.png",
              alt: "Componente de Redstone",
              type: "item",
              sub: "Nível 1",
              desc: "Área interna de até 50 blocos.",
              obtain: "Craftado no Infinity Nexus Core.\nColocado no slot de componente."
            },
            {
              name: "Básico",
              id: "infinity_nexus_core:basic_component",
              src: "../assets/core/items/basic_component.png",
              alt: "Componente Básico",
              type: "item",
              sub: "Nível 2",
              desc: "Área interna de até 100 blocos.",
              obtain: "Craftado no Infinity Nexus Core.\nColocado no slot de componente."
            },
            {
              name: "Reforçado",
              id: "infinity_nexus_core:reinforced_component",
              src: "../assets/core/items/reinforced_component.png",
              alt: "Componente Reforçado",
              type: "item",
              sub: "Nível 3",
              desc: "Área interna de até 200 blocos.",
              obtain: "Craftado no Infinity Nexus Core.\nColocado no slot de componente."
            },
            {
              name: "Lógico",
              id: "infinity_nexus_core:logic_component",
              src: "../assets/core/items/logic_component.png",
              alt: "Componente Lógico",
              type: "item",
              sub: "Nível 4",
              desc: "Área interna de até 300 blocos.",
              obtain: "Craftado no Infinity Nexus Core.\nColocado no slot de componente."
            },
            {
              name: "Avançado",
              id: "infinity_nexus_core:advanced_component",
              src: "../assets/core/items/advanced_component.png",
              alt: "Componente Avançado",
              type: "item",
              sub: "Nível 5",
              desc: "Área interna de até 400 blocos.",
              obtain: "Craftado no Infinity Nexus Core.\nColocado no slot de componente."
            },
            {
              name: "Refinado",
              id: "infinity_nexus_core:refined_component",
              src: "../assets/core/items/refined_component.png",
              alt: "Componente Refinado",
              type: "item",
              sub: "Nível 6",
              desc: "Área interna de até 600 blocos.",
              obtain: "Craftado no Infinity Nexus Core.\nColocado no slot de componente."
            },
            {
              name: "Integral",
              id: "infinity_nexus_core:integral_component",
              src: "../assets/core/items/integral_component.png",
              alt: "Componente Integral",
              type: "item",
              sub: "Nível 7",
              desc: "Área interna de até 800 blocos.",
              obtain: "Craftado no Infinity Nexus Core.\nColocado no slot de componente."
            },
            {
              name: "Ancestral",
              id: "infinity_nexus_core:ancestral_component",
              src: "../assets/core/items/ancestral_component.png",
              alt: "Componente Ancestral",
              type: "item",
              sub: "Nível 8",
              desc: "Área interna de até 1000 blocos.",
              obtain: "Craftado no Infinity Nexus Core.\nColocado no slot de componente."
            },
            {
              name: "Infinity",
              id: "infinity_nexus_core:infinity_component",
              src: "../assets/core/items/infinity_component.png",
              alt: "Componente Infinity",
              type: "item",
              sub: "Nível 9",
              desc: "Área interna de até 1200 blocos.",
              obtain: "Craftado no Infinity Nexus Core.\nColocado no slot de componente."
            }
          ]
        }
      ]
    }
  ],

  machines: [
    {
      id: "greenhouse",
      icon: "fas fa-seedling",
      src: "../assets/greenhouse/logo.png",
      alt: "Estufa",
      name: "Estufa",
      sub: "Multibloco • colheita automática",
      desc: "Colhe plantações maduras dentro de uma sala fechada e as converte pelas receitas de estufa. O componente define o tier e a área máxima; luz, vedação e um aldeão agricultor são obrigatórios.",
      how: [
        {
          title: "Requisitos para funcionar",
          list: [
            "**Redstone desligado** — um sinal ativo pausa a máquina.",
            "**Componente** no slot 13 — define o tier e a área máxima.",
            "**Energia** (150.000 FE) ou combustível sólido no slot 16.",
            "**Pelo menos 1 plantação** dentro da área.",
            "**Área interna** menor ou igual ao limite do tier.",
            "**Luz de bloco ≥ 4** no bloco da estufa.",
            "**1 aldeão agricultor** dentro da área.",
            "**Link** opcional pela ferramenta de linkagem."
          ]
        },
        {
          title: "Como construir",
          text: "A estufa precisa fazer parte da vedação da sala. O mod calcula o interior a partir dela e só considera blocos conectados de ar, plantações, água e afins. O interior pode ter qualquer formato, desde que não passe do limite do tier. O chão de farmland pode ser preparado pela própria máquina com uma enxada no slot 14."
        },
        {
          title: "Interface",
          text: "O botão A mostra os blocos internos, as plantações encontradas e os componentes instalados. O botão R lista as receitas de estufa disponíveis para o tier do componente."
        }
      ],
      recipe: {
        title: "Receita de crafting • greenhouse.json",
        code: {
          type: "minecraft:crafting_shaped",
          category: "misc",
          key: {
            A: "#c:glass_blocks",
            B: "minecraft:black_concrete",
            C: "#c:ingots/copper",
            D: "minecraft:mud"
          },
          pattern: ["BAB", "A A", "CDC"],
          result: {
            id: "infinity_nexus_greenhouse:greenhouse",
            count: 1
          },
          show_notification: true
        }
      }
    }
  ],

  commands: [
    {
      command: "/infinitynexusgreenhouse tp &lt;jogador&gt; &lt;dimensão&gt; &lt;x&gt; &lt;y&gt; &lt;z&gt; dezanove",
      description: "Teleporta um jogador para a dimensão e coordenadas informadas. O último argumento é a autorização interna do comando."
    },
    {
      command: "/infinitynexusgreenhouse givedebughoe &lt;texto&gt;",
      description: "Entrega uma enxada de ouro de depuração (GAMEMASTERS)."
    }
  ],

  config: [
    {
      key: "greenhouse_cost_component_durability",
      default: "true",
      description: "Faz o componente perder durabilidade; se não for durável, é consumido."
    },
    {
      key: "greenhouse_harvest_seeds",
      default: "false",
      description: "Define se a estufa também recolhe sementes, mudas e plantas colhidas."
    },
    {
      key: "greenhouse_energy_capacity",
      default: "150000",
      description: "Capacidade de energia da estufa (FE)."
    },
    {
      key: "greenhouse_energy_transfer",
      default: "100000",
      description: "Energia transferida por tick (FE/t)."
    },
    {
      key: "greenhouse_fluid_capacity",
      default: "10000",
      description: "Capacidade do tanque interno de fluidos (mB)."
    },
    {
      key: "greenhouse_fuel_multiplier",
      default: "5",
      description: "Multiplicador de energia gerada por combustível sólido."
    },
    {
      key: "greenhouse_energy_per_operation",
      default: "100",
      description: "Custo base de energia por operação, multiplicado pelo tier."
    },
    {
      key: "greenhouse_minimum_tick",
      default: "1",
      description: "Menor tempo de operação permitido (limite de velocidade)."
    },
    {
      key: "list_of_non_fertilizable_blocks",
      default: "[lilac, sunflower, peony, rose_bush, glow_lichen, crimson_fungus, warped_fungus]",
      description: "Plantas que o upgrade de fertilizante não pode fertilizar."
    },
    {
      key: "list_of_solid_allow_blocks",
      default: "[minecraft:pumpkin]",
      description: "Blocos sólidos permitidos dentro da área interna."
    },
    {
      key: "list_of_max_greenhouse_interior_blocks",
      default: "[50, 100, 200, 300, 400, 600, 800, 1000, 1200]",
      description: "Área interna máxima para cada tier (1 a 9)."
    }
  ],
  configFile: "config/infinity_nexus_greenhouse-common.toml",
  configCode: [
    "# Define se o componente perde durabilidade (se não for durável, é consumido)",
    "greenhouse_cost_component_durability = true",
    "# Define se a estufa recolhe sementes",
    "greenhouse_harvest_seeds = false",
    "# Capacidade de energia (FE)",
    "greenhouse_energy_capacity = 150000",
    "# Transferência de energia por tick (FE/t)",
    "greenhouse_energy_transfer = 100000",
    "# Capacidade do tanque de fluidos (mB)",
    "greenhouse_fluid_capacity = 10000",
    "# Multiplicador de combustível sólido (carvão: 1600 × valor)",
    "greenhouse_fuel_multiplier = 5",
    "# Custo base de energia por operação",
    "greenhouse_energy_per_operation = 100",
    "# Menor tempo de operação permitido",
    "greenhouse_minimum_tick = 1",
    "# Plantas que não podem ser fertilizadas",
    "list_of_non_fertilizable_blocks = [\"minecraft:lilac\", \"minecraft:sunflower\", \"minecraft:peony\", \"minecraft:rose_bush\", \"minecraft:glow_lichen\", \"minecraft:crimson_fungus\", \"minecraft:warped_fungus\"]",
    "# Blocos sólidos permitidos no interior",
    "list_of_solid_allow_blocks = [\"minecraft:pumpkin\"]",
    "# Área interna máxima por tier",
    "list_of_max_greenhouse_interior_blocks = [50, 100, 200, 300, 400, 600, 800, 1000, 1200]"
  ].join("\n"),

  datapack: {
    title: "Datapack",
    icon: "fas fa-file-code",
    desc: "Guia para adicionar ou alterar receitas da estufa em data/<namespace>/recipe/.",
    groups: [
      {
        title: "Estrutura da receita",
        icon: "fas fa-list-check",
        desc: "Toda receita usa o tipo infinity_nexus_greenhouse:greenhouse. O arquivo pode ficar em qualquer pasta dentro de data/<namespace>/recipe/.",
        entries: [
          {
            name: "Campos",
            desc: "Significado de cada campo do JSON.",
            list: [
              "type — sempre infinity_nexus_greenhouse:greenhouse.",
              "energy — energia consumida pela receita (base 100).",
              "size — deslocamento vertical da planta (1 para bambu, cana e plantas altas; 0 para o resto).",
              "plant — ID do bloco que deve existir no interior (ex.: minecraft:wheat).",
              "properties — lista com property (estado exigido, ex.: age=7; use none para ignorar) e replace (bloco após a colheita: none, minecraft:air ou um ID).",
              "ingredient — tier mínimo do componente; #infinity_nexus_core:up_1 aceita qualquer componente e up_2 exige nível 2 ou maior.",
              "outputs — lista de drops; o primeiro é o principal (chance 1.0 = sempre) e os demais são secundários.",
              "neoforge:conditions — condições opcionais, como neoforge:mod_loaded."
            ]
          }
        ]
      },
      {
        title: "Exemplos",
        icon: "fas fa-code",
        entries: [
          {
            name: "Trigo (vanilla)",
            desc: "Receita simples: exige trigo maduro (age=7) e devolve trigo.",
            file: "data/infinity_nexus_greenhouse/recipe/greenhouse/minecraft/wheat.json",
            code: [
              "{",
              "  \"type\": \"infinity_nexus_greenhouse:greenhouse\",",
              "  \"energy\": 100,",
              "  \"size\": 0,",
              "  \"plant\": \"minecraft:wheat\",",
              "  \"properties\": [",
              "    { \"property\": \"age=7\", \"replace\": \"none\" }",
              "  ],",
              "  \"ingredient\": \"#infinity_nexus_core:up_1\",",
              "  \"outputs\": [",
              "    { \"item\": \"minecraft:wheat\", \"chance\": 1.0 }",
              "  ]",
              "}"
            ].join("\n")
          },
          {
            name: "Bambu (planta alta)",
            desc: "size 1 sobe um bloco na colheita; replace minecraft:bamboo replanta a base automaticamente.",
            file: "data/infinity_nexus_greenhouse/recipe/greenhouse/minecraft/bamboo.json",
            code: [
              "{",
              "  \"type\": \"infinity_nexus_greenhouse:greenhouse\",",
              "  \"energy\": 100,",
              "  \"size\": 1,",
              "  \"plant\": \"minecraft:bamboo\",",
              "  \"properties\": [",
              "    { \"property\": \"age=0\", \"replace\": \"minecraft:bamboo\" }",
              "  ],",
              "  \"ingredient\": \"#infinity_nexus_core:up_1\",",
              "  \"outputs\": [",
              "    { \"item\": \"minecraft:bamboo\", \"chance\": 0.2 }",
              "  ]",
              "}"
            ].join("\n")
          },
          {
            name: "Planta com condição de mod",
            desc: "Só carrega se o mod informado estiver instalado. O filtro de tier também pode ser mais alto.",
            file: "data/infinity_nexus_greenhouse/recipe/greenhouse/hexerei/sage.json",
            code: [
              "{",
              "  \"type\": \"infinity_nexus_greenhouse:greenhouse\",",
              "  \"energy\": 100,",
              "  \"size\": 0,",
              "  \"plant\": \"hexerei:sage_crop\",",
              "  \"properties\": [",
              "    { \"property\": \"age=7\", \"replace\": \"none\" }",
              "  ],",
              "  \"ingredient\": \"#infinity_nexus_core:up_2\",",
              "  \"outputs\": [",
              "    { \"item\": \"hexerei:sage\", \"chance\": 1.0 }",
              "  ],",
              "  \"neoforge:conditions\": [",
              "    { \"type\": \"neoforge:mod_loaded\", \"modid\": \"hexerei\" }",
              "  ]",
              "}"
            ].join("\n")
          }
        ]
      },
      {
        title: "Observações",
        icon: "fas fa-circle-info",
        entries: [
          {
            name: "Chances e saídas secundárias",
            desc: "O primeiro output é o principal; os demais entram na rolagem de saída secundária. Cada upgrade de Saída Secundária adiciona +25% de chance, até +100% com 4 upgrades (o valor final é limitado a 100%)."
          },
          {
            name: "Receitas por mod",
            desc: "O mod inclui 223 receitas prontas. As 3 receitas de Allthemodium usam a condição modid allthemodium1 no JSON original; ajuste se necessário no seu pack."
          }
        ]
      }
    ]
  },

  info: [
    { icon: "fas fa-seedling", label: "Nome", value: "Infinity Nexus Greenhouse" },
    { icon: "fas fa-microchip", label: "ID", value: "infinity_nexus_greenhouse" },
    { icon: "fas fa-gem", label: "Categoria", value: "Recursos" },
    { icon: "fas fa-user", label: "Autor", value: "Reavik" },
    { icon: "fas fa-plug", label: "Dependência", value: "Infinity Nexus Core" },
    { icon: "fab fa-curseforge", label: "CurseForge", badge: "versions", badgeAlt: "Versões no CurseForge" },
    { icon: "fas fa-download", label: "Downloads", badge: "downloads", badgeAlt: "Downloads no CurseForge" }
  ]
};
