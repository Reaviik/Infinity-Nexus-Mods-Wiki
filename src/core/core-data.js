// Dados da wiki do Infinity Nexus Core.
// Schema base: mod, sections (render/groups/entries), blocos, dados, api, integracao, tags e info.
window.CORE_DATA = {
  "mod": {
    "name": "Infinity Nexus Core",
    "id": "infinity_nexus_core",
    "category": "Biblioteca",
    "author": "Reavik",
    "curseId": 1053250
  },
  "sections": [
    {
      "key": "componentes",
      "title": "Componentes",
      "icon": "fas fa-microchip",
      "kind": "items",
      "render": "grid",
      "desc": "Os componentes definem o nível de uma máquina. Segure o componente e clique com o botão direito na máquina para instalar; cada instalação consome durabilidade. Segure Shift sobre o item para ver tier, durabilidade e instruções.",
      "groups": [
        {
          "key": "tiers",
          "title": "Tiers de componente",
          "code": "TIER",
          "icon": "fas fa-layer-group",
          "desc": "Quanto maior o tier, maior a durabilidade e o bônus aplicado pela máquina. O nível é lido por ModUtils.getComponentLevel.",
          "entries": [
            {
              "name": "Redstone Component",
              "id": "infinity_nexus_core:redstone_component",
              "sub": "Tier 1",
              "desc": "Componente inicial para máquinas de baixo tier.",
              "attrs": [
                { "label": "Tier", "value": "1" },
                { "label": "Durabilidade", "value": "1.000" },
                { "label": "Raridade", "value": "Comum" },
                { "label": "Stack", "value": "1" }
              ],
              "more": "Instalado no slot de componente da máquina. A durabilidade é consumida a cada uso do componente."
            },
            {
              "name": "Basic Component",
              "id": "infinity_nexus_core:basic_component",
              "sub": "Tier 2",
              "desc": "Componente básico, com o dobro da durabilidade do tier 1.",
              "attrs": [
                { "label": "Tier", "value": "2" },
                { "label": "Durabilidade", "value": "2.000" },
                { "label": "Raridade", "value": "Comum" },
                { "label": "Stack", "value": "1" }
              ],
              "more": "Aceito pelas tags up_1 e up_2."
            },
            {
              "name": "Reinforced Component",
              "id": "infinity_nexus_core:reinforced_component",
              "sub": "Tier 3",
              "desc": "Componente reforçado para máquinas de tier intermediário.",
              "attrs": [
                { "label": "Tier", "value": "3" },
                { "label": "Durabilidade", "value": "4.000" },
                { "label": "Raridade", "value": "Incomum" },
                { "label": "Stack", "value": "1" }
              ],
              "more": "Aceito pelas tags up_1 a up_3."
            },
            {
              "name": "Logic Component",
              "id": "infinity_nexus_core:logic_component",
              "sub": "Tier 4",
              "desc": "Componente lógico, focado em automação mais avançada.",
              "attrs": [
                { "label": "Tier", "value": "4" },
                { "label": "Durabilidade", "value": "8.000" },
                { "label": "Raridade", "value": "Incomum" },
                { "label": "Stack", "value": "1" }
              ],
              "more": "Aceito pelas tags up_1 a up_4."
            },
            {
              "name": "Advanced Component",
              "id": "infinity_nexus_core:advanced_component",
              "sub": "Tier 5",
              "desc": "Componente avançado para máquinas de alto tier.",
              "attrs": [
                { "label": "Tier", "value": "5" },
                { "label": "Durabilidade", "value": "16.000" },
                { "label": "Raridade", "value": "Raro" },
                { "label": "Stack", "value": "1" }
              ],
              "more": "Aceito pelas tags up_1 a up_5."
            },
            {
              "name": "Refined Component",
              "id": "infinity_nexus_core:refined_component",
              "sub": "Tier 6",
              "desc": "Componente refinado, com durabilidade elevada.",
              "attrs": [
                { "label": "Tier", "value": "6" },
                { "label": "Durabilidade", "value": "32.000" },
                { "label": "Raridade", "value": "Raro" },
                { "label": "Stack", "value": "1" }
              ],
              "more": "Aceito pelas tags up_1 a up_6."
            },
            {
              "name": "Integral Component",
              "id": "infinity_nexus_core:integral_component",
              "sub": "Tier 7",
              "desc": "Componente de tier 7 para máquinas de fim de jogo.",
              "attrs": [
                { "label": "Tier", "value": "7" },
                { "label": "Durabilidade", "value": "64.000" },
                { "label": "Raridade", "value": "Épico" },
                { "label": "Stack", "value": "1" }
              ],
              "more": "Aceito pelas tags up_1 a up_7."
            },
            {
              "name": "Infinity Component",
              "id": "infinity_nexus_core:infinity_component",
              "sub": "Tier 8",
              "desc": "Componente de durabilidade infinita para máquinas de tier máximo.",
              "attrs": [
                { "label": "Tier", "value": "8" },
                { "label": "Durabilidade", "value": "Infinita" },
                { "label": "Raridade", "value": "Épico" },
                { "label": "Stack", "value": "1" }
              ],
              "more": "Pode ser consumido para transformar um Ancestral Component em infinito."
            },
            {
              "name": "Ancestral Component",
              "id": "infinity_nexus_core:ancestral_component",
              "sub": "Tier 9",
              "desc": "Componente de uso único, craftável e também citado pelo guia como saque de pirâmides do deserto.",
              "attrs": [
                { "label": "Tier", "value": "9" },
                { "label": "Usos", "value": "1" },
                { "label": "Raridade", "value": "Épico" },
                { "label": "Receita", "value": "Echo shard, cobre e Infinity Component" },
                { "label": "Stack", "value": "1" }
              ],
              "more": "O guia do mod também indica areia suspeita em pirâmides do deserto. Combine com um Infinity Component na mão secundária e use o ancestral para torná-lo infinito. Se não for transformado, ele é consumido após um uso."
            }
          ]
        }
      ]
    },
    {
      "key": "upgrades",
      "title": "Upgrades",
      "icon": "fas fa-arrow-up",
      "kind": "items",
      "render": "grid",
      "desc": "Upgrades ocupam slots dedicados. Segure o upgrade e clique com o botão direito na máquina para instalar. Speed e Strength empilham até 4 por item; a máquina aceita até 16 unidades de cada.",
      "groups": [
        {
          "key": "modificadores",
          "title": "Modificadores de máquina",
          "code": "UPGRADE",
          "icon": "fas fa-sliders",
          "desc": "Os efeitos são lidos por ModUtils e aplicados pelo código de cada máquina.",
          "entries": [
            {
              "name": "Speed Upgrade",
              "id": "infinity_nexus_core:speed_upgrade",
              "sub": "Stack 4",
              "desc": "Aumenta a velocidade de processamento da máquina.",
              "attrs": [
                { "label": "Efeito", "value": "+1 ponto de speed por unidade" },
                { "label": "Stack", "value": "4" },
                { "label": "Limite por máquina", "value": "16" },
                { "label": "Raridade", "value": "Incomum" }
              ],
              "more": "ProgressUtils.setMaxProgress converte os pontos de speed em redução no tempo da receita, respeitando o mínimo configurado pela máquina."
            },
            {
              "name": "Strength Upgrade",
              "id": "infinity_nexus_core:strength_upgrade",
              "sub": "Stack 4",
              "desc": "Reduz o consumo de energia da máquina.",
              "attrs": [
                { "label": "Efeito", "value": "+10% de eficiência por unidade" },
                { "label": "Stack", "value": "4" },
                { "label": "Limite por máquina", "value": "16" },
                { "label": "Raridade", "value": "Incomum" }
              ],
              "more": "EnergyUtils.extractEnergyFromRecipe aplica a redução sobre o custo ajustado por speed e nível, com custo mínimo de 1."
            },
            {
              "name": "Muffler Upgrade",
              "id": "infinity_nexus_core:muffler_upgrade",
              "sub": "Stack 1",
              "desc": "Silencia os sons da máquina reproduzidos pelo helper do Core.",
              "attrs": [
                { "label": "Efeito", "value": "Desativa sons via SoundUtils.playSoundHideoutMuffler" },
                { "label": "Stack", "value": "1" },
                { "label": "Raridade", "value": "Incomum" }
              ],
              "more": "Sons chamados diretamente por SoundUtils.playSound não são afetados."
            },
            {
              "name": "Pusher Upgrade",
              "id": "infinity_nexus_core:pusher_upgrade",
              "sub": "Stack 1",
              "desc": "Ejeta resultados para o inventário adjacente na direção configurada.",
              "attrs": [
                { "label": "Efeito", "value": "Ejeção automática" },
                { "label": "Bônus", "value": "+4 pontos de speed" },
                { "label": "Direção padrão", "value": "UP" },
                { "label": "Stack", "value": "1" }
              ],
              "more": "Shift + uso alterna a direção: up → down → north → south → west → east. A direção fica no data component pusher_direction."
            }
          ]
        }
      ]
    },
    {
      "key": "utilidades",
      "title": "Utilidades",
      "icon": "fas fa-toolbox",
      "kind": "items",
      "render": "grid",
      "desc": "Ferramentas compartilhadas para conectar inventários e consultar a documentação dentro do jogo.",
      "groups": [
        {
          "key": "ferramentas",
          "title": "Ferramentas",
          "code": "TOOL",
          "icon": "fas fa-wrench",
          "entries": [
            {
              "name": "Linking Tool",
              "id": "infinity_nexus_core:linking_tool",
              "sub": "Sem durabilidade",
              "desc": "Copia as coordenadas de um inventário de destino para receber os resultados da máquina sem cabos.",
              "attrs": [
                { "label": "Alcance", "value": "Até 100 blocos" },
                { "label": "Uso", "value": "Shift + clique direito no bloco" },
                { "label": "Durabilidade", "value": "Infinita" }
              ],
              "more": "O nome do item é atualizado com w=0,x=...,y=...,z=... e as coordenadas também ficam em linkingtool_coords. O LinkedInventory lê o nome para localizar o destino; face é opcional e usa up por padrão."
            },
            {
              "name": "Guia",
              "id": "infinity_nexus_core:guide",
              "sub": "GuideME",
              "desc": "Guia in-game da documentação do Core, exibido quando o GuideME está instalado.",
              "attrs": [
                { "label": "Dependência", "value": "GuideME (opcional)" },
                { "label": "Guide ID", "value": "infinity_nexus_core:guide" },
                { "label": "Stack", "value": "1" }
              ],
              "more": "A aba criativa entrega o item guideme:guide apontando para infinity_nexus_core:guide quando o GuideME está carregado."
            }
          ]
        }
      ]
    }
  ],
  "blocks": [
    {
      "name": "fake_stone",
      "base": "`minecraft:block/stone`",
      "desc": "Bloco de pedra com hardness 2.0, blast resistance 6.0, som `STONE` e map color `STONE`."
    },
    {
      "name": "fake_grass_block",
      "base": "Textura própria `infinity_nexus_core:block/fake_grass_block`",
      "desc": "Bloco de grama com hardness 2.0, blast resistance 6.0, som `ROOTED_DIRT` e map color `GRASS`."
    },
    {
      "name": "fake_dirt",
      "base": "`minecraft:block/dirt`",
      "desc": "Bloco de terra com hardness 2.0, blast resistance 6.0, som `ROOTED_DIRT` e map color `DIRT`."
    }
  ],
  "dataComponents": [
    {
      "name": "`ancestral_component_uses`",
      "type": "`INT` · padrão `1`",
      "desc": "Contador de usos restantes do Ancestral Component. Lido e alterado por `ModUtils.useComponent`."
    },
    {
      "name": "`ancestral_component_durability`",
      "type": "`BOOL` · padrão `false`",
      "desc": "Marca o Ancestral Component como infinito. Também ativa o efeito de foil e altera o tooltip."
    },
    {
      "name": "`pusher_direction`",
      "type": "`STRING` · padrão `\"up\"`",
      "desc": "Direção de ejeção do Pusher Upgrade. Valores usados: `up`, `down`, `north`, `south`, `west`, `east`."
    },
    {
      "name": "`linkingtool_coords`",
      "type": "`BlockPos` · sem padrão",
      "desc": "Coordenadas copiadas pelo Linking Tool. Usado por `LinkedInventory` para localizar o inventário vinculado."
    }
  ],
  "api": [
    {
      "title": "Itens e registros",
      "icon": "fas fa-gem",
      "desc": "Classes que registram o conteúdo compartilhado e definem o comportamento base dos itens.",
      "rows": [
        ["`ComponentItem`", "`items.custom`", "Base dos 9 componentes; tooltip de tier e durabilidade, fusão ancestral + infinity e foil quando infinito."],
        ["`UpgradeItem`", "`items.custom`", "Base dos upgrades; tooltip e ciclo de direção do Pusher."],
        ["`LinkingTool`", "`items.custom`", "Copia coordenadas com Shift + clique direito e grava `linkingtool_coords`."],
        ["`ModItems`", "`items`", "Registra os 15 itens do Core, com stack, raridade, durabilidade e resistência ao fogo."],
        ["`ModBlocks`", "`block.entity`", "Registra `fake_stone`, `fake_grass_block` e `fake_dirt`, além dos respectivos BlockItems."],
        ["`ModTab`", "`tab`", "Cria a aba criativa `infinity_nexus_core` e adiciona o guia do GuideME quando disponível."],
        ["`CoreDataComponents`", "`component`", "Registra os 4 data components persistentes do Core."]
      ]
    },
    {
      "title": "Inventário e automação",
      "icon": "fas fa-boxes-stacked",
      "desc": "APIs para inventários restritos, movimentação de itens e integração com automação.",
      "rows": [
        ["`RestrictedItemStackHandler`", "`itemStackHandler`", "Implementa `WorldlyContainer`; restringe inserção/extração por face, aplica filtros e validadores e dispara callback de mudança."],
        ["`WrappedHandler`", "`block.entity`", "Adapta um handler NeoForge para a interface legada `IItemHandlerModifiable`."],
        ["`ItemStackHandlerUtils`", "`utils`", "Helpers de insert/extract/shrink/grow, leitura de slot e movimentação entre handlers."],
        ["`LinkedInventory`", "`inventory`", "Insere os resultados da máquina em um inventário vinculado usando as coordenadas do Linking Tool."],
        ["`ModUtils`", "`utils`", "Nível de componente/upgrade, speed/strength/muffler/pusher, uso de componente, validação de slot e ejeção pelo Pusher."]
      ]
    },
    {
      "title": "Slots e menus",
      "icon": "fas fa-table-cells",
      "desc": "Componentes reutilizáveis para montar a GUI e o menu das máquinas.",
      "rows": [
        ["`RestrictiveSlot`", "`slots`", "Slot base com limite próprio e bloqueio de componentes/upgrades em slots comuns."],
        ["`ComponentSlot`", "`slots`", "Aceita somente `ComponentItem`, com limite 1."],
        ["`UpgradeSlot`", "`slots`", "Aceita somente `UpgradeItem`, com limite 4."],
        ["`LinkSlot`", "`slots`", "Aceita somente `LinkingTool`, com limite 1."],
        ["`InputSlot` / `FuelSlot` / `FluidItemSlot` / `ResultSlot` / `CastSlot` / `SingleItemSlot` / `SwordSlot`", "`slots`", "Slots especializados para entrada, combustível, fluidos, resultado, moldes, item único e espadas."],
        ["`BaseAbstractContainerMenu`", "`screen`", "Base de menu com `quickMoveStack` e `stillValid`."]
      ]
    },
    {
      "title": "Máquinas, energia e fluidos",
      "icon": "fas fa-industry",
      "desc": "Helpers usados pelas máquinas para instalar upgrades, calcular progresso e mover energia ou fluidos.",
      "rows": [
        ["`SetMachineLevel`", "`block.entity.common`", "Instala ou troca o componente no slot e devolve o componente antigo ao mundo."],
        ["`SetUpgradeLevel`", "`block.entity.common`", "Instala o upgrade no primeiro slot de upgrade vazio e consome 1 unidade."],
        ["`ProgressUtils`", "`utils`", "`setMaxProgress` aplica speed, nível da máquina e tempo mínimo da receita."],
        ["`EnergyUtils`", "`utils`", "Extração de energia por receita, transferência e capabilities de energia de item e de bloco."],
        ["`FluidUtils`", "`utils`", "Transferência tanque ↔ item, tanque ↔ tanque, buckets e leitura de fluid handlers."],
        ["`ModEnergyStorage`", "`utils`", "Base de energy handler com `extract`, `insert`, `setEnergy` e callback `onEnergyChanged`."],
        ["`BaseFluidType`", "`fluid`", "Base para fluid types com texturas de still/flowing e propriedades do fluido."]
      ]
    },
    {
      "title": "Renderização e utilitários",
      "icon": "fas fa-palette",
      "desc": "Widgets de GUI, fake player, sons, partículas e helpers de posicionamento.",
      "rows": [
        ["`EnergyInfoArea` / `FluidTankRenderer` / `InfoArea` / `RenderScreenTooltips`", "`renderer`", "Widgets de GUI para energia, tanques de fluido, áreas de informação e tooltips."],
        ["`GetFakePlayer` / `IFFakePlayer`", "`utils` / `fakePlayer`", "Fake player por `ServerLevel` e rotina de reset para operações automáticas."],
        ["`SoundUtils`", "`utils`", "Som direto e som condicionado ao Muffler Upgrade."],
        ["`SendParticlesPath`", "`utils`", "Cria partículas ao longo de um caminho entre duas posições."],
        ["`GetNewAABB` / `GetResourceLocation` / `MouseUtil`", "`utils`", "Helpers de AABB, criação de `Identifier` e hit-test do mouse."],
        ["`ModTags`", "`utils`", "Expõe as tags `UP_1` a `UP_9` para componentes."],
        ["`DataGenerators` / `ModRecipeProvider` / `ModLootTableProvider` / `ModModelProvider`", "`datagen`", "Provedores de datagen para receitas, loot tables, modelos e dados do mod."]
      ]
    }
  ],
  "integracao": {
    "intro": "O Core é uma dependência de biblioteca: os mods do Infinity Nexus consomem as classes abaixo em vez de reimplementar componentes, upgrades, slots e helpers de máquina.",
    "steps": [
      "Declare `infinity_nexus_core` como dependência do seu mod e use `InfinityNexusCore.MOD_ID` para o namespace.",
      "Use `ModItems` para os componentes, upgrades, Linking Tool e guia; não registre cópias locais.",
      "Use `RestrictedItemStackHandler` para o inventário da máquina e `ComponentSlot`/`UpgradeSlot` nos menus.",
      "Instale componentes com `SetMachineLevel.setMachineLevel` e upgrades com `SetUpgradeLevel.setUpgradeLevel`.",
      "Calcule progresso com `ProgressUtils.setMaxProgress` e energia com `EnergyUtils.extractEnergyFromRecipe`.",
      "Use `SoundUtils.playSoundHideoutMuffler` nos sons da máquina para respeitar o Muffler Upgrade."
    ],
    "snippets": [
      {
        "title": "Instalar componente e upgrade",
        "code": "if (ModUtils.isComponent(heldStack)) {\n    SetMachineLevel.setMachineLevel(heldStack, player, blockEntity, COMPONENT_SLOT, handler);\n} else if (ModUtils.isUpgrade(heldStack)) {\n    SetUpgradeLevel.setUpgradeLevel(heldStack, player, blockEntity, UPGRADE_SLOTS, handler);\n}"
      },
      {
        "title": "Progresso e consumo de energia",
        "code": "int maxProgress = ProgressUtils.setMaxProgress(\n        machineLevel, recipeDuration, handler, UPGRADE_SLOTS, 20);\n\nEnergyUtils.extractEnergyFromRecipe(\n        energyStorage, recipeEnergy, machineLevel, maxProgress, handler, UPGRADE_SLOTS);"
      },
      {
        "title": "Handler restrito por face",
        "code": "RestrictedItemStackHandler handler = new RestrictedItemStackHandler(\n        10, Set.of(0), Set.of(9), resource -> true);\n\nhandler.setSlotsForFace(Direction.UP, new int[]{0, 1});\nhandler.setSlotValidator((slot, resource) -> slot != 9);\nhandler.setOnChangeCallback(() -> setChanged());"
      },
      {
        "title": "Ler data components",
        "code": "int uses = stack.getOrDefault(CoreDataComponents.ANCESTRAL_COMPONENT_USES, 1);\nboolean infinite = stack.getOrDefault(CoreDataComponents.ANCESTRAL_COMPONENT_DURABILITY, false);\nString direction = stack.getOrDefault(CoreDataComponents.PUSHER_DIRECTION, \"up\");\nBlockPos coords = stack.get(CoreDataComponents.LINKINGTOOL_COORDS);"
      },
      {
        "title": "Enviar para inventário vinculado",
        "code": "LinkedInventory.insertItem(\"core_link\", level, outputStack, handler, OUTPUT_SLOTS);"
      }
    ],
    "notes": [
      "O Core não adiciona máquinas próprias; ele fornece a base compartilhada usada pelos outros mods.",
      "Não há config própria do Core. As opções ficam nos mods que consomem a biblioteca.",
      "O Linking Tool funciona sem cabos e tem alcance de até 100 blocos."
    ]
  },
  "tags": [
    { "name": "`infinity_nexus_core:up_1`", "tiers": "Tier 1–9", "desc": "Aceita redstone e todos os componentes superiores." },
    { "name": "`infinity_nexus_core:up_2`", "tiers": "Tier 2–9", "desc": "Aceita basic e todos os componentes superiores." },
    { "name": "`infinity_nexus_core:up_3`", "tiers": "Tier 3–9", "desc": "Aceita reinforced e todos os componentes superiores." },
    { "name": "`infinity_nexus_core:up_4`", "tiers": "Tier 4–9", "desc": "Aceita logic e todos os componentes superiores." },
    { "name": "`infinity_nexus_core:up_5`", "tiers": "Tier 5–9", "desc": "Aceita advanced e todos os componentes superiores." },
    { "name": "`infinity_nexus_core:up_6`", "tiers": "Tier 6–9", "desc": "Aceita refined e todos os componentes superiores." },
    { "name": "`infinity_nexus_core:up_7`", "tiers": "Tier 7–9", "desc": "Aceita integral e todos os componentes superiores." },
    { "name": "`infinity_nexus_core:up_8`", "tiers": "Tier 8–9", "desc": "Aceita infinity e o ancestral." },
    { "name": "`infinity_nexus_core:up_9`", "tiers": "Tier 9", "desc": "Aceita somente o ancestral." }
  ],
  "info": [
    { "icon": "fas fa-tag", "label": "Nome", "value": "Infinity Nexus Core" },
    { "icon": "fas fa-barcode", "label": "ID", "value": "infinity_nexus_core" },
    { "icon": "fas fa-gem", "label": "Categoria", "value": "Biblioteca" },
    { "icon": "fas fa-user", "label": "Autor", "value": "Reavik" },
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
