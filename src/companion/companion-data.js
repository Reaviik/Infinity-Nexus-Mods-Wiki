// Dados do mod Infinity Nexus Companion. Schema: mod, prints, sections (render/groups/entries), commands, config, configCode, configFile e info.
window.COMPANION_DATA = {
  "mod": {
    "name": "Infinity Nexus Companion",
    "id": "infinity_nexus_companion",
    "category": "Criaturas",
    "author": "Reavik",
    "curseId": 1393836
  },
  "prints": [
    {
      "src": "../assets/companion/items/alien_skin.png",
      "alt": "Skin Alien do companheiro",
      "caption": "Forma Alien: um pequeno ser com laser laranja, desbloqueada por Skin Alien."
    },
    {
      "src": "../assets/companion/items/orb_skin.png",
      "alt": "Skin Orb do companheiro",
      "caption": "Forma Orb: uma esfera flutuante com laser cinza, desbloqueada por Skin Orb."
    },
    {
      "src": "../assets/companion/items/ship_skin.png",
      "alt": "Skin Ship do companheiro",
      "caption": "Forma Ship: uma nave compacta amarela, desbloqueada por Skin Ship."
    },
    {
      "src": "../assets/companion/items/cube_skin.png",
      "alt": "Skin Cube do companheiro",
      "caption": "Forma Cube: um cubo verde robótico, desbloqueada por Skin Cube."
    },
    {
      "src": "../assets/companion/items/robot_skin.png",
      "alt": "Skin Robot do companheiro",
      "caption": "Forma Robot: um robô prateado, desbloqueada por Skin Robot."
    }
  ],
  "sections": [
    {
      "key": "skins",
      "title": "Skins",
      "icon": "fas fa-mask",
      "kind": "items",
      "render": "grid",
      "desc": "Coloque a skin no slot de skin do pet para mudar a aparência. Passe o mouse sobre um card para ver a receita.",
      "groups": [
        {
          "key": "skins",
          "title": "Formas do Companheiro",
          "icon": "fas fa-mask",
          "desc": "Cada skin muda o modelo, o tamanho e a cor do laser do pet. A forma padrão (Default) não precisa de item.",
          "entries": [
            {
              "name": "Skin Alien",
              "id": "infinity_nexus_companion:alien_skin",
              "src": "../assets/companion/items/alien_skin.png",
              "alt": "Skin Alien",
              "sub": "Forma Alien",
              "obtain": "Craftada: 8 slime ball + 1 pólvora (padrão S S S / S G S / S S S).\nEquipada no slot de skin, aplica o modelo Alien (laser laranja)."
            },
            {
              "name": "Skin Orb",
              "id": "infinity_nexus_companion:orb_skin",
              "src": "../assets/companion/items/orb_skin.png",
              "alt": "Skin Orb",
              "sub": "Forma Orb",
              "obtain": "Craftada: 8 ender pearl + 1 barra de ouro (padrão E E E / E G E / E E E).\nEquipada no slot de skin, aplica o modelo Orb (laser cinza).\nÉ o ícone da aba criativa do mod."
            },
            {
              "name": "Skin Ship",
              "id": "infinity_nexus_companion:ship_skin",
              "src": "../assets/companion/items/ship_skin.png",
              "alt": "Skin Ship",
              "sub": "Forma Ship",
              "obtain": "Craftada: 8 barras de ferro + 1 carvão (padrão I I I / I C I / I I I).\nEquipada no slot de skin, aplica o modelo Ship (laser amarelo). É a menor forma do pet (escala 0.15)."
            },
            {
              "name": "Skin Cube",
              "id": "infinity_nexus_companion:cube_skin",
              "src": "../assets/companion/items/cube_skin.png",
              "alt": "Skin Cube",
              "sub": "Forma Cube",
              "obtain": "Craftada: 8 redstone + 1 diamante (padrão R R R / R D R / R R R).\nEquipada no slot de skin, aplica o modelo Cube (laser verde)."
            },
            {
              "name": "Skin Robot",
              "id": "infinity_nexus_companion:robot_skin",
              "src": "../assets/companion/items/robot_skin.png",
              "alt": "Skin Robot",
              "sub": "Forma Robot",
              "obtain": "Craftada: 8 blocos de ferro + 1 bloco de redstone (padrão I I I / I R I / I I I).\nEquipada no slot de skin, aplica o modelo Robot (laser prateado). É a forma com recarga mais rápida (90 ticks)."
            }
          ]
        }
      ]
    },
    {
      "key": "modulos",
      "title": "Módulos",
      "icon": "fas fa-microchip",
      "kind": "items",
      "render": "grid",
      "desc": "Os módulos são instalados nos slots de módulo do pet e ligam funções automáticas. Passe o mouse sobre um card para ver os detalhes.",
      "groups": [
        {
          "key": "combate",
          "title": "Combate e Detecção",
          "icon": "fas fa-swords",
          "desc": "Módulos que atacam inimigos e revelam ameaças ao redor do dono.",
          "entries": [
            {
              "name": "Módulo de Ataque",
              "id": "infinity_nexus_companion:attack_module",
              "src": "../assets/companion/items/attack_module.png",
              "alt": "Módulo de Ataque",
              "sub": "Combate",
              "obtain": "Ataca automaticamente mobs hostis próximos.\nDano: 5 (+1 por nível).\nAlcance base: 10 blocos (sem bônus por nível por padrão).\nIgnora entidades na blacklist do item e na lista global attackModuleBlacklist.\nReceita: 4 ferro + 4 redstone + 1 espada de diamante.\nRecraftar o módulo sozinho na bancada gera um módulo novo (limpa os componentes)."
            },
            {
              "name": "Módulo de Escaneamento",
              "id": "infinity_nexus_companion:enemy_scan_module",
              "src": "../assets/companion/items/enemy_scan_module.png",
              "alt": "Módulo de Escaneamento",
              "sub": "Combate",
              "obtain": "Aplica o efeito Brilho (Glowing) em mobs hostis dentro do alcance.\nAlcance: 16 blocos (+1 por nível).\nDuração do efeito: 200 ticks (+20 por nível).\nIgnora mobs com nome (name tag).\nReceita: 4 ender eye + 4 redstone + 1 bússola."
            }
          ]
        },
        {
          "key": "coleta",
          "title": "Mineração e Coleta",
          "icon": "fas fa-gem",
          "desc": "Módulos que recolhem itens e quebram minérios para o dono.",
          "entries": [
            {
              "name": "Módulo de Picareta",
              "id": "infinity_nexus_companion:pickaxe_module",
              "src": "../assets/companion/items/pickaxe_module.png",
              "alt": "Módulo de Picareta",
              "sub": "Mineração",
              "obtain": "Minera blocos da tag c:ores dentro do alcance.\nAlcance: 8 blocos (+0.5 por nível).\nUsa a picareta na mão do jogador (durabilidade, encantamentos e drops normais).\nCaptura os drops para a posição do pet.\nGanha XP a cada 32 minérios.\nReceita: 3 ferro + 2 gravetos + 4 redstone."
            },
            {
              "name": "Módulo de Vácuo",
              "id": "infinity_nexus_companion:vacuum_module",
              "src": "../assets/companion/items/vacuum_module.png",
              "alt": "Módulo de Vácuo",
              "sub": "Coleta",
              "obtain": "Atrai itens caídos no chão para os slots de item do pet.\nAlcance: 8 blocos (+0.3 por nível).\nRespeita os slots bloqueados por nível.\nGanha XP a cada 128 itens coletados.\nReceita: 3 ferro + 5 lápis-lazúli + 1 lodestone."
            },
            {
              "name": "Módulo de Destaque de Minério",
              "id": "infinity_nexus_companion:ore_highlight_module",
              "src": "../assets/companion/items/ore_highlight_module.png",
              "alt": "Módulo de Destaque de Minério",
              "sub": "Mineração",
              "obtain": "Escaneia blocos da tag c:ores e envia a lista de posições para o dono.\nO cliente desenha o contorno dos minérios no mundo.\nAlcance: 16 blocos (+1 por nível).\nCor padrão: 0x00FF00 (verde); intervalo de atualização: 20 ticks.\nReceita: 2 lightning rod + 3 redstone + 1 ender eye + 4 netherite scrap."
            }
          ]
        },
        {
          "key": "suporte",
          "title": "Suporte e Utilidades",
          "icon": "fas fa-heart",
          "desc": "Módulos que cuidam do dono e organizam recursos.",
          "entries": [
            {
              "name": "Módulo de Cura",
              "id": "infinity_nexus_companion:heal_module",
              "src": "../assets/companion/items/heal_module.png",
              "alt": "Módulo de Cura",
              "sub": "Suporte",
              "obtain": "Aplica Regeneração no dono quando ele está com vida abaixo do máximo.\nAmplificador aumenta a cada 2 níveis.\nDuração: 100 ticks (+10 por nível).\nReceita: 6 pó de glowstone + 2 redstone + 1 maçã."
            },
            {
              "name": "Módulo de Comida",
              "id": "infinity_nexus_companion:food_module",
              "src": "../assets/companion/items/food_module.png",
              "alt": "Módulo de Comida",
              "sub": "Suporte",
              "obtain": "Consome a comida guardada no slot utilitário do pet (slot 20) para alimentar o dono.\nSó age quando o dono pode comer.\nDevolve o recipiente (ex.: tigela) ao slot após consumir.\nReceita: 6 pão + 2 bife + 1 maçã."
            },
            {
              "name": "Módulo de Teleporte",
              "id": "infinity_nexus_companion:teleport_module",
              "src": "../assets/companion/items/teleport_module.png",
              "alt": "Módulo de Teleporte",
              "sub": "Utilidade",
              "obtain": "Envia itens dos primeiros slots do pet para um baú vinculado.\nAceita qualquer dimensão (guarda coordenadas + dimensão).\nProcessa 3 slots (+1 a cada 2 níveis).\nGanha XP a cada 128 itens enviados.\nO destino é lido dos componentes teleport_module_cords e teleport_module_dimension do módulo.\nReceita: 4 ender pearl + 4 gravetos + 1 baú."
            }
          ]
        }
      ]
    }
  ],
  "commands": [
    {
      "command": "<code>/pet info [jogador]</code>",
      "description": "Mostra nível, XP e informações do companheiro."
    },
    {
      "command": "<code>/pet ativar</code>",
      "description": "Ativa o companheiro (spawn/posicionamento ao lado do dono)."
    },
    {
      "command": "<code>/pet desativar</code>",
      "description": "Desativa/recolhe o companheiro."
    },
    {
      "command": "<code>/pet-admin summon &lt;jogador&gt;</code>",
      "description": "Invoca um companheiro para o jogador [OP]."
    },
    {
      "command": "<code>/pet-admin tp [jogador]</code>",
      "description": "Teleporta o companheiro até o jogador [OP]."
    },
    {
      "command": "<code>/pet-admin remove &lt;jogador&gt;</code>",
      "description": "Remove o companheiro do jogador [OP]."
    },
    {
      "command": "<code>/pet-admin reset &lt;jogador&gt;</code>",
      "description": "Reseta nível e progresso do companheiro [OP]."
    },
    {
      "command": "<code>/pet-admin xp &lt;jogador&gt; get</code>",
      "description": "Consulta o XP do companheiro [OP]."
    },
    {
      "command": "<code>/pet-admin xp &lt;jogador&gt; add &lt;valor&gt;</code>",
      "description": "Adiciona XP ao companheiro [OP]."
    },
    {
      "command": "<code>/pet-admin xp &lt;jogador&gt; set &lt;valor&gt;</code>",
      "description": "Define o XP do companheiro [OP]."
    },
    {
      "command": "<code>/pet-admin level &lt;jogador&gt; get</code>",
      "description": "Consulta o nível do companheiro [OP]."
    },
    {
      "command": "<code>/pet-admin level &lt;jogador&gt; add &lt;valor&gt;</code>",
      "description": "Adiciona níveis ao companheiro [OP]."
    },
    {
      "command": "<code>/pet-admin level &lt;jogador&gt; set &lt;valor&gt;</code>",
      "description": "Define o nível do companheiro [OP]."
    }
  ],
  "config": [
    {
      "key": "messagePrefix",
      "default": "\"[Pet]\"",
      "description": "Prefixo exibido nas mensagens do pet (General Settings)."
    },
    {
      "key": "enablePetSpawn",
      "default": "true",
      "description": "Permite gerar/atribuir pets no mundo."
    },
    {
      "key": "maxPetLevel",
      "default": "10",
      "description": "Nível máximo do companheiro."
    },
    {
      "key": "autoAssignPetOnFirstLogin",
      "default": "true",
      "description": "Atribui automaticamente um pet no primeiro login do jogador."
    },
    {
      "key": "skinTooltipValue",
      "default": "\"Pet Skin\"",
      "description": "Valor usado no tooltip das skins."
    },
    {
      "key": "xpRequirementsPerLevel",
      "default": "[50, 150, 400, 800, 1500, 3000, 6000, 12000, 25000, 50000, 100000]",
      "description": "XP necessário para alcançar cada nível (0–10)."
    },
    {
      "key": "itemSlotLevels",
      "default": "[0, 1, 2, 3, 4, 5, 6, 8, 10]",
      "description": "Nível necessário para desbloquear cada slot de item."
    },
    {
      "key": "moduleSlotLevels",
      "default": "[0, 1, 2, 3, 4, 5, 6, 8, 10]",
      "description": "Nível necessário para desbloquear cada slot de módulo."
    },
    {
      "key": "helmetUnlockLevels",
      "default": "[0, 1, 3, 5, 7, 9, 12, 16, 20, 25]",
      "description": "Níveis em que o pet pode usar capacetes (proteção por nível)."
    },
    {
      "key": "enableAttackModule",
      "default": "true",
      "description": "Liga/desliga o Módulo de Ataque."
    },
    {
      "key": "enableEnemyScanModule",
      "default": "true",
      "description": "Liga/desliga o Módulo de Escaneamento."
    },
    {
      "key": "enableVacuumModule",
      "default": "true",
      "description": "Liga/desliga o Módulo de Vácuo."
    },
    {
      "key": "enablePickaxeModule",
      "default": "true",
      "description": "Liga/desliga o Módulo de Picareta."
    },
    {
      "key": "enableHealModule",
      "default": "true",
      "description": "Liga/desliga o Módulo de Cura."
    },
    {
      "key": "enableTeleportModule",
      "default": "true",
      "description": "Liga/desliga o Módulo de Teleporte."
    },
    {
      "key": "enableFoodModule",
      "default": "true",
      "description": "Liga/desliga o Módulo de Comida."
    },
    {
      "key": "enableOreHighlightModule",
      "default": "true",
      "description": "Liga/desliga o Módulo de Destaque de Minério."
    },
    {
      "key": "attackModuleXp",
      "default": "1",
      "description": "XP ganho por abate com o Módulo de Ataque."
    },
    {
      "key": "vacuumModuleXp",
      "default": "1",
      "description": "XP ganho por ciclo do Módulo de Vácuo."
    },
    {
      "key": "pickaxeModuleXp",
      "default": "1",
      "description": "XP ganho por ciclo do Módulo de Picareta."
    },
    {
      "key": "teleportModuleXp",
      "default": "1",
      "description": "XP ganho por ciclo do Módulo de Teleporte."
    },
    {
      "key": "attackModuleDamage",
      "default": "5.0",
      "description": "Dano base do Módulo de Ataque."
    },
    {
      "key": "attackModuleDamagePerLevel",
      "default": "1.0",
      "description": "Dano adicional por nível do Módulo de Ataque."
    },
    {
      "key": "attackModuleBlacklist",
      "default": "[]",
      "description": "IDs de entidade que o pet nunca deve atacar (global)."
    },
    {
      "key": "attackModuleRange",
      "default": "10.0",
      "description": "Alcance base do Módulo de Ataque."
    },
    {
      "key": "attackModuleRangePerLevel",
      "default": "0.0",
      "description": "Alcance adicional por nível do Módulo de Ataque."
    },
    {
      "key": "enemyScanModuleRange",
      "default": "16.0",
      "description": "Alcance base do Módulo de Escaneamento."
    },
    {
      "key": "enemyScanModuleRangePerLevel",
      "default": "1.0",
      "description": "Alcance adicional por nível do Módulo de Escaneamento."
    },
    {
      "key": "vacuumModuleRange",
      "default": "8.0",
      "description": "Alcance base do Módulo de Vácuo."
    },
    {
      "key": "vacuumModuleRangePerLevel",
      "default": "0.3",
      "description": "Alcance adicional por nível do Módulo de Vácuo."
    },
    {
      "key": "pickaxeModuleRange",
      "default": "8.0",
      "description": "Alcance base do Módulo de Picareta."
    },
    {
      "key": "pickaxeModuleRangePerLevel",
      "default": "0.5",
      "description": "Alcance adicional por nível do Módulo de Picareta."
    },
    {
      "key": "oreHighlightModuleRange",
      "default": "16.0",
      "description": "Alcance base do Módulo de Destaque de Minério."
    },
    {
      "key": "oreHighlightModuleRangePerLevel",
      "default": "1.0",
      "description": "Alcance adicional por nível do Destaque de Minério."
    },
    {
      "key": "oreHighlightModuleColor",
      "default": "65280 (0x00FF00)",
      "description": "Cor do destaque dos minérios (RGB)."
    },
    {
      "key": "oreHighlightUpdateInterval",
      "default": "20",
      "description": "Intervalo de atualização do destaque em ticks (20 = 1s)."
    },
    {
      "key": "healModuleRegenRate",
      "default": "0.5",
      "description": "Taxa de regeneração do Módulo de Cura."
    },
    {
      "key": "healModuleAmplifierPerLevels",
      "default": "2",
      "description": "Níveis necessários para aumentar o amplificador da Cura em 1."
    },
    {
      "key": "healModuleDurationBase",
      "default": "100",
      "description": "Duração base do efeito de Cura em ticks."
    },
    {
      "key": "healModuleDurationPerLevel",
      "default": "10",
      "description": "Duração adicional por nível do efeito de Cura."
    },
    {
      "key": "teleportModuleBaseSlots",
      "default": "3",
      "description": "Slots processados pelo Módulo de Teleporte (base)."
    },
    {
      "key": "teleportModuleAdditionalSlotsPerLevels",
      "default": "2",
      "description": "Níveis necessários para processar um slot extra no Teleporte."
    },
    {
      "key": "enemyScanModuleEffectDurationBase",
      "default": "200",
      "description": "Duração base do efeito de Escaneamento em ticks."
    },
    {
      "key": "enemyScanModuleEffectDurationPerLevel",
      "default": "20",
      "description": "Duração adicional por nível do efeito de Escaneamento."
    }
  ],
  "configCode": `# Arquivo: config/InfinityNexusCompanion/infinity_nexus_companion.toml
# Valores padrão gerados pelo mod.

[General Settings]
	messagePrefix = "[Pet]"
	enablePetSpawn = true
	maxPetLevel = 10
	autoAssignPetOnFirstLogin = true
	skinTooltipValue = "Pet Skin"

[Progression System Settings]
	xpRequirementsPerLevel = [50, 150, 400, 800, 1500, 3000, 6000, 12000, 25000, 50000, 100000]

[Slot Level Settings]
	itemSlotLevels = [0, 1, 2, 3, 4, 5, 6, 8, 10]
	moduleSlotLevels = [0, 1, 2, 3, 4, 5, 6, 8, 10]
	helmetUnlockLevels = [0, 1, 3, 5, 7, 9, 12, 16, 20, 25]

[Module Settings]
	enableAttackModule = true
	enableEnemyScanModule = true
	enableVacuumModule = true
	enablePickaxeModule = true
	enableHealModule = true
	enableTeleportModule = true
	enableFoodModule = true
	enableOreHighlightModule = true

[Module XP Settings]
	attackModuleXp = 1
	vacuumModuleXp = 1
	pickaxeModuleXp = 1
	teleportModuleXp = 1

[Module Damage Settings]
	attackModuleDamage = 5.0
	attackModuleDamagePerLevel = 1.0
	attackModuleBlacklist = []

[Module Range Settings]
	attackModuleRange = 10.0
	attackModuleRangePerLevel = 0.0
	enemyScanModuleRange = 16.0
	enemyScanModuleRangePerLevel = 1.0
	vacuumModuleRange = 8.0
	vacuumModuleRangePerLevel = 0.3
	pickaxeModuleRange = 8.0
	pickaxeModuleRangePerLevel = 0.5

[Ore Highlight Module Settings]
	oreHighlightModuleRange = 16.0
	oreHighlightModuleRangePerLevel = 1.0
	oreHighlightModuleColor = 65280
	oreHighlightUpdateInterval = 20

[Module Speed Settings]
	speedModuleSpeedBoost = 0.2

[Module Regen Settings]
	healModuleRegenRate = 0.5
	healModuleAmplifierPerLevels = 2
	healModuleDurationBase = 100
	healModuleDurationPerLevel = 10

[Teleport Module Settings]
	teleportModuleBaseSlots = 3
	teleportModuleAdditionalSlotsPerLevels = 2

[Enemy Scan Module Settings]
	enemyScanModuleEffectDurationBase = 200
	enemyScanModuleEffectDurationPerLevel = 20

[Module Level Ranges]
	attackModuleLevelRanges = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
	oreScanModuleLevelRanges = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
	vacuumModuleLevelRanges = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
	pickaxeModuleLevelRanges = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
	healModuleLevelRanges = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
	teleportModuleLevelRanges = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]`,
  "configFile": "config/InfinityNexusCompanion/infinity_nexus_companion.toml",
  "info": [
    {
      "icon": "fas fa-tag",
      "label": "Nome",
      "value": "Infinity Nexus Companion"
    },
    {
      "icon": "fas fa-barcode",
      "label": "ID",
      "value": "infinity_nexus_companion"
    },
    {
      "icon": "fas fa-dragon",
      "label": "Categoria",
      "value": "Criaturas"
    },
    {
      "icon": "fas fa-user",
      "label": "Autor",
      "value": "Reavik"
    },
    {
      "icon": "fas fa-link",
      "label": "Dependências",
      "value": "Nenhuma (mod independente)"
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
    },
    {
      "icon": "fas fa-gamepad",
      "label": "Minecraft / NeoForge",
      "value": "26.1.2 / 26.1.2.126"
    },
    {
      "icon": "fas fa-microchip",
      "label": "Módulos",
      "count": "modulos"
    },
    {
      "icon": "fas fa-mask",
      "label": "Skins",
      "count": "skins"
    }
  ]
};
