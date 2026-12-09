// Dados do Infinity Mining Dimension. Schema unico: mod, sections (render/groups/entries) e info.
window.MININGDIMENSION_DATA = {
  "mod": {
    "name": "Mining Dimension",
    "id": "infinity_mining_dimension",
    "category": "Recursos",
    "author": "Reavik",
    "curseId": 924659
  },
  "prints": [
    {
      "src": "../assets/miningdimension/prints/dimension.png",
      "alt": "Vista aérea da Mining Dimension com uma grande escavação expondo as camadas de pedra e minérios",
      "caption": "Vista aérea da dimensão: superfície de grama com árvores e uma grande escavação expondo as camadas de stone, deepslate e netherrack."
    }
  ],
  "sections": [
    {
      "key": "mods",
      "title": "Mods Suportados",
      "icon": "fas fa-gem",
      "kind": "mods",
      "render": "grid",
      "desc": "Cada conjunto de minérios só é injetado no bioma quando o mod correspondente está instalado. Passe o mouse sobre um mod para ver os minérios, as camadas e o ID.",
      "groups": [
        {
          "key": "base",
          "title": "Base",
          "code": "VANILLA",
          "type": "VANILLA",
          "icon": "fas fa-cube",
          "desc": "Minérios que não dependem de nenhum outro mod.",
          "entries": [
            {
              "name": "Minecraft",
              "id": "minecraft",
              "icon": "fas fa-cube",
              "sub": "22 minérios",
              "desc": "Todos os minérios vanilla, com variantes de stone e deepslate, mais os minérios do Nether.",
              "attrs": [
                { "label": "Minérios", "value": "Coal, Copper, Iron, Gold, Redstone, Lapis, Diamond, Emerald, Clay" },
                { "label": "Nether", "value": "Nether Gold, Quartz, Ancient Debris, Magma, Soul Sand" },
                { "label": "Camadas", "value": "Stone, Deepslate e Nether" },
                { "label": "Condição", "value": "Sempre presente" }
              ]
            }
          ]
        },
        {
          "key": "tecnologia",
          "title": "Tecnologia e Indústria",
          "code": "MOD",
          "type": "MOD",
          "icon": "fas fa-industry",
          "desc": "Minérios de metais, combustíveis e recursos de mods de tecnologia.",
          "entries": [
            {
              "name": "Extreme Reactors",
              "id": "bigreactors",
              "icon": "fas fa-atom",
              "sub": "3 minérios",
              "desc": "Minérios de combustível e componentes do reator.",
              "attrs": [
                { "label": "Minérios", "value": "Anglesite, Benitoite, Yellorite" },
                { "label": "Camadas", "value": "Stone, Nether e End" },
                { "label": "Mod ID", "value": "bigreactors" }
              ]
            },
            {
              "name": "Create",
              "id": "create",
              "icon": "fas fa-gears",
              "sub": "1 minério",
              "desc": "Zinco para as ligas e componentes do Create.",
              "attrs": [
                { "label": "Minérios", "value": "Zinc" },
                { "label": "Camadas", "value": "Stone e Deepslate" },
                { "label": "Mod ID", "value": "create" }
              ]
            },
            {
              "name": "Immersive Engineering",
              "id": "immersiveengineering",
              "icon": "fas fa-bolt",
              "sub": "10 minérios",
              "desc": "Metais usados em fios, máquinas e ligas.",
              "attrs": [
                { "label": "Minérios", "value": "Bauxite, Lead, Nickel, Silver, Uranium" },
                { "label": "Camadas", "value": "Stone e Deepslate" },
                { "label": "Mod ID", "value": "immersiveengineering" }
              ]
            },
            {
              "name": "Mekanism",
              "id": "mekanism",
              "icon": "fas fa-flask",
              "sub": "10 minérios",
              "desc": "Metais, fluorita e urânio para as linhas de processamento.",
              "attrs": [
                { "label": "Minérios", "value": "Fluorite, Lead, Osmium, Tin, Uranium" },
                { "label": "Camadas", "value": "Stone e Deepslate" },
                { "label": "Mod ID", "value": "mekanism" }
              ]
            },
            {
              "name": "Modern Industrialization",
              "id": "modern_industrialization",
              "icon": "fas fa-industry",
              "sub": "20 minérios",
              "desc": "A maior lista de metais e minerais industriais do pack.",
              "attrs": [
                { "label": "Minérios", "value": "Antimony, Bauxite, Lead, Lignite Coal, Monazite, Nickel, Salt, Tin, Tungsten, Uranium" },
                { "label": "Camadas", "value": "Stone e Deepslate" },
                { "label": "Mod ID", "value": "modern_industrialization" }
              ]
            },
            {
              "name": "Oritech",
              "id": "oritech",
              "icon": "fas fa-microchip",
              "sub": "2 minérios",
              "desc": "Metais para máquinas e componentes.",
              "attrs": [
                { "label": "Minérios", "value": "Nickel, Platinum" },
                { "label": "Camadas", "value": "Stone e Deepslate" },
                { "label": "Mod ID", "value": "oritech" }
              ]
            },
            {
              "name": "Powah",
              "id": "powah",
              "icon": "fas fa-battery-full",
              "sub": "6 minérios",
              "desc": "Uraninita em três concentrações, para geração de energia.",
              "attrs": [
                { "label": "Minérios", "value": "Uraninite (poor, normal e dense)" },
                { "label": "Camadas", "value": "Stone e Deepslate" },
                { "label": "Mod ID", "value": "powah" }
              ]
            },
            {
              "name": "Railcraft",
              "id": "railcraft",
              "icon": "fas fa-train",
              "sub": "6 minérios",
              "desc": "Metais e enxofre usados em trilhos e máquinas.",
              "attrs": [
                { "label": "Minérios", "value": "Lead, Nickel, Silver, Sulfur, Tin, Zinc" },
                { "label": "Camadas", "value": "Stone e Deepslate" },
                { "label": "Mod ID", "value": "railcraft" }
              ]
            },
            {
              "name": "Thermal",
              "id": "thermal",
              "icon": "fas fa-fire",
              "sub": "22 minérios",
              "desc": "Metais, gemas e areias betuminosas do Thermal Series.",
              "attrs": [
                { "label": "Minérios", "value": "Apatite, Bituminous Sand, Cinnabar, Lead, Nickel, Niter, Ruby, Sapphire, Silver, Sulfur, Tin" },
                { "label": "Camadas", "value": "Stone e Deepslate" },
                { "label": "Mod ID", "value": "thermal" }
              ]
            },
            {
              "name": "Infinity Nexus",
              "id": "infinity_nexus_mod",
              "icon": "fas fa-infinity",
              "sub": "2 minérios",
              "desc": "Minério de Infinity do próprio pack.",
              "attrs": [
                { "label": "Minérios", "value": "Infinity" },
                { "label": "Camadas", "value": "Stone e Deepslate" },
                { "label": "Mod ID", "value": "infinity_nexus_mod" }
              ]
            }
          ]
        },
        {
          "key": "magia",
          "title": "Magia e Aventura",
          "code": "MOD",
          "type": "MOD",
          "icon": "fas fa-wand-magic-sparkles",
          "desc": "Gemas, cristais e metais de mods de magia, RPG e progressão.",
          "entries": [
            {
              "name": "Draconic Evolution",
              "id": "draconicevolution",
              "icon": "fas fa-dragon",
              "sub": "4 minérios",
              "desc": "Draconium nas quatro camadas, incluindo Nether e End.",
              "attrs": [
                { "label": "Minérios", "value": "Draconium" },
                { "label": "Camadas", "value": "Stone, Deepslate, Nether e End" },
                { "label": "Mod ID", "value": "draconicevolution" }
              ]
            },
            {
              "name": "EvilCraft",
              "id": "evilcraft",
              "icon": "fas fa-skull",
              "sub": "2 minérios",
              "desc": "Gema sombria em stone e deepslate.",
              "attrs": [
                { "label": "Minérios", "value": "Dark Gem" },
                { "label": "Camadas", "value": "Stone e Deepslate" },
                { "label": "Mod ID", "value": "evilcraft" }
              ]
            },
            {
              "name": "Forbidden & Arcanus",
              "id": "forbidden_arcanus",
              "icon": "fas fa-book",
              "sub": "2 minérios",
              "desc": "Cristal arcano em stone e deepslate.",
              "attrs": [
                { "label": "Minérios", "value": "Arcane Crystal" },
                { "label": "Camadas", "value": "Stone e Deepslate" },
                { "label": "Mod ID", "value": "forbidden_arcanus" }
              ]
            },
            {
              "name": "Gobber2",
              "id": "gobber2",
              "icon": "fas fa-shield-alt",
              "sub": "4 minérios",
              "desc": "Gobber nas quatro camadas do mundo.",
              "attrs": [
                { "label": "Minérios", "value": "Gobber" },
                { "label": "Camadas", "value": "Stone, Deepslate, Nether e End" },
                { "label": "Mod ID", "value": "gobber2" }
              ]
            },
            {
              "name": "Ice and Fire",
              "id": "iceandfire",
              "icon": "fas fa-dragon",
              "sub": "2 minérios",
              "desc": "Safira e prata para equipamentos e itens do mod.",
              "attrs": [
                { "label": "Minérios", "value": "Sapphire, Silver" },
                { "label": "Camadas", "value": "Stone e Deepslate" },
                { "label": "Mod ID", "value": "iceandfire" }
              ]
            },
            {
              "name": "Irons Spellbooks",
              "id": "irons_spellbooks",
              "icon": "fas fa-hat-wizard",
              "sub": "1 minério",
              "desc": "Mithril para a progressão de magia.",
              "attrs": [
                { "label": "Minérios", "value": "Mithril" },
                { "label": "Camadas", "value": "Stone e Deepslate" },
                { "label": "Mod ID", "value": "irons_spellbooks" }
              ]
            },
            {
              "name": "Mystical Agriculture",
              "id": "mysticalagriculture",
              "icon": "fas fa-seedling",
              "sub": "5 minérios",
              "desc": "Essências e soulium para as sementes e a progressão.",
              "attrs": [
                { "label": "Minérios", "value": "Inferium, Prosperity, Soulium" },
                { "label": "Camadas", "value": "Stone, Deepslate e Nether" },
                { "label": "Mod ID", "value": "mysticalagriculture" }
              ]
            },
            {
              "name": "Mystical Agradditions",
              "id": "mysticalagradditions",
              "icon": "fas fa-seedling",
              "sub": "4 minérios",
              "desc": "Inferium e prosperity nas camadas do Nether e do End.",
              "attrs": [
                { "label": "Minérios", "value": "Inferium, Prosperity" },
                { "label": "Camadas", "value": "Nether e End" },
                { "label": "Mod ID", "value": "mysticalagradditions" }
              ]
            },
            {
              "name": "Mythic Botany",
              "id": "mythicbotany",
              "icon": "fas fa-leaf",
              "sub": "2 minérios",
              "desc": "Dragonstone e elementium para a progressão botânica.",
              "attrs": [
                { "label": "Minérios", "value": "Dragonstone, Elementium" },
                { "label": "Camadas", "value": "Stone e Deepslate" },
                { "label": "Mod ID", "value": "mythicbotany" }
              ]
            },
            {
              "name": "Occultism",
              "id": "occultism",
              "icon": "fas fa-eye",
              "sub": "2 minérios",
              "desc": "Iesnium nas camadas do Nether.",
              "attrs": [
                { "label": "Minérios", "value": "Iesnium" },
                { "label": "Camadas", "value": "Nether" },
                { "label": "Mod ID", "value": "occultism" }
              ]
            },
            {
              "name": "RFTools",
              "id": "rftoolsbase",
              "icon": "fas fa-cube",
              "sub": "3 minérios",
              "desc": "Fragmentos dimensionais nas três camadas do mundo.",
              "attrs": [
                { "label": "Minérios", "value": "Dimensional Shard" },
                { "label": "Camadas", "value": "Stone, Nether e End" },
                { "label": "Mod ID", "value": "rftoolsbase" }
              ]
            },
            {
              "name": "Silent Gear",
              "id": "silentgear",
              "icon": "fas fa-gem",
              "sub": "3 minérios",
              "desc": "Metais e materiais para ferramentas e armaduras.",
              "attrs": [
                { "label": "Minérios", "value": "Azure Silver, Bort, Crimson Iron" },
                { "label": "Camadas", "value": "Stone e Deepslate" },
                { "label": "Mod ID", "value": "silentgear" }
              ]
            },
            {
              "name": "Tinkers' Construct",
              "id": "tconstruct",
              "icon": "fas fa-hammer",
              "sub": "1 minério",
              "desc": "Cobalto nas camadas do Nether.",
              "attrs": [
                { "label": "Minérios", "value": "Cobalt" },
                { "label": "Camadas", "value": "Nether" },
                { "label": "Mod ID", "value": "tconstruct" }
              ]
            },
            {
              "name": "The Vault",
              "id": "the_vault",
              "icon": "fas fa-box-open",
              "sub": "18 minérios",
              "desc": "Gemas e metais do Vault Hunters, além da pedra da Vault.",
              "attrs": [
                { "label": "Minérios", "value": "Alexandrite, Ashium, Benitoite, Black Opal, Bomignite, Chromatic Iron, Echo, Gorginite, Iskallium, Larimar, Painite, Petzanite, Sparkletine, Tubium, Upaline, Wutodie, Xenium" },
                { "label": "Extras", "value": "Vault Stone" },
                { "label": "Mod ID", "value": "the_vault" }
              ]
            },
            {
              "name": "Theurgy",
              "id": "theurgy",
              "icon": "fas fa-mortar-pestle",
              "sub": "1 minério",
              "desc": "Sal amoníaco para a alquimia do mod.",
              "attrs": [
                { "label": "Minérios", "value": "Sal Ammoniac" },
                { "label": "Camadas", "value": "Stone e Deepslate" },
                { "label": "Mod ID", "value": "theurgy" }
              ]
            }
          ]
        }
      ]
    }
  ],
  "configFile": "config/InfinityNexus/infinity_mining_dimension.toml",
  "config": [
    {
      "key": "x",
      "default": "0",
      "description": "Coordenada X de chegada na Mining Dimension."
    },
    {
      "key": "y",
      "default": "75",
      "description": "Coordenada Y de chegada (a superfície fica em Y 74)."
    },
    {
      "key": "z",
      "default": "0",
      "description": "Coordenada Z de chegada na Mining Dimension."
    }
  ],
  "configCode": `# Infinity Mining Dimension — common config
# Coordenadas de chegada na dimensão (padrão: 0 75 0)
x = 0
y = 75
z = 0
`,
  "commands": [
    {
      "command": "<code>/mine</code>",
      "description": "Entra na Mining Dimension; se já estiver nela, volta ao Overworld."
    },
    {
      "command": "<code>/minerar</code>",
      "description": "Mesmo efeito de /mine."
    }
  ],
  "datapack": {
    "title": "Datapack",
    "icon": "fas fa-file-code",
    "desc": "Como adicionar ou remover minérios da Mining Dimension sem recompilar o mod.",
    "groups": [
      {
        "key": "minerios",
        "title": "Adicionar ou remover minérios",
        "icon": "fas fa-cube",
        "desc": "Cada minério usa três arquivos JSON. O caminho e o nome do arquivo formam o ID da feature.",
        "entries": [
          {
            "name": "Arquivos por minério",
            "desc": "Dentro do datapack, crie os arquivos usando o seu próprio namespace para não sobrescrever os do mod.",
            "list": [
              "configured_feature: define o que gera (bloco, tamanho da veia, bloco substituído).",
              "placed_feature: define quanto e onde gera (veias por chunk, faixa de altura).",
              "biome_modifier: injeta o minério no bioma infinity_mining_dimension:infinity_mining_biome."
            ]
          },
          {
            "name": "Biome modifier",
            "desc": "Exemplo de arquivo que injeta o minério no bioma da dimensão.",
            "file": "data/<namespace>/neoforge/biome_modifier/<ore>.json",
            "code": `{
  "type": "neoforge:add_features",
  "biomes": "infinity_mining_dimension:infinity_mining_biome",
  "features": ["<namespace>:<ore>"],
  "step": "underground_ores"
}`
          },
          {
            "name": "Minérios de mods opcionais",
            "desc": "Adicione a condição mod_loaded para o arquivo só carregar quando o mod estiver instalado.",
            "file": "data/<namespace>/neoforge/biome_modifier/<ore>.json",
            "code": `{
  "neoforge:conditions": [
    {
      "type": "neoforge:mod_loaded",
      "modid": "<modid>"
    }
  ],
  "type": "neoforge:add_features",
  "biomes": "infinity_mining_dimension:infinity_mining_biome",
  "features": ["<namespace>:<ore>"],
  "step": "underground_ores"
}`
          },
          {
            "name": "Desativar os minérios de um mod",
            "desc": "Sobrescreva o biome modifier do mod com um tipo none.",
            "file": "data/<namespace>/neoforge/biome_modifier/<ore>.json",
            "code": `{
  "type": "neoforge:none"
}`
          },
          {
            "name": "Faixas de altura",
            "desc": "As camadas seguem a geração flat do mundo. Use above_bottom para posicionar os minérios em relação ao fundo do mundo.",
            "list": [
              "End stone: Y -63 a -32 (minérios de End).",
              "Netherrack: Y -31 a 0 (minérios do Nether).",
              "Deepslate: Y 1 a 32.",
              "Stone: Y 33 a 64.",
              "Superfície: Y 65 a 74."
            ]
          }
        ]
      }
    ]
  },
  "info": [
    { "icon": "fas fa-tag", "label": "Nome", "value": "Infinity Mining Dimension" },
    { "icon": "fas fa-barcode", "label": "ID", "value": "infinity_mining_dimension" },
    { "icon": "fas fa-gem", "label": "Categoria", "value": "Recursos" },
    { "icon": "fas fa-user", "label": "Autor", "value": "Reavik" },
    {
      "icon": "fas fa-server",
      "label": "Versões",
      "badge": "versions",
      "badgeAlt": "Versões disponíveis do mod"
    },
    {
      "icon": "fas fa-download",
      "label": "Downloads",
      "badge": "downloads",
      "badgeAlt": "Total de downloads do mod"
    }
  ]
};
