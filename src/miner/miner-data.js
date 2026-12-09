// Dados do mod Infinity Nexus Miner. Schema: mod, prints, structures, sections (render/groups/entries), machines, commands e info.
window.MINER_DATA = {
  "mod": {
    "name": "Infinity Nexus Miner",
    "id": "infinity_nexus_miner",
    "category": "Recursos",
    "author": "Reavik",
    "curseId": 1037083
  },
  "prints": [
    {
      "src": "../assets/miner/prints/miners.png",
      "alt": "Estruturas da mineradora montadas em diferentes níveis",
      "caption": "Diferentes níveis de estrutura montados lado a lado — do mais básico ao mais avançado."
    },
    {
      "src": "../assets/miner/prints/linking_tool.png",
      "alt": "Ferramenta de Linkagem conectando a mineradora a um barril",
      "caption": "Ferramenta de Linkagem: os itens minerados são enviados automaticamente para o inventário conectado."
    }
  ],
  "structures": [
    "../assets/miner/structures/miner_level_1.nbt",
    "../assets/miner/structures/miner_level_2.nbt",
    "../assets/miner/structures/miner_level_3.nbt",
    "../assets/miner/structures/miner_level_4.nbt",
    "../assets/miner/structures/miner_level_5.nbt",
    "../assets/miner/structures/miner_level_6.nbt",
    "../assets/miner/structures/miner_level_7.nbt",
    "../assets/miner/structures/miner_level_8.nbt",
    "../assets/miner/structures/miner_level_9.nbt"
  ],
  "textureDir": "../assets/miner/blocks/",
  "sections": [
    {
      "key": "blocos",
      "title": "Blocos",
      "icon": "fas fa-cube",
      "kind": "blocks",
      "render": "grid",
      "desc": "Blocos usados na mineradora. Passe o mouse sobre um card para ver como obter e para que serve.",
      "groups": [
        {
          "key": "estruturas",
          "title": "Estruturas",
          "icon": "fas fa-cubes",
          "desc": "Blocos usados para montar o corpo da mineradora. Cada nível de componente exige um tipo de estrutura.",
          "entries": [
            {
              "name": "Madeira",
              "id": "infinity_nexus_miner:wood_structure",
              "src": "../assets/miner/blocks/wood_structure.png",
              "alt": "Estrutura de Madeira",
              "type": "3d",
              "sub": "Nível 1",
              "obtain": "Craftada.\nUtilizada no tier 1 da mineradora (área 5x5x5); são necessárias 32x."
            },
            {
              "name": "Pedra",
              "id": "infinity_nexus_miner:stone_structure",
              "src": "../assets/miner/blocks/stone_structure.png",
              "alt": "Estrutura de Pedra",
              "type": "3d",
              "sub": "Nível 2",
              "obtain": "Craftada.\nUtilizada no tier 2 da mineradora (área 5x5x5); são necessárias 32x."
            },
            {
              "name": "Cobre",
              "id": "infinity_nexus_miner:copper_structure",
              "src": "../assets/miner/blocks/copper_structure.png",
              "alt": "Estrutura de Cobre",
              "type": "3d",
              "sub": "Nível 3",
              "obtain": "Craftada.\nUtilizada no tier 3 da mineradora (área 7x7x7); são necessárias 52x."
            },
            {
              "name": "Ferro",
              "id": "infinity_nexus_miner:iron_structure",
              "src": "../assets/miner/blocks/iron_structure.png",
              "alt": "Estrutura de Ferro",
              "type": "3d",
              "sub": "Nível 4",
              "obtain": "Craftada.\nUtilizada no tier 4 da mineradora (área 7x7x7); são necessárias 52x."
            },
            {
              "name": "Ouro",
              "id": "infinity_nexus_miner:gold_structure",
              "src": "../assets/miner/blocks/gold_structure.png",
              "alt": "Estrutura de Ouro",
              "type": "3d",
              "sub": "Nível 5",
              "obtain": "Craftada.\nUtilizada no tier 5 da mineradora (área 9x9x9); são necessárias 72x."
            },
            {
              "name": "Quartzo",
              "id": "infinity_nexus_miner:quartz_structure",
              "src": "../assets/miner/blocks/quartz_structure.png",
              "alt": "Estrutura de Quartzo",
              "type": "3d",
              "sub": "Nível 6",
              "obtain": "Craftada.\nUtilizada no tier 6 da mineradora (área 9x9x9); são necessárias 72x."
            },
            {
              "name": "Diamante",
              "id": "infinity_nexus_miner:diamond_structure",
              "src": "../assets/miner/blocks/diamond_structure.png",
              "alt": "Estrutura de Diamante",
              "type": "3d",
              "sub": "Nível 7",
              "obtain": "Craftada.\nUtilizada no tier 7 da mineradora (área 11x11x11); são necessárias 92x."
            },
            {
              "name": "Esmeralda",
              "id": "infinity_nexus_miner:emerald_structure",
              "src": "../assets/miner/blocks/emerald_structure.png",
              "alt": "Estrutura de Esmeralda",
              "type": "3d",
              "sub": "Nível 8",
              "obtain": "Craftada.\nUtilizada no tier 8 da mineradora (área 11x11x11); são necessárias 92x."
            },
            {
              "name": "Netherite",
              "id": "infinity_nexus_miner:netherite_structure",
              "src": "../assets/miner/blocks/netherite_structure.png",
              "alt": "Estrutura de Netherite",
              "type": "3d",
              "sub": "Nível 9",
              "obtain": "Craftada.\nUtilizada no tier 9 da mineradora (área 11x11x11); são necessárias 92x."
            },
            {
              "name": "Bloco de Estrutura",
              "id": "infinity_nexus_miner:structural_block",
              "src": "../assets/miner/blocks/structural_block.png",
              "alt": "Bloco de Estrutura",
              "type": "image",
              "sub": "Base",
              "obtain": "Criado pela mineradora como preview da estrutura.\nNão é craftável; é gerado automaticamente ao montar a estrutura."
            }
          ]
        },
        {
          "key": "iluminacao",
          "title": "Iluminação",
          "icon": "fas fa-lightbulb",
          "desc": "Cristais de Luz com nível de luz 15, disponíveis em 9 cores + RGB.",
          "entries": [
            {
              "name": "Branco",
              "id": "infinity_nexus_miner:white_light_crystal",
              "src": "../assets/miner/blocks/white_light_crystal.png",
              "alt": "Cristal de Luz Branco",
              "type": "image",
              "obtain": "Craftado.\nUtilizado para decoração; funciona como botão, emitindo um sinal curto de redstone de 1 tick."
            },
            {
              "name": "Amarelo",
              "id": "infinity_nexus_miner:yellow_light_crystal",
              "src": "../assets/miner/blocks/yellow_light_crystal.png",
              "alt": "Cristal de Luz Amarelo",
              "type": "image",
              "obtain": "Craftado.\nUtilizado para decoração; funciona como botão, emitindo um sinal curto de redstone de 1 tick."
            },
            {
              "name": "Azul",
              "id": "infinity_nexus_miner:blue_light_crystal",
              "src": "../assets/miner/blocks/blue_light_crystal.png",
              "alt": "Cristal de Luz Azul",
              "type": "image",
              "obtain": "Craftado.\nUtilizado para decoração; funciona como botão, emitindo um sinal curto de redstone de 1 tick."
            },
            {
              "name": "Laranja",
              "id": "infinity_nexus_miner:orange_light_crystal",
              "src": "../assets/miner/blocks/orange_light_crystal.png",
              "alt": "Cristal de Luz Laranja",
              "type": "image",
              "obtain": "Craftado.\nUtilizado para decoração; funciona como botão, emitindo um sinal curto de redstone de 1 tick."
            },
            {
              "name": "Verde",
              "id": "infinity_nexus_miner:green_light_crystal",
              "src": "../assets/miner/blocks/green_light_crystal.png",
              "alt": "Cristal de Luz Verde",
              "type": "image",
              "obtain": "Craftado.\nUtilizado para decoração; funciona como botão, emitindo um sinal curto de redstone de 1 tick."
            },
            {
              "name": "Roxo",
              "id": "infinity_nexus_miner:purple_light_crystal",
              "src": "../assets/miner/blocks/purple_light_crystal.png",
              "alt": "Cristal de Luz Roxo",
              "type": "image",
              "obtain": "Craftado.\nUtilizado para decoração; funciona como botão, emitindo um sinal curto de redstone de 1 tick."
            },
            {
              "name": "Rosa",
              "id": "infinity_nexus_miner:pink_light_crystal",
              "src": "../assets/miner/blocks/pink_light_crystal.png",
              "alt": "Cristal de Luz Rosa",
              "type": "image",
              "obtain": "Craftado.\nUtilizado para decoração; funciona como botão, emitindo um sinal curto de redstone de 1 tick."
            },
            {
              "name": "Vermelho",
              "id": "infinity_nexus_miner:red_light_crystal",
              "src": "../assets/miner/blocks/red_light_crystal.png",
              "alt": "Cristal de Luz Vermelho",
              "type": "image",
              "obtain": "Craftado.\nUtilizado para decoração; funciona como botão, emitindo um sinal curto de redstone de 1 tick."
            },
            {
              "name": "Ancestral",
              "id": "infinity_nexus_miner:ancient_light_crystal",
              "src": "../assets/miner/blocks/ancient_light_crystal.png",
              "alt": "Cristal de Luz Ancestral",
              "type": "image",
              "obtain": "Craftado.\nUtilizado para decoração; funciona como botão, emitindo um sinal curto de redstone de 1 tick."
            },
            {
              "name": "RGB",
              "id": "infinity_nexus_miner:christmas_light_crystal",
              "src": "../assets/miner/blocks/christmas_light_crystal.png",
              "alt": "Cristal de Luz RGB",
              "type": "image",
              "obtain": "Craftado.\nUtilizado para decoração; funciona como botão, emitindo um sinal curto de redstone de 1 tick."
            }
          ]
        },
        {
          "key": "decoracao",
          "title": "Decoração",
          "icon": "fas fa-palette",
          "desc": "Blocos decorativos: vidros lisos e blocos de cristal.",
          "entries": [],
          "subgroups": [
            {
              "key": "vidros",
              "title": "Vidros Lisos (luz 5)",
              "entries": [
                {
                  "name": "Branco",
                  "id": "infinity_nexus_miner:white_clear_glass",
                  "src": "../assets/miner/blocks/white_clear_glass.png",
                  "alt": "Vidro Liso Branco",
                  "type": "3d",
                  "obtain": "Craftado.\nBloco decorativo que emite uma luz fraca."
                },
                {
                  "name": "Amarelo",
                  "id": "infinity_nexus_miner:yellow_clear_glass",
                  "src": "../assets/miner/blocks/yellow_clear_glass.png",
                  "alt": "Vidro Liso Amarelo",
                  "type": "3d",
                  "obtain": "Craftado.\nBloco decorativo que emite uma luz fraca."
                },
                {
                  "name": "Azul",
                  "id": "infinity_nexus_miner:blue_clear_glass",
                  "src": "../assets/miner/blocks/blue_clear_glass.png",
                  "alt": "Vidro Liso Azul",
                  "type": "3d",
                  "obtain": "Craftado.\nBloco decorativo que emite uma luz fraca."
                },
                {
                  "name": "Laranja",
                  "id": "infinity_nexus_miner:orange_clear_glass",
                  "src": "../assets/miner/blocks/orange_clear_glass.png",
                  "alt": "Vidro Liso Laranja",
                  "type": "3d",
                  "obtain": "Craftado.\nBloco decorativo que emite uma luz fraca."
                },
                {
                  "name": "Verde",
                  "id": "infinity_nexus_miner:green_clear_glass",
                  "src": "../assets/miner/blocks/green_clear_glass.png",
                  "alt": "Vidro Liso Verde",
                  "type": "3d",
                  "obtain": "Craftado.\nBloco decorativo que emite uma luz fraca."
                },
                {
                  "name": "Roxo",
                  "id": "infinity_nexus_miner:purple_clear_glass",
                  "src": "../assets/miner/blocks/purple_clear_glass.png",
                  "alt": "Vidro Liso Roxo",
                  "type": "3d",
                  "obtain": "Craftado.\nBloco decorativo que emite uma luz fraca."
                },
                {
                  "name": "Rosa",
                  "id": "infinity_nexus_miner:pink_clear_glass",
                  "src": "../assets/miner/blocks/pink_clear_glass.png",
                  "alt": "Vidro Liso Rosa",
                  "type": "3d",
                  "obtain": "Craftado.\nBloco decorativo que emite uma luz fraca."
                },
                {
                  "name": "Vermelho",
                  "id": "infinity_nexus_miner:red_clear_glass",
                  "src": "../assets/miner/blocks/red_clear_glass.png",
                  "alt": "Vidro Liso Vermelho",
                  "type": "3d",
                  "obtain": "Craftado.\nBloco decorativo que emite uma luz fraca."
                },
                {
                  "name": "Ancestral",
                  "id": "infinity_nexus_miner:ancient_clear_glass",
                  "src": "../assets/miner/blocks/ancient_clear_glass.png",
                  "alt": "Vidro Liso Ancestral",
                  "type": "3d",
                  "obtain": "Craftado.\nBloco decorativo que emite uma luz fraca."
                },
                {
                  "name": "RGB",
                  "id": "infinity_nexus_miner:christmas_clear_glass",
                  "src": "../assets/miner/blocks/christmas_clear_glass.png",
                  "alt": "Vidro Liso RGB",
                  "type": "3d",
                  "obtain": "Craftado.\nBloco decorativo que emite uma luz fraca."
                }
              ]
            },
            {
              "key": "cristais",
              "title": "Blocos de Cristal",
              "entries": [
                {
                  "name": "Branco",
                  "id": "infinity_nexus_miner:white_crystal_block",
                  "src": "../assets/miner/blocks/white_crystal_block.png",
                  "alt": "Bloco de Cristal Branco",
                  "type": "3d",
                  "obtain": "Craftado.\nBloco decorativo usado para decoração."
                },
                {
                  "name": "Amarelo",
                  "id": "infinity_nexus_miner:yellow_crystal_block",
                  "src": "../assets/miner/blocks/yellow_crystal_block.png",
                  "alt": "Bloco de Cristal Amarelo",
                  "type": "3d",
                  "obtain": "Craftado.\nBloco decorativo usado para decoração."
                },
                {
                  "name": "Azul",
                  "id": "infinity_nexus_miner:blue_crystal_block",
                  "src": "../assets/miner/blocks/blue_crystal_block.png",
                  "alt": "Bloco de Cristal Azul",
                  "type": "3d",
                  "obtain": "Craftado.\nBloco decorativo usado para decoração."
                },
                {
                  "name": "Laranja",
                  "id": "infinity_nexus_miner:orange_crystal_block",
                  "src": "../assets/miner/blocks/orange_crystal_block.png",
                  "alt": "Bloco de Cristal Laranja",
                  "type": "3d",
                  "obtain": "Craftado.\nBloco decorativo usado para decoração."
                },
                {
                  "name": "Verde",
                  "id": "infinity_nexus_miner:green_crystal_block",
                  "src": "../assets/miner/blocks/green_crystal_block.png",
                  "alt": "Bloco de Cristal Verde",
                  "type": "3d",
                  "obtain": "Craftado.\nBloco decorativo usado para decoração."
                },
                {
                  "name": "Roxo",
                  "id": "infinity_nexus_miner:purple_crystal_block",
                  "src": "../assets/miner/blocks/purple_crystal_block.png",
                  "alt": "Bloco de Cristal Roxo",
                  "type": "3d",
                  "obtain": "Craftado.\nBloco decorativo usado para decoração."
                },
                {
                  "name": "Rosa",
                  "id": "infinity_nexus_miner:pink_crystal_block",
                  "src": "../assets/miner/blocks/pink_crystal_block.png",
                  "alt": "Bloco de Cristal Rosa",
                  "type": "3d",
                  "obtain": "Craftado.\nBloco decorativo usado para decoração."
                },
                {
                  "name": "Vermelho",
                  "id": "infinity_nexus_miner:red_crystal_block",
                  "src": "../assets/miner/blocks/red_crystal_block.png",
                  "alt": "Bloco de Cristal Vermelho",
                  "type": "3d",
                  "obtain": "Craftado.\nBloco decorativo usado para decoração."
                },
                {
                  "name": "Ancestral",
                  "id": "infinity_nexus_miner:ancient_crystal_block",
                  "src": "../assets/miner/blocks/ancient_crystal_block.png",
                  "alt": "Bloco de Cristal Ancestral",
                  "type": "3d",
                  "obtain": "Craftado.\nBloco decorativo usado para decoração."
                },
                {
                  "name": "RGB",
                  "id": "infinity_nexus_miner:christmas_crystal_block",
                  "src": "../assets/miner/blocks/christmas_crystal_block.png",
                  "alt": "Bloco de Cristal RGB",
                  "type": "3d",
                  "obtain": "Craftado.\nBloco decorativo usado para decoração."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "key": "itens",
      "title": "Itens",
      "icon": "fas fa-gem",
      "kind": "items",
      "render": "grid",
      "desc": "Itens, componentes e utilidades da mineradora. Passe o mouse sobre um card para ver os detalhes.",
      "groups": [
        {
          "key": "cristais",
          "title": "Cristais",
          "icon": "fas fa-gem",
          "desc": "Obtidos através da mineradora conforme o nível. Cada cristal possui uma raridade.",
          "entries": [
            {
              "name": "Âmbar",
              "id": "infinity_nexus_miner:amber_crystal",
              "src": "../assets/miner/items/amber_crystal.png",
              "alt": "Cristal de Âmbar",
              "type": "item",
              "sub": "Comum",
              "subClass": "rarity-comum",
              "obtain": "Obtido aleatoriamente ao minerar na mineradora tier 1+.\nChance: 1% no nível 1, +1% por nível (máx. 9% no nível 9).\nUsado em componentes, vidros, luzes e blocos de cristal."
            },
            {
              "name": "Marinho",
              "id": "infinity_nexus_miner:marine_crystal",
              "src": "../assets/miner/items/marine_crystal.png",
              "alt": "Cristal Marinho",
              "type": "item",
              "sub": "Comum",
              "subClass": "rarity-comum",
              "obtain": "Obtido aleatoriamente ao minerar na mineradora tier 2+.\nChance: 1% no nível 2, +1% por nível (máx. 8% no nível 9).\nUsado em componentes, vidros, luzes e blocos de cristal."
            },
            {
              "name": "Citrino",
              "id": "infinity_nexus_miner:citrium_crystal",
              "src": "../assets/miner/items/citrium_crystal.png",
              "alt": "Cristal de Citrino",
              "type": "item",
              "sub": "Incomum",
              "subClass": "rarity-incomum",
              "obtain": "Obtido aleatoriamente ao minerar na mineradora tier 3+.\nChance: 1% no nível 3, +1% por nível (máx. 7% no nível 9).\nUsado em componentes, vidros, luzes e blocos de cristal."
            },
            {
              "name": "Rúbio",
              "id": "infinity_nexus_miner:rubium_crystal",
              "src": "../assets/miner/items/rubium_crystal.png",
              "alt": "Cristal Rúbio",
              "type": "item",
              "sub": "Incomum",
              "subClass": "rarity-incomum",
              "obtain": "Obtido aleatoriamente ao minerar na mineradora tier 4+.\nChance: 1% no nível 4, +1% por nível (máx. 6% no nível 9).\nUsado em componentes, vidros, luzes e blocos de cristal."
            },
            {
              "name": "Demétrio",
              "id": "infinity_nexus_miner:demetrium_crystal",
              "src": "../assets/miner/items/demetrium_crystal.png",
              "alt": "Cristal de Demétrio",
              "type": "item",
              "sub": "Raro",
              "subClass": "rarity-raro",
              "obtain": "Obtido aleatoriamente ao minerar na mineradora tier 5+.\nChance: 1% no nível 5, +1% por nível (máx. 5% no nível 9).\nUsado em componentes, vidros, luzes e blocos de cristal."
            },
            {
              "name": "Ágata",
              "id": "infinity_nexus_miner:agate_crystal",
              "src": "../assets/miner/items/agate_crystal.png",
              "alt": "Cristal de Ágata",
              "type": "item",
              "sub": "Raro",
              "subClass": "rarity-raro",
              "obtain": "Obtido aleatoriamente ao minerar na mineradora tier 6+.\nChance: 1% no nível 6, +1% por nível (máx. 4% no nível 9).\nUsado em componentes, vidros, luzes e blocos de cristal."
            },
            {
              "name": "Dário",
              "id": "infinity_nexus_miner:darium_crystal",
              "src": "../assets/miner/items/darium_crystal.png",
              "alt": "Cristal de Dário",
              "type": "item",
              "sub": "Épico",
              "subClass": "rarity-epico",
              "obtain": "Obtido aleatoriamente ao minerar na mineradora tier 7+.\nChance: 1% no nível 7, +1% por nível (máx. 3% no nível 9).\nUsado em componentes, vidros, luzes e blocos de cristal."
            },
            {
              "name": "Termúrio",
              "id": "infinity_nexus_miner:termurium_crystal",
              "src": "../assets/miner/items/termurium_crystal.png",
              "alt": "Cristal de Termúrio",
              "type": "item",
              "sub": "Épico",
              "subClass": "rarity-epico",
              "obtain": "Obtido aleatoriamente ao minerar na mineradora tier 8+.\nChance: 1% no nível 8, +1% por nível (máx. 2% no nível 9).\nUsado em componentes, vidros, luzes e blocos de cristal."
            }
          ]
        },
        {
          "key": "componentes",
          "title": "Componentes",
          "icon": "fas fa-microchip",
          "desc": "Definem o nível da mineradora e a estrutura exigida. Vêm do Infinity Nexus Core.",
          "entries": [
            {
              "name": "Redstone",
              "id": "infinity_nexus_core:redstone_component",
              "src": "../assets/core/items/redstone_component.png",
              "alt": "Componente de Redstone",
              "type": "item",
              "sub": "Nível 1",
              "obtain": "Craftado no Infinity Nexus Core.\nUtilizado no slot de componente da mineradora para operar no nível 1.\nPossui durabilidade e é consumido com o uso."
            },
            {
              "name": "Básico",
              "id": "infinity_nexus_core:basic_component",
              "src": "../assets/core/items/basic_component.png",
              "alt": "Componente Básico",
              "type": "item",
              "sub": "Nível 2",
              "obtain": "Craftado no Infinity Nexus Core.\nUtilizado no slot de componente da mineradora para operar no nível 2.\nPossui durabilidade e é consumido com o uso."
            },
            {
              "name": "Reforçado",
              "id": "infinity_nexus_core:reinforced_component",
              "src": "../assets/core/items/reinforced_component.png",
              "alt": "Componente Reforçado",
              "type": "item",
              "sub": "Nível 3",
              "obtain": "Craftado no Infinity Nexus Core.\nUtilizado no slot de componente da mineradora para operar no nível 3.\nPossui durabilidade e é consumido com o uso."
            },
            {
              "name": "Lógico",
              "id": "infinity_nexus_core:logic_component",
              "src": "../assets/core/items/logic_component.png",
              "alt": "Componente Lógico",
              "type": "item",
              "sub": "Nível 4",
              "obtain": "Craftado no Infinity Nexus Core.\nUtilizado no slot de componente da mineradora para operar no nível 4.\nPossui durabilidade e é consumido com o uso."
            },
            {
              "name": "Avançado",
              "id": "infinity_nexus_core:advanced_component",
              "src": "../assets/core/items/advanced_component.png",
              "alt": "Componente Avançado",
              "type": "item",
              "sub": "Nível 5",
              "obtain": "Craftado no Infinity Nexus Core.\nUtilizado no slot de componente da mineradora para operar no nível 5.\nPossui durabilidade e é consumido com o uso."
            },
            {
              "name": "Refinado",
              "id": "infinity_nexus_core:refined_component",
              "src": "../assets/core/items/refined_component.png",
              "alt": "Componente Refinado",
              "type": "item",
              "sub": "Nível 6",
              "obtain": "Craftado no Infinity Nexus Core.\nUtilizado no slot de componente da mineradora para operar no nível 6.\nPossui durabilidade e é consumido com o uso."
            },
            {
              "name": "Integral",
              "id": "infinity_nexus_core:integral_component",
              "src": "../assets/core/items/integral_component.png",
              "alt": "Componente Integral",
              "type": "item",
              "sub": "Nível 7",
              "obtain": "Craftado no Infinity Nexus Core.\nUtilizado no slot de componente da mineradora para operar no nível 7.\nPossui durabilidade e é consumido com o uso."
            },
            {
              "name": "Infinity",
              "id": "infinity_nexus_core:infinity_component",
              "src": "../assets/core/items/infinity_component.png",
              "alt": "Componente Infinity",
              "type": "item",
              "sub": "Nível 8",
              "obtain": "Craftado no Infinity Nexus Core.\nUtilizado no slot de componente da mineradora para operar no nível 8.\nNão quebra com o uso (componente infinito)."
            },
            {
              "name": "Ancestral",
              "id": "infinity_nexus_core:ancestral_component",
              "src": "../assets/core/items/ancestral_component.png",
              "alt": "Componente Ancestral",
              "type": "item",
              "sub": "Nível 9",
              "obtain": "Craftado no Infinity Nexus Core.\nUtilizado no slot de componente da mineradora para operar no nível 9.\nTem apenas 1 use e quebra, mas pode se tornar infinito ao fundir com um componente infinity na segunda mão."
            }
          ]
        },
        {
          "key": "upgrades",
          "title": "Upgrades",
          "icon": "fas fa-arrow-up",
          "desc": "Craftados e instalados nos slots 9–12 da mineradora.",
          "entries": [
            {
              "name": "Speed",
              "id": "infinity_nexus_core:speed_upgrade",
              "src": "../assets/core/items/speed_upgrade.png",
              "alt": "Speed Upgrade",
              "type": "item",
              "sub": "Velocidade",
              "obtain": "Craftado.\nCada unidade adiciona +1 de velocidade; máximo de 16.\nCom 16 e o Componente Ancestral, a mineração é instantânea."
            },
            {
              "name": "Strength",
              "id": "infinity_nexus_core:strength_upgrade",
              "src": "../assets/core/items/strength_upgrade.png",
              "alt": "Strength Upgrade",
              "type": "item",
              "sub": "Força",
              "obtain": "Craftado.\nMelhora a eficiência energética da mineradora; cada unidade adiciona +1 de força."
            },
            {
              "name": "Muffler",
              "id": "infinity_nexus_core:muffler_upgrade",
              "src": "../assets/core/items/muffler_upgrade.png",
              "alt": "Muffler Upgrade",
              "type": "item",
              "sub": "Silêncio",
              "obtain": "Craftado.\nDesativa o som da mineradora (1 unidade já basta)."
            },
            {
              "name": "Pusher",
              "id": "infinity_nexus_core:pusher_upgrade",
              "src": "../assets/core/items/pusher_upgrade.png",
              "alt": "Pusher Upgrade",
              "type": "item",
              "sub": "Saída",
              "obtain": "Craftado.\nEjeita automaticamente os itens minerados para o inventário conectado no lado configurado do upgrade."
            }
          ]
        },
        {
          "key": "utilidades",
          "title": "Utilidades",
          "icon": "fas fa-toolbox",
          "desc": "Itens de suporte para registrar minérios e conectar a máquina a outros inventários.",
          "entries": [
            {
              "name": "Núcleo de Dados",
              "id": "infinity_nexus_miner:data_core",
              "src": "../assets/miner/items/data_core.png",
              "alt": "Núcleo de Dados",
              "type": "item",
              "sub": "Automação",
              "obtain": "Craftado.\nSalvar dados de blocos de minérios minerados apos usar setar o minerio usando Shift + botão direito nele.\nQuando os dados de um minério chegam ao máximo, ele pode ser utilizado no Minerador Compacto."
            },
            {
              "name": "Ferramenta de Linkagem",
              "id": "infinity_nexus_core:linking_tool",
              "src": "../assets/core/items/linking_tool.png",
              "alt": "Ferramenta de Linkagem",
              "type": "item",
              "sub": "Slot 15",
              "obtain": "Craftada.\nLinka a saída da mineradora a um inventário num raio de 100 blocos.\nShift+clique com o botão direito no inventário de destino copia as coordenadas para a ferramenta."
            }
          ]
        }
      ]
    }
  ],
  "machines": [
    {
      "id": "miner",
      "icon": "fas fa-industry",
      "src": "../assets/miner/blocks/miner.png",
      "alt": "Mineradora",
      "name": "Mineradora",
      "sub": "Multibloco • minera por área",
      "desc": "Máquina multibloco de mineração automática. Precisa de estrutura montada, componente instalado e energia ou combustível.",
      "how": [
        {
          "title": "Como ela minera",
          "text": "A cada operação ela sorteia **um único bloco** dentro de um volume abaixo dela e processa apenas esse bloco. O volume é centrado na máquina e cresce com o nível do componente.",
          "list": [
            "**Ar**: entra na área, mas não gera drop.",
            "**Minério** (tag `c:ores`): é processado e gera drop.",
            "**Outros blocos**: podem ser sorteados, mas não geram drop.",
            "O drop usa a **picareta** do slot de encantamento (ou netherite padrão) e respeita **Fortuna**.",
            "O **slot de receita/filtro** (18) define a receita usada para o bloco encontrado."
          ]
        },
        {
          "title": "Tamanho da área por nível",
          "table": {
            "head": ["Nível do componente", "Área (X × Y × Z)", "Raio horizontal", "Profundidade"],
            "rows": [
              ["1–2", "3 × 3 × 3", "1 bloco", "2 a 4 blocos"],
              ["3–4", "5 × 5 × 5", "2 blocos", "2 a 6 blocos"],
              ["5–6", "7 × 7 × 7", "3 blocos", "2 a 8 blocos"],
              ["7–9", "9 × 9 × 9", "4 blocos", "2 a 10 blocos"]
            ]
          }
        }
      ],
      "recipe": {
        "title": "Receita processada (JSON) • iron_ore.json",
        "code": {
          "type": "infinity_nexus_miner:mining",
          "energy": 100,
          "level": "#infinity_nexus_core:up_3",
          "fortune": true,
          "ingredient": "#c:ores/iron",
          "output": {
            "id": "minecraft:raw_iron"
          }
        }
      }
    },
    {
      "id": "compact",
      "icon": "fas fa-compress",
      "src": "../assets/miner/blocks/compact_miner.png",
      "alt": "Minerador Compacto",
      "name": "Minerador Compacto",
      "sub": "Compacto • minera por Núcleo de Dados",
      "desc": "Versão compacta de fim de jogo. Não usa área, estrutura multibloco nem blocos de ar.",
      "how": [
        {
          "title": "Como ele minera",
          "text": "Ele minera diretamente os minérios registrados no **Núcleo de Dados**. Para funcionar, é preciso ter pelo menos um minério **completo** no Núcleo e um **componente** instalado.",
          "list": [
            "A cada operação ele sorteia um minério completo do Núcleo de Dados.",
            "O drop usa a picareta do slot de encantamento (ou netherite padrão) e respeita **Fortuna**.",
            "O nível da máquina pode gerar cópias extras do drop (chance de 30%, bônus a cada 3 níveis).",
            "Não precisa de minério no mundo ao redor."
          ]
        }
      ]
    }
  ],
  "config": [
    {
      "key": "as_infinity_mod_installed",
      "default": "false",
      "description": "Define se o mod Infinity Nexus Machines está instalado."
    },
    {
      "key": "miner_mining_cost_component_durability",
      "default": "true",
      "description": "Define se o componente perde durabilidade ao minerar (itens não duráveis são consumidos)."
    },
    {
      "key": "max_fortune_level",
      "default": "9",
      "description": "Nível máximo de Fortuna da Mineradora (1 a 9)."
    },
    {
      "key": "miner_energy_capacity",
      "default": "150000",
      "description": "Quantidade de energia que a Mineradora armazena."
    },
    {
      "key": "miner_energy_transfer",
      "default": "100000",
      "description": "Quantidade de energia que a Mineradora transfere."
    },
    {
      "key": "miner_fuel_multiplier",
      "default": "5",
      "description": "Multiplicador da geração de energia por combustível (ex.: carvão 1600 × 5)."
    },
    {
      "key": "miner_energy_per_operation",
      "default": "100",
      "description": "Energia consumida por operação (base dos cálculos)."
    },
    {
      "key": "miner_can_be_use_silk_touch",
      "default": "false",
      "description": "Define se a Mineradora pode coletar minérios com Toque Suave."
    },
    {
      "key": "max_core_data_ores",
      "default": "256",
      "description": "Quantidade de minério necessária no Núcleo de Dados para a mineradora compacta."
    }
  ],
  "configCode": `#O Mod Infinity Nexus Machines esta istalado?
as_infinity_mod_installed = false
#Define ao minerar o componente de perderá durabilidade (se o componente não for um item duravel ele será consumido)
miner_mining_cost_component_durability = true
#Define o nivel maximo de fortuna da Mineradora
# Default: 9
# Range: 1 ~ 9
max_fortune_level = 9
#Define a quantidade de energia que a Mineradora vai armazenar
# Default: 150000
# Range: > 1
miner_energy_capacity = 150000
#Define a quantidade de energia que a Mineradora vai transferir
# Default: 100000
# Range: > 1
miner_energy_transfer = 100000
#Define o valor que a Mineradora vai multiplicar a geração de combustível. Ex: Carvão == 1600 * miner_fuel_multiplier = Energia que um caravão vai gerar
# Default: 5
# Range: > 1
miner_fuel_multiplier = 5
#Define a quantidade de energia que a Mineradora consumirá por operação (a base para os calculos)
# Default: 100
# Range: > 1
miner_energy_per_operation = 100
#Define a se a Mineradora pode ou não pegar minerios com Toque Suave
miner_can_be_use_silk_touch = false
#Define a qauntidade necessaria para o Data Core funcionar na mineradora compacta
# Default: 256
# Range: > 1
max_core_data_ores = 256`,
  "configCommand": "/InfinityNexusMiner reload",
  "datapack": {
    "title": "Datapack",
    "icon": "fas fa-file-code",
    "desc": "Como adicionar uma receita de mineração ao Infinity Nexus Miner por datapack, sem recompilar o mod.",
    "groups": [
      {
        "key": "receitas-mineracao",
        "title": "Receitas de mineração",
        "icon": "fas fa-hammer",
        "desc": "A Mineradora carrega receitas do tipo infinity_nexus_miner:mining de data/<namespace>/recipe/. O caminho e o nome do arquivo formam o ID da receita.",
        "entries": [
          {
            "name": "Onde criar o arquivo",
            "desc": "Dentro do datapack, crie o arquivo em data/<namespace>/recipe/miner/. Use o seu próprio namespace para não sobrescrever receitas do mod. O nome do arquivo é o ID da receita.",
            "list": [
              "pack.mcmeta na raiz do datapack.",
              "data/<namespace>/recipe/miner/meu_minerio.json.",
              "O jogo carrega qualquer .json abaixo de data/<namespace>/recipe/; a pasta miner/ é só organização."
            ]
          },
          {
            "name": "Exemplo de receita",
            "desc": "Esta receita faz a Mineradora reconhecer o bloco definido em ingredient e entregar o item de output quando ele for sorteado. O level exige um componente que corresponda à tag informada.",
            "file": "data/meu_datapack/recipe/miner/meu_minerio.json",
            "code": `{
  "type": "infinity_nexus_miner:mining",
  "energy": 100,
  "level": "#infinity_nexus_core:up_3",
  "fortune": true,
  "ingredient": "minecraft:iron_ore",
  "output": {
    "id": "minecraft:raw_iron",
    "count": 1
  }
}`
          },
          {
            "name": "Campos da receita",
            "desc": "Todos os campos são obrigatórios.",
            "list": [
              "type: sempre infinity_nexus_miner:mining.",
              "energy: valor exibido no JEI; o consumo real usa energy_per_operation_base da config.",
              "level: ingrediente ou tag do componente exigido, como #infinity_nexus_core:up_3.",
              "fortune: true aplica Fortuna da picareta; false entrega sempre o output da receita.",
              "ingredient: tag ou item do bloco minerado, como #c:ores/iron ou minecraft:iron_ore.",
              "output: item entregue; id é obrigatório e count é opcional (padrão 1)."
            ]
          },
          {
            "name": "Dica para mods opcionais",
            "desc": "Se a receita depende de outro mod, adicione uma condição para o jogo ignorá-la quando o mod não estiver instalado.",
            "file": "data/meu_datapack/recipe/miner/meu_minerio.json",
            "code": `{
  "type": "infinity_nexus_miner:mining",
  "energy": 100,
  "level": "#infinity_nexus_core:up_3",
  "fortune": true,
  "ingredient": "outromod:minerio_custom",
  "output": {
    "id": "outromod:lingote_custom"
  },
  "neoforge:conditions": [
    {
      "type": "neoforge:mod_loaded",
      "modid": "outromod"
    }
  ]
}`
          }
        ]
      }
    ]
  },
  "commands": [
    {
      "command": "<code>/InfinityNexusMiner reload</code>",
      "description": "Recarrega as configurações do mod [OP]."
    },
    {
      "command": "<code>/infinitynexusminer minertp &lt;jogador&gt; &lt;dimensão&gt; &lt;x&gt; &lt;y&gt; &lt;z&gt; &lt;pit&gt;</code>",
      "description": "Teleporta um jogador para a sua mineradora(comando restrito)."
    }
  ],
  "info": [
    {
      "icon": "fas fa-tag",
      "label": "Nome",
      "value": "Infinity Nexus Miner"
    },
    {
      "icon": "fas fa-barcode",
      "label": "ID",
      "value": "infinity_nexus_miner"
    },
    {
      "icon": "fas fa-gem",
      "label": "Categoria",
      "value": "Recursos"
    },
    {
      "icon": "fas fa-user",
      "label": "Autor",
      "value": "Reavik"
    },
    {
      "icon": "fas fa-link",
      "label": "Dependência [OBG]",
      "value": "Infinity Nexus Core"
    },
    {
      "icon": "fas fa-code-branch",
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
