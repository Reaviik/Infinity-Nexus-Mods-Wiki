// Dados da wiki do Infinity Nexus Essentials.
// Esqueleto: cada modulo e uma categoria selecionavel no sidebar.
window.ESSENTIALS_DATA = {
  "mod": {
    "name": "Infinity Nexus Essentials",
    "id": "infinity_nexus_essentials",
    "category": "Utilidades",
    "author": "Reavik"
  },
  "modules": [
    {
      "key": "homes",
      "name": "Homes",
      "category": "Jogadores e Teletransporte",
      "icon": "fas fa-house",
      "desc": "Salvar, teleportar, visitar e publicar casas, com limite por jogador.",
      "summary": [
        "O módulo Homes permite que cada jogador salve pontos de teletransporte personalizados (homes) e retorne a eles quando quiser.",
        "Cada jogador tem um limite de homes e de homes públicas. O limite final é o maior valor entre o padrão da config, as permissões do jogador/cargo e os slots comprados com coins.",
        "As homes são salvas por jogador em JSON, com nome, coordenadas, rotação, dimensão e estado público/privado."
      ],
      "details": [
        {
          "title": "Salvando homes",
          "icon": "fas fa-location-dot",
          "text": "Use /sethome <nome> (alias /setarhome) para salvar a posição atual. O nome não pode ser vazio e tem no máximo 32 caracteres. Se já existir uma home com o mesmo nome, o mod pede confirmação: execute o comando novamente em até 30 segundos para substituir. Dimensões listadas em blacklistedDimensions não aceitam novas homes."
        },
        {
          "title": "Teletransporte",
          "icon": "fas fa-bolt",
          "text": "Use /home <nome>. Sem a permissão teleport.instant (ou nível de operador 2), o teleporte tem atraso de homeCooldown segundos e mostra contagem regressiva. Morrer durante o atraso cancela o teleporte. Um segundo teleporte é bloqueado enquanto houver um pendente. Homes em dimensões bloqueadas não podem ser acessadas."
        },
        {
          "title": "Homes públicas",
          "icon": "fas fa-globe",
          "text": "Use /homePublicar <nome> para alternar entre pública e privada. Homes públicas podem ser visitadas por qualquer jogador com /homeVisitar <jogador> <nome>. O limite de homes públicas usa o maior valor entre defaultPublicHomeLimit, permissões e slots comprados."
        },
        {
          "title": "Interface (GUI)",
          "icon": "fas fa-window-restore",
          "text": "O comando /homes abre o menu \"Suas Homes\", com até 36 homes por página, ordenadas por nome. Clique numa home para teleportar e use Shift+Clique para abrir as opções (teleportar, deletar com confirmação e publicar/privar). O livro no topo abre a lista de homes públicas de todos os jogadores."
        },
        {
          "title": "Custos opcionais",
          "icon": "fas fa-coins",
          "text": "Os custos usam coins do módulo Economy. Se o Economy estiver desativado ou o custo configurado for 0, a ação é gratuita.",
          "list": [
            "homeSetCost — definir ou substituir uma home.",
            "homeTeleportCost — teleportar para uma home própria.",
            "publicHomeTeleportCost — visitar uma home pública.",
            "homeSlotCost — comprar um slot de home.",
            "publicHomeSlotCost — comprar um slot de home pública."
          ]
        }
      ],
      "commands": [
        { "command": "/homes", "description": "Abre a GUI com suas homes.", "access": "Jogador" },
        { "command": "/homes help [página]", "description": "Mostra a ajuda do módulo.", "access": "Jogador" },
        { "command": "/sethome <nome>", "description": "Define uma nova home na posição atual.", "access": "Jogador" },
        { "command": "/setarhome <nome>", "description": "Alias de /sethome.", "access": "Jogador" },
        { "command": "/home <nome>", "description": "Teleporta para uma de suas homes.", "access": "Jogador" },
        { "command": "/home help [página]", "description": "Mostra a ajuda dos comandos home.", "access": "Jogador" },
        { "command": "/homeDeletar <nome>", "description": "Remove uma de suas homes.", "access": "Jogador" },
        { "command": "/homeVisitar <jogador> <nome>", "description": "Visita uma home pública de outro jogador.", "access": "Jogador" },
        { "command": "/homePublicar <nome>", "description": "Alterna o estado público/privado de uma home.", "access": "Jogador" },
        { "command": "/homes comprar [quantidade]", "description": "Compra slots de home com coins.", "access": "Jogador" },
        { "command": "/homes comprar privada [quantidade]", "description": "Compra slots de home (privada) com coins.", "access": "Jogador" },
        { "command": "/homes comprar publica [quantidade]", "description": "Compra slots de home pública com coins.", "access": "Jogador" },
        { "command": "/homes confirmar <nome>", "description": "Mostra os botões de confirmação para excluir uma home.", "access": "Jogador" },
        { "command": "/homes <jogador>", "description": "Lista as homes de outro jogador.", "access": "Admin (OP 2)" },
        { "command": "/home <nome> <jogador>", "description": "Teleporta para a home de outro jogador.", "access": "Admin (OP 2)" },
        { "command": "/homePublic adicionar <jogador> <nome>", "description": "Torna uma home pública.", "access": "Admin (OP 2)" },
        { "command": "/homePublic remover <jogador> <nome>", "description": "Torna uma home privada.", "access": "Admin (OP 2)" }
      ],
      "permissions": [
        { "node": "home.limit.<n>", "description": "Limite base de homes. Vale o maior valor entre a config, a permissão do jogador e a do cargo." },
        { "node": "home.public.limit.<n>", "description": "Limite base de homes públicas. Vale o maior valor entre a config, a permissão do jogador e a do cargo." },
        { "node": "home.slots.<n>", "description": "Slots de home comprados, somados ao limite base." },
        { "node": "home.public.slots.<n>", "description": "Slots de home pública comprados, somados ao limite base." },
        { "node": "teleport.instant", "description": "Remove o atraso do teleporte. Nível de operador 2 também remove o atraso." }
      ],
      "configFile": "config/InfinityNexusEssentials/homes.toml",
      "config": [
        { "key": "homesEnabled", "default": "true", "description": "Ativa ou desativa o módulo de homes." },
        { "key": "defaultHomeLimit", "default": "3", "description": "Número padrão de homes por jogador (0 a 100)." },
        { "key": "defaultPublicHomeLimit", "default": "1", "description": "Número padrão de homes públicas por jogador (0 a 100)." },
        { "key": "homeCooldown", "default": "5", "description": "Tempo de espera em segundos entre teletransportes para homes (0 a 3600)." },
        { "key": "homeSetCost", "default": "0", "description": "Custo em coins para definir ou substituir uma home (0 = grátis)." },
        { "key": "homeTeleportCost", "default": "0", "description": "Custo em coins para teleportar para uma home própria (0 = grátis)." },
        { "key": "publicHomeTeleportCost", "default": "0", "description": "Custo em coins para visitar uma home pública (0 = grátis)." },
        { "key": "homeSlotCost", "default": "0", "description": "Custo em coins por slot de home comprado (0 = grátis)." },
        { "key": "publicHomeSlotCost", "default": "0", "description": "Custo em coins por slot de home pública comprado (0 = grátis)." },
        { "key": "blacklistedDimensions", "default": "[\"ae2:spatial_storage\"]", "description": "Dimensões onde não é possível definir nem teleportar para homes." }
      ],
      "configCode": `[Homes]
	#Ativar ou desativar o modulo de homes
	homesEnabled = true
	#Numero padrao de homes que um jogador pode ter
	# Default: 3
	# Range: 0 ~ 100
	defaultHomeLimit = 3
	#Numero padrao de homes publicas que um jogador pode ter
	# Default: 1
	# Range: 0 ~ 100
	defaultPublicHomeLimit = 1
	#Tempo de espera em segundos entre teletransportes para homes
	# Default: 5
	# Range: 0 ~ 3600
	homeCooldown = 5
	#Dimensoes onde nao e possivel definir ou teleportar para homes
	blacklistedDimensions = ["ae2:spatial_storage"]
	#Custo em coins para definir uma home (0 = gratis, requer economy habilitado)
	# Default: 0
	# Range: > 0
	homeSetCost = 0
	#Custo em coins para teleportar para uma home propria (0 = gratis, requer economy habilitado)
	# Default: 0
	# Range: > 0
	homeTeleportCost = 0
	#Custo em coins para visitar uma home publica (0 = gratis, requer economy habilitado)
	# Default: 0
	# Range: > 0
	publicHomeTeleportCost = 0
	#Custo em coins por slot de home comprado (0 = gratis, requer economy habilitado)
	# Default: 0
	# Range: > 0
	homeSlotCost = 0
	#Custo em coins por slot de home publica comprado (0 = gratis, requer economy habilitado)
	# Default: 0
	# Range: > 0
	publicHomeSlotCost = 0`,
      "files": [
        { "path": "config/InfinityNexusEssentials/homes.toml", "description": "Configuração do módulo." },
        { "path": "config/InfinityNexusEssentials/homes/<jogador>.json", "description": "Homes salvas por jogador: nome, coordenadas, rotação, dimensão e isPublic." }
      ]
    },
    {
      "key": "warps",
      "name": "Warps",
      "category": "Jogadores e Teletransporte",
      "icon": "fas fa-signs-post",
      "desc": "Pontos públicos normais, VIP e admin para todos os jogadores.",
      "summary": [
        "O módulo Warps cria pontos de teletransporte públicos com três níveis de acesso: NORMAL, VIP e ADMIN.",
        "Cada warp pode ter várias posições; ao usar /warp, uma posição é escolhida aleatoriamente (estilo RTP).",
        "As warps são salvas em um único JSON e podem ser organizadas por uma GUI de editor, com slot fixo, ícone e visibilidade."
      ],
      "details": [
        {
          "title": "Tipos de warp",
          "icon": "fas fa-tags",
          "text": "O tipo define quem pode acessar a warp. Warps NORMAL são livres para todos; VIP exigem nível de operador 1 ou a permissão warp.vip; ADMIN exigem nível de operador 2."
        },
        {
          "title": "Teleporte",
          "icon": "fas fa-bolt",
          "text": "Use /warp <nome> para teleportar. Sem a permissão teleport.instant (ou nível de operador 2), o teleporte tem atraso de warpCooldown segundos e mostra contagem regressiva. Morrer durante o atraso cancela o teleporte, e um segundo teleporte é bloqueado enquanto houver um pendente."
        },
        {
          "title": "Múltiplas posições",
          "icon": "fas fa-location-dot",
          "text": "Uma warp pode ter várias posições. A primeira é a principal e as demais são extras; o teleporte sorteia uma delas. Use /warps-admin addpos para adicionar a posição atual, /warps-admin removepos para remover e /warps-admin listpos para listar. A warp precisa manter pelo menos uma posição."
        },
        {
          "title": "GUI /warps",
          "icon": "fas fa-window-restore",
          "text": "O comando /warps abre um menu com as warps visíveis e acessíveis, ordenadas por tipo e nome. São 45 warps por página; warps com slot fixo ficam no slot definido e as demais preenchem os espaços livres. Clique numa warp para teleportar. Os botões da última linha são página anterior (45), fechar (49) e próxima página (53)."
        },
        {
          "title": "Editor de warps (GUI)",
          "icon": "fas fa-pen-ruler",
          "text": "O comando /warps-admin editar abre o editor no layout real do /warps. Clique esquerdo define o ícone com o item na mão; clique direito alterna a visibilidade; Shift+esquerdo seleciona e move (clique num slot vazio para mover ou em outra warp para trocar); Shift+direito volta ao posicionamento automático."
        },
        {
          "title": "Criação e substituição",
          "icon": "fas fa-plus",
          "text": "Use /warps-admin set <nome> <tipo> [slot] [item] para criar ou atualizar a posição principal da warp. Se já existir uma warp com o mesmo nome, o mod pede confirmação: execute o comando novamente em até 30 segundos para substituir. O slot vai de 0 a 44 e o item deve ser um ID válido, como minecraft:diamond."
        },
        {
          "title": "Atalho /spawn",
          "icon": "fas fa-house-chimney",
          "text": "O comando /spawn teleporta para a warp chamada \"spawn\", respeitando o tipo de acesso dela."
        }
      ],
      "commands": [
        { "command": "/warp <nome>", "description": "Teleporta para uma warp.", "access": "Conforme o tipo" },
        { "command": "/warp help", "description": "Mostra a ajuda do módulo.", "access": "Jogador" },
        { "command": "/warps", "description": "Abre a GUI com as warps disponíveis.", "access": "Jogador" },
        { "command": "/spawn", "description": "Teleporta para a warp chamada \"spawn\".", "access": "Conforme o tipo" },
        { "command": "/warps-admin set <nome> <tipo> [slot] [item]", "description": "Cria ou atualiza a posição principal da warp.", "access": "Admin (OP 2)" },
        { "command": "/warps-admin slot <nome> <slot>", "description": "Define o slot da warp na GUI (0 a 44).", "access": "Admin (OP 2)" },
        { "command": "/warps-admin item <nome> <item>", "description": "Define o item/ícone da warp.", "access": "Admin (OP 2)" },
        { "command": "/warps-admin remove <nome>", "description": "Remove uma warp.", "access": "Admin (OP 2)" },
        { "command": "/warps-admin addpos <nome>", "description": "Adiciona a posição atual como posição extra.", "access": "Admin (OP 2)" },
        { "command": "/warps-admin removepos <nome> <indice>", "description": "Remove uma posição da warp (índice começa em 1).", "access": "Admin (OP 2)" },
        { "command": "/warps-admin listpos <nome>", "description": "Lista as posições da warp.", "access": "Admin (OP 2)" },
        { "command": "/warps-admin editar", "description": "Abre o editor de warps (slots, ícones e visibilidade).", "access": "Admin (OP 2)" },
        { "command": "/warps-admin <nome> <jogador>", "description": "Teleporta outro jogador para uma warp.", "access": "Admin (OP 2)" }
      ],
      "permissions": [
        { "node": "warp.vip", "description": "Permite acessar warps do tipo VIP. Nível de operador 1 também libera." },
        { "node": "teleport.instant", "description": "Remove o atraso do teleporte. Nível de operador 2 também remove o atraso." }
      ],
      "configFile": "config/InfinityNexusEssentials/warps.toml",
      "config": [
        { "key": "warpsEnabled", "default": "true", "description": "Ativa ou desativa o módulo de warps." },
        { "key": "warpCooldown", "default": "5", "description": "Tempo de espera em segundos entre teleportes para warps (0 a 3600)." }
      ],
      "configCode": `[Warps]
	#Ativar ou desativar o modulo de warps
	warpsEnabled = true
	#Tempo de espera em segundos entre teletransportes para warps
	# Default: 5
	# Range: 0 ~ 3600
	warpCooldown = 5`,
      "files": [
        { "path": "config/InfinityNexusEssentials/warps.toml", "description": "Configuração do módulo." },
        { "path": "config/InfinityNexusEssentials/warps/warps.json", "description": "Todas as warps: nome, posições, tipo, ícone, slot e visibilidade." }
      ]
    },
    {
      "key": "back",
      "name": "Back",
      "category": "Jogadores e Teletransporte",
      "icon": "fas fa-rotate-left",
      "desc": "Retorna ao último ponto de morte ou teleporte, com atraso configurável.",
      "summary": [
        "O módulo Back guarda a última localização de cada jogador e permite voltar a ela com /back.",
        "Ele registra a posição antes de qualquer teleporte do servidor e também a localização da morte, então funciona tanto como \"voltar de onde vim\" quanto \"voltar ao ponto de morte\".",
        "Não há GUI nem custo: é apenas o comando e uma configuração de atraso."
      ],
      "details": [
        {
          "title": "O que é guardado",
          "icon": "fas fa-clock-rotate-left",
          "text": "A posição é registrada antes de qualquer teleporte server-side: comandos do próprio mod, /tp, portais, ender pearl, chorus fruit, spreadplayers e teleportes de outros mods. A localização da morte também é registrada. Assim, /back leva você de volta ao ponto de onde saiu ou ao local onde morreu."
        },
        {
          "title": "Usando /back",
          "icon": "fas fa-rotate-left",
          "text": "Use /back para voltar à última localização guardada. Sem a permissão teleport.instant (ou nível de operador 2), o teleporte tem atraso de backTeleportDelay segundos. O comando cancela um teleporte pendente antes de agendar o seu. Como cada teleporte registra a origem, usar /back de novo tende a alternar entre os dois pontos."
        },
        {
          "title": "Ativação",
          "icon": "fas fa-toggle-on",
          "text": "Com backEnabled = false o módulo não registra posições nem teleporta. O atraso e a permissão de teleporte instantâneo continuam valendo quando ativado."
        }
      ],
      "commands": [
        { "command": "/back", "description": "Teleporta para a última localização guardada.", "access": "Jogador" },
        { "command": "/back help", "description": "Mostra a ajuda do módulo.", "access": "Jogador" }
      ],
      "permissions": [
        { "node": "teleport.instant", "description": "Remove o atraso do teleporte. Nível de operador 2 também remove o atraso." }
      ],
      "configFile": "config/InfinityNexusEssentials/back.toml",
      "config": [
        { "key": "backEnabled", "default": "true", "description": "Ativa ou desativa o módulo de back." },
        { "key": "backTeleportDelay", "default": "5", "description": "Atraso em segundos antes do teleporte para a posição anterior (0 a 3600)." }
      ],
      "configCode": `[Back]
	#Ativar ou desativar o modulo back
	backEnabled = true
	#Delay em segundos antes do teleporte para a posicao anterior
	# Default: 5
	# Range: 0 ~ 3600
	backTeleportDelay = 5`,
      "files": [
        { "path": "config/InfinityNexusEssentials/back.toml", "description": "Configuração do módulo." },
        { "path": "config/InfinityNexusEssentials/back/locations.json", "description": "Última localização guardada de cada jogador." }
      ]
    },
    {
      "key": "kits",
      "name": "Kits",
      "category": "Jogadores e Teletransporte",
      "icon": "fas fa-box-open",
      "desc": "Kits de itens com cooldown e permissão por ID, criados e organizados pela administração.",
      "summary": [
        "O módulo Kits permite criar conjuntos de itens que os jogadores resgatam com /kit <id>, cada um com sua própria permissão e cooldown.",
        "Cada kit é um arquivo JSON separado e guarda os itens por slot da GUI (0 a 53), preservando o layout definido pelo administrador.",
        "A administração cria, edita e organiza os kits por comandos (/kit-admin) e por GUIs de edição, e os jogadores usam /kits para abrir o menu."
      ],
      "details": [
        {
          "title": "Como funciona",
          "icon": "fas fa-box-open",
          "text": "Cada kit tem um ID (o nome do arquivo), um nome de exibição, um cooldown em segundos, um ícone e uma lista de itens. Para resgatar, o jogador usa /kit <id>: o mod verifica a permissão kit.<id>, depois o cooldown, entrega os itens e registra o novo horário de uso."
        },
        {
          "title": "Cooldown",
          "icon": "fas fa-hourglass-half",
          "text": "O cooldown é guardado por jogador e por kit. Ao criar ou alterar, aceita um número simples em segundos ou formatos como 30s, 5m, 2h, 1d e combinações (ex: 1h30m). O tempo restante aparece na mensagem de bloqueio e na GUI."
        },
        {
          "title": "GUI /kits",
          "icon": "fas fa-window-restore",
          "text": "O comando /kits abre um baú com os kits. São 45 kits por página e kits com slot fixo (0 a 44) ficam no slot definido; os demais preenchem os espaços livres, ordenados por ID. Cada ícone mostra cooldown, se você tem permissão e se está disponível. Clique esquerdo pega o kit; clique direito visualiza os itens. Os botões da última linha são página anterior (45), fechar (49) e próxima página (53)."
        },
        {
          "title": "Criação e edição",
          "icon": "fas fa-pen-ruler",
          "text": "Use /kit-admin create <id> <cooldown> para criar. Adicione o item da mão com /kit-admin additem <id> ou todo o inventário com /kit-admin addinv <id> (mantendo o layout). Para montar item a item numa GUI, use /kit-admin editar <id>: o layout é salvo ao fechar. O comando /kit-admin editargui organiza em quais slots os kits aparecem na GUI."
        },
        {
          "title": "Slots e ícone",
          "icon": "fas fa-table-cells",
          "text": "O slot na lista vai de 0 a 44; /kit-admin slot <id> <slot> recusa um slot já ocupado por outro kit. /kit-admin icon <id> <item> (ou o alias /kit-admin item) define o ícone com um ID de item, como minecraft:diamond. Sem slot fixo, o kit é posicionado automaticamente. Dá para definir o ícone segurando o item e usando Shift+clique no editor de layout (editargui)."
        },
        {
          "title": "Armazenamento dos itens",
          "icon": "fas fa-database",
          "text": "Cada kit suporta 54 slots (uma GUI de baú 9x6) e guarda os itens pelo slot exato, então o layout é preservado ao resgatar. Arquivos antigos no formato de lista sequencial continuam sendo lidos e convertidos em slots 0, 1, 2..."
        }
      ],
      "commands": [
        { "command": "/kits", "description": "Abre a GUI com os kits disponíveis.", "access": "Jogador" },
        { "command": "/kit <id>", "description": "Resgata um kit (respeita permissão e cooldown).", "access": "Permissão kit.<id>" },
        { "command": "/kit help", "description": "Mostra a ajuda do módulo.", "access": "Jogador" },
        { "command": "/kit ver <id>", "description": "Visualiza os itens de um kit numa GUI.", "access": "Jogador" },
        { "command": "/kit-admin create <id> <cooldown>", "description": "Cria um kit com o cooldown informado.", "access": "Admin (OP 2)" },
        { "command": "/kit-admin remove <id>", "description": "Remove um kit e seu arquivo.", "access": "Admin (OP 2)" },
        { "command": "/kit-admin additem <id>", "description": "Adiciona o item da mão ao kit.", "access": "Admin (OP 2)" },
        { "command": "/kit-admin addinv <id>", "description": "Copia todo o inventário para o kit mantendo o layout.", "access": "Admin (OP 2)" },
        { "command": "/kit-admin editar <id>", "description": "Edita os itens do kit numa GUI (salva ao fechar).", "access": "Admin (OP 2)" },
        { "command": "/kit-admin editargui", "description": "Organiza os slots em que os kits aparecem na GUI.", "access": "Admin (OP 2)" },
        { "command": "/kit-admin cooldown <id> <tempo>", "description": "Define o cooldown do kit (ex: 30m, 2h).", "access": "Admin (OP 2)" },
        { "command": "/kit-admin slot <id> <slot>", "description": "Define o slot fixo do kit na GUI (0 a 44).", "access": "Admin (OP 2)" },
        { "command": "/kit-admin icon <id> <item>", "description": "Define o item/ícone do kit.", "access": "Admin (OP 2)" }
      ],
      "permissions": [
        { "node": "kit.<id>", "description": "Permite resgatar o kit com o ID indicado (ex: kit.vip para o kit vip)." }
      ],
      "configFile": "config/InfinityNexusEssentials/kits.toml",
      "config": [
        { "key": "kitsEnabled", "default": "true", "description": "Ativa ou desativa o módulo de kits." }
      ],
      "configCode": `[Kits]
	#Ativar ou desativar o modulo de kits
	kitsEnabled = true`,
      "files": [
        { "path": "config/InfinityNexusEssentials/kits.toml", "description": "Configuração do módulo." },
        { "path": "config/InfinityNexusEssentials/kits/kits/<kit>.json", "description": "Um arquivo por kit: nome, cooldown, ícone, slot e itens por slot." },
        { "path": "config/InfinityNexusEssentials/kits/cooldowns.json", "description": "Horário do último uso de cada kit por jogador." }
      ]
    },
    {
      "key": "fly",
      "name": "Fly",
      "category": "Jogadores e Teletransporte",
      "icon": "fas fa-feather",
      "desc": "Liga e desliga o voo do jogador, com compartilhamento temporário entre jogadores.",
      "summary": [
        "O módulo Fly permite ativar e desativar o voo do jogador com /fly, mediante a permissão fly.use ou nível de operador 2.",
        "Administradores podem alternar o voo de outros jogadores com /fly <jogador>.",
        "Há também o compartilhamento de voo: um jogador com permissão pode conceder 20 minutos de voo a outro, uma vez por dia."
      ],
      "details": [
        {
          "title": "Como funciona",
          "icon": "fas fa-feather",
          "text": "Use /fly para alternar o voo. O mod liga ou desliga as habilidades mayfly/flying do jogador. O estado fica em memória e não é persistido: é perdido ao reiniciar o servidor ou ao sair e voltar, sendo preciso ativar de novo."
        },
        {
          "title": "Permissão",
          "icon": "fas fa-key",
          "text": "Para voar é preciso ter a permissão fly.use (gerenciada por /permission) ou ser nível de operador 2. O compartilhamento de voo também exige fly.use ou operador 2."
        },
        {
          "title": "Compartilhar voo",
          "icon": "fas fa-share-nodes",
          "text": "Use /fly compartilhar <jogador> para dar 20 minutos de voo a outro jogador. Cada jogador só pode compartilhar uma vez por dia, não pode compartilhar consigo mesmo e o alvo não pode já ter voo permanente nem estar voando. O voo temporário é revogado automaticamente após 20 minutos, com aviso ao jogador."
        },
        {
          "title": "Voo para outro jogador",
          "icon": "fas fa-user-shield",
          "text": "Com nível de operador 2, use /fly <jogador> para ligar/desligar o voo de outro jogador online. O alvo recebe uma mensagem avisando que o voo foi ativado ou desativado por um administrador."
        },
        {
          "title": "Ativação e mensagens",
          "icon": "fas fa-toggle-on",
          "text": "Com enabled = false o módulo fica desativado e /fly não funciona. A opção toggleMessage controla se a mensagem \"Voo ativado/desativado\" é exibida ao alternar o próprio voo."
        }
      ],
      "commands": [
        { "command": "/fly", "description": "Alterna o voo para si mesmo.", "access": "Permissão fly.use" },
        { "command": "/fly <jogador>", "description": "Alterna o voo de outro jogador.", "access": "Admin (OP 2)" },
        { "command": "/fly compartilhar <jogador>", "description": "Compartilha 20 minutos de voo (1x por dia).", "access": "Permissão fly.use" },
        { "command": "/fly help", "description": "Mostra a ajuda do módulo.", "access": "Jogador" }
      ],
      "permissions": [
        { "node": "fly.use", "description": "Permite ativar o voo com /fly e compartilhar voo. Nível de operador 2 também libera." }
      ],
      "configFile": "config/InfinityNexusEssentials/fly.toml",
      "config": [
        { "key": "enabled", "default": "true", "description": "Ativa ou desativa o módulo de voo." },
        { "key": "toggleMessage", "default": "true", "description": "Mostra mensagem ao ativar/desativar o próprio voo." }
      ],
      "configCode": `#Configuracoes do modulo de voo (Fly)
[fly]
	#Habilitar o modulo de voo
	enabled = true
	#Mostrar mensagem quando o voo e ativado/desativado
	toggleMessage = true`,
      "files": [
        { "path": "config/InfinityNexusEssentials/fly.toml", "description": "Configuração do módulo. O estado de voo não é salvo em disco." }
      ]
    },
    {
      "key": "path",
      "name": "Path",
      "category": "Jogadores e Teletransporte",
      "icon": "fas fa-route",
      "desc": "Caminhos de pontos guiados por um Allay que conduz o jogador até o destino.",
      "summary": [
        "O módulo Path cria caminhos compostos por pontos (waypoints) e usa um Allay guia para conduzir o jogador de ponto em ponto até o destino.",
        "Cada caminho é salvo em um JSON e pode ser iniciado por comando ou pela GUI admin de caminhos.",
        "O guia é 100% server-side: um Allay imortal, invisível ao combate, que voa até cada ponto e espera o jogador se aproximar para avançar."
      ],
      "details": [
        {
          "title": "Como funciona",
          "icon": "fas fa-route",
          "text": "O administrador cria um caminho vazio com /caminho criar, define os pontos com /caminho setarpos (usando a posição atual do jogador) e inicia com /caminho iniciar. Um caminho precisa de pelo menos 2 posições para ser iniciado. Os índices começam em 1."
        },
        {
          "title": "Allay guia",
          "icon": "fas fa-dove",
          "text": "Ao iniciar, um Allay é criado sem IA, sem gravidade, invulnerável, persistente, silencioso e brilhante, com o nome \"<jogador> - Guia\". Ele voa até o próximo ponto na velocidade allayFlightSpeed e fica pairando até o jogador chegar a proximityDistance blocos do ponto."
        },
        {
          "title": "Tempo e cancelamento",
          "icon": "fas fa-hourglass-half",
          "text": "Cada ponto tem timeLimitSeconds para ser alcançado; ao chegar no ponto o tempo é reiniciado para o próximo. Se o tempo acabar, o caminho é cancelado com aviso. O caminho também é cancelado se o jogador desconectar, mudar de dimensão ou se o Allay for removido. Só existe um guia ativo por jogador: iniciar outro cancela o anterior."
        },
        {
          "title": "GUI /caminho listar",
          "icon": "fas fa-window-restore",
          "text": "O comando /caminho listar abre um baú com todos os caminhos (até 54). Cada ícone mostra o número de posições definidas. Clique esquerdo inicia o caminho para você; Shift+clique remove o caminho."
        },
        {
          "title": "Armazenamento",
          "icon": "fas fa-floppy-disk",
          "text": "Cada caminho gera um arquivo JSON em paths/<nome>.json contendo o nome e a lista de posições (x, y, z). Ao iniciar o servidor, Allays guia órfãos de um desligamento inesperado são removidos; ao parar, todos os guias ativos são cancelados."
        }
      ],
      "commands": [
        { "command": "/caminho criar <nome>", "description": "Cria um caminho vazio.", "access": "Admin (OP 2)" },
        { "command": "/caminho setarpos <nome> <indice>", "description": "Define o ponto com a posição atual (índice começa em 1).", "access": "Admin (OP 2)" },
        { "command": "/caminho iniciar <nome> <jogador>", "description": "Inicia o caminho para o jogador informado.", "access": "Admin (OP 2)" },
        { "command": "/caminho remover <nome>", "description": "Remove um caminho e seu arquivo.", "access": "Admin (OP 2)" },
        { "command": "/caminho listar", "description": "Abre a GUI admin com todos os caminhos.", "access": "Admin (OP 2)" },
        { "command": "/caminho help", "description": "Mostra a ajuda do módulo.", "access": "Admin (OP 2)" }
      ],
      "configFile": "config/InfinityNexusEssentials/path.toml",
      "config": [
        { "key": "enabled", "default": "true", "description": "Ativa ou desativa o módulo de caminhos." },
        { "key": "allayFlightSpeed", "default": "0.5", "description": "Velocidade de voo do Allay guia em blocos por tick (0.1 a 1.0)." },
        { "key": "proximityDistance", "default": "3.0", "description": "Distância em blocos do jogador até o ponto para liberar o próximo (0.1 a 10.0)." },
        { "key": "timeLimitSeconds", "default": "60", "description": "Tempo limite em segundos para alcançar cada ponto (10 a 300)." }
      ],
      "configCode": `["Configurações do Módulo Path"]
	#Habilitar o modulo de caminhos
	enabled = true

	["Configurações do Módulo Path"."Configurações do Guia (Allay)"]
		#Velocidade de voo do Allay guia (blocos por tick)
		# Default: 0.5
		# Range: 0.1 ~ 1.0
		allayFlightSpeed = 0.5
		#Distância do jogador até um ponto para liberar o próximo (blocos)
		# Default: 3.0
		# Range: 0.1 ~ 10.0
		proximityDistance = 3.0
		#Tempo limite para o jogador alcançar cada ponto (segundos)
		# Default: 60
		# Range: 10 ~ 300
		timeLimitSeconds = 60`,
      "files": [
        { "path": "config/InfinityNexusEssentials/path.toml", "description": "Configuração do módulo e do Allay guia." },
        { "path": "config/InfinityNexusEssentials/paths/<nome>.json", "description": "Um arquivo por caminho com nome e lista de posições (x, y, z)." }
      ]
    },
    {
      "key": "chat",
      "name": "Chat",
      "category": "Comunicação",
      "icon": "fas fa-comments",
      "desc": "Canais global, local, privado, staff, clã e aliança, com ponte opcional para Discord.",
      "summary": [
        "O módulo Chat cria canais de conversa por comandos: global (/g), local (/l), privado (/t e /tell), staff (/s), clã (/c) e aliança (/a).",
        "A mensagem digitada normalmente no chat vira chat local; o módulo ainda bloqueia o envio quando o jogador não está logado (módulo Login) e intercepta o chat do leilão.",
        "Os canais podem ter prefixo, sufixo, custo em coins e alcance configuráveis, e há uma ponte opcional via socket com um bot do Discord."
      ],
      "details": [
        {
          "title": "Canais",
          "icon": "fas fa-comments",
          "text": "Global envia para todos os jogadores (prefixo [G]). Local envia apenas para jogadores na mesma dimensão e dentro de localChatRange blocos no plano horizontal (sem limite no eixo Y, prefixo [L]). Privado entrega ao remetente e ao alvo (prefixo [Tell]). Staff vai apenas para jogadores com nível de operador 2 (prefixo [S]). Clã e aliança exigem pertencer a um clã (prefixos configuráveis)."
        },
        {
          "title": "Chat padrão e login",
          "icon": "fas fa-keyboard",
          "text": "Digitar no chat normal não envia para o global: o módulo cancela a mensagem e a redireciona para o chat local. Se o jogador não estiver logado (módulo Login), a mensagem é bloqueada com aviso e não é enviada."
        },
        {
          "title": "Custos",
          "icon": "fas fa-coins",
          "text": "Os canais global, de clã e de aliança podem cobrar coins por mensagem (globalChatCost, clanChatCost, allyChatCost). O valor 0 é grátis; qualquer custo exige o módulo de economia ativo. Se o jogador não puder pagar, a mensagem não é enviada."
        },
        {
          "title": "Ponte com Discord",
          "icon": "fab fa-discord",
          "text": "Com discordBridgeEnabled = true, o mod conecta a um bridge via socket (discordBridgeHost e discordBridgePort) e envia as mensagens dos canais para lá. Mensagens recebidas do tipo DISCORD são exibidas no servidor com o prefixo [Discord]. A conexão reconecta automaticamente."
        },
        {
          "title": "Anúncios de advancements",
          "icon": "fas fa-trophy",
          "text": "Com advancementAnnouncementsEnabled = true, as mensagens de advancement recebem o prefixo global configurado."
        },
        {
          "title": "Formato e staff",
          "icon": "fas fa-palette",
          "text": "As mensagens seguem o formato \"prefixo nome: mensagem\" (mais sufixo, quando configurado). O comando /s exige nível de operador 2 e entrega somente aos demais operadores nível 2."
        }
      ],
      "commands": [
        { "command": "/g <mensagem>", "description": "Envia mensagem no chat global.", "access": "Jogador" },
        { "command": "/l <mensagem>", "description": "Envia mensagem no chat local (por raio).", "access": "Jogador" },
        { "command": "/t <jogador> <mensagem>", "description": "Envia mensagem privada para um jogador.", "access": "Jogador" },
        { "command": "/tell <jogador> <mensagem>", "description": "Alias de /t para mensagem privada.", "access": "Jogador" },
        { "command": "/s <mensagem>", "description": "Envia mensagem no chat staff (apenas operadores).", "access": "Admin (OP 2)" },
        { "command": "/c <mensagem>", "description": "Envia mensagem no chat do clã.", "access": "Membro de clã" },
        { "command": "/a <mensagem>", "description": "Envia mensagem no chat da aliança do clã.", "access": "Membro de clã" },
        { "command": "/chat help", "description": "Mostra a ajuda do módulo.", "access": "Jogador" }
      ],
      "configFile": "config/InfinityNexusEssentials/chat.toml",
      "config": [
        { "key": "chatEnabled", "default": "true", "description": "Ativa ou desativa o módulo de chat." },
        { "key": "advancementAnnouncementsEnabled", "default": "true", "description": "Adiciona o prefixo global nas mensagens de advancements." },
        { "key": "globalChatPrefix", "default": "\"[G]\"", "description": "Prefixo do chat global." },
        { "key": "globalChatSuffix", "default": "\"\"", "description": "Sufixo do chat global." },
        { "key": "globalChatCost", "default": "0", "description": "Custo em coins por mensagem no global (0 = grátis, exige economia)." },
        { "key": "localChatPrefix", "default": "\"[L]\"", "description": "Prefixo do chat local." },
        { "key": "localChatSuffix", "default": "\"\"", "description": "Sufixo do chat local." },
        { "key": "localChatRange", "default": "100", "description": "Raio em blocos do chat local (1 a 10000, sem limite no eixo Y)." },
        { "key": "tellChatPrefix", "default": "\"[Tell]\"", "description": "Prefixo das mensagens privadas." },
        { "key": "tellChatSuffix", "default": "\"\"", "description": "Sufixo das mensagens privadas." },
        { "key": "staffChatPrefix", "default": "\"[S]\"", "description": "Prefixo do chat staff." },
        { "key": "staffChatSuffix", "default": "\"\"", "description": "Sufixo do chat staff." },
        { "key": "clanChatPrefix", "default": "\"§7[§3Clan§7]\"", "description": "Prefixo do chat de clã." },
        { "key": "clanChatSuffix", "default": "\"\"", "description": "Sufixo do chat de clã." },
        { "key": "clanChatCost", "default": "0", "description": "Custo em coins por mensagem no chat de clã (0 = grátis)." },
        { "key": "allyChatPrefix", "default": "\"§7[§9Alianca§7]\"", "description": "Prefixo do chat de aliança." },
        { "key": "allyChatSuffix", "default": "\"\"", "description": "Sufixo do chat de aliança." },
        { "key": "allyChatCost", "default": "0", "description": "Custo em coins por mensagem no chat de aliança (0 = grátis)." },
        { "key": "discordChatPrefix", "default": "\"§7[§dDiscord§7]\"", "description": "Prefixo das mensagens vindas do Discord." },
        { "key": "discordChatSuffix", "default": "\"\"", "description": "Sufixo das mensagens vindas do Discord." },
        { "key": "discordBridgeEnabled", "default": "true", "description": "Ativa a integração com o bridge de chat do Discord." },
        { "key": "discordBridgeHost", "default": "\"148.230.76.211\"", "description": "Endereço do servidor do bridge de chat." },
        { "key": "discordBridgePort", "default": "25510", "description": "Porta do servidor do bridge de chat (1 a 65535)." }
      ],
      "configCode": `["Configuracoes do Chat"]
	#Habilitar o modulo de chat
	chatEnabled = true

	["Configuracoes do Chat"."Chat Global"]
		#Prefixo para o chat global
		globalChatPrefix = "[G]"
		#Sufixo para o chat global
		globalChatSuffix = ""
		#Custo em coins para enviar mensagem no chat global (0 = gratis, requer economy habilitado)
		# Default: 0
		# Range: > 0
		globalChatCost = 0

	["Configuracoes do Chat"."Chat Local"]
		#Prefixo para o chat local
		localChatPrefix = "[L]"
		#Sufixo para o chat local
		localChatSuffix = ""
		#Raio em blocos para o chat local (sem limite no eixo Y)
		# Default: 100
		# Range: 1 ~ 10000
		localChatRange = 100

	["Configuracoes do Chat"."Chat Tell (Privado)"]
		#Prefixo para mensagens privadas
		tellChatPrefix = "[Tell]"
		#Sufixo para mensagens privadas
		tellChatSuffix = ""

	["Configuracoes do Chat"."Chat Staff"]
		#Prefixo para o chat staff
		staffChatPrefix = "[S]"
		#Sufixo para o chat staff
		staffChatSuffix = ""

	["Configuracoes do Chat"."Chat de Clan"]
		#Prefixo para o chat de clan
		clanChatPrefix = "§7[§3Clan§7]"
		#Sufixo para o chat de clan
		clanChatSuffix = ""
		#Custo em coins para enviar mensagem no chat de clan (0 = gratis, requer economy habilitado)
		# Default: 0
		# Range: > 0
		clanChatCost = 0

	["Configuracoes do Chat"."Chat de Alianca"]
		#Prefixo para o chat de alianca
		allyChatPrefix = "§7[§9Alianca§7]"
		#Sufixo para o chat de alianca
		allyChatSuffix = ""
		#Custo em coins para enviar mensagem no chat de alianca (0 = gratis, requer economy habilitado)
		# Default: 0
		# Range: > 0
		allyChatCost = 0

	["Configuracoes do Chat"."Chat do Discord"]
		#Prefixo para o chat do Discord
		discordChatPrefix = "§7[§dDiscord§7]"
		#Sufixo para o chat do Discord
		discordChatSuffix = ""

	["Configuracoes do Chat"."Bridge de Chat com Discord"]
		#Habilitar a integracao com o bridge de chat do Discord
		discordBridgeEnabled = true
		#Endereco do servidor do bridge de chat
		discordBridgeHost = "148.230.76.211"
		#Porta do servidor do bridge de chat
		# Default: 25512
		# Range: 1 ~ 65535
		discordBridgePort = 25510

	["Configuracoes do Chat"."Anuncios de Advancements"]
		#Adicionar o prefixo global nas mensagens de advancements
		advancementAnnouncementsEnabled = true`,
      "files": [
        { "path": "config/InfinityNexusEssentials/chat.toml", "description": "Configuração dos canais, custos e da ponte com o Discord." }
      ]
    },
    {
      "key": "tab",
      "name": "Tab",
      "category": "Comunicação",
      "icon": "fas fa-table-columns",
      "desc": "Cabeçalho e rodapé da lista de jogadores, ordenação por cargo e placar lateral com placeholders.",
      "summary": [
        "O módulo Tab personaliza o cabeçalho e o rodapé da lista de jogadores (TAB) e a scoreboard lateral, com textos multilinha, placeholders e ordenação por cargo.",
        "Os textos aceitam placeholders por jogador, como %player_name%, %rank%, %cargo%, %cash%, %coins%, %ping%, %time% e %online_players%.",
        "O placar lateral pode ser desligado individualmente por cada jogador com /sb, sem afetar os demais."
      ],
      "details": [
        {
          "title": "Como funciona",
          "icon": "fas fa-table-columns",
          "text": "O TabManager junta as listas header e footer (uma linha por item), troca os placeholders e envia o pacote do TAB para o jogador; o nome exibido na lista também é atualizado. No login, a atualização do TAB é agendada para 20 ticks depois, dando tempo de o jogador terminar de entrar."
        },
        {
          "title": "Ordenação por cargo",
          "icon": "fas fa-arrow-down-wide-short",
          "text": "Com tabEnabled e sortByCargo ativos, os jogadores são ordenados no TAB pelo cargo de maior peso do módulo Rank (quanto maior o peso, mais acima). A ordenação só acontece se o módulo Rank estiver habilitado; caso contrário, a lista mantém a ordem normal."
        },
        {
          "title": "Placeholders disponíveis",
          "icon": "fas fa-code",
          "text": "Header, footer e linhas da scoreboard aceitam %time% (HH:mm com timeOffsetHours), %online_players%, %ping%, %player_name%, %rank%, %cargo%, %progression%, %prefix%, %suffix%, %area%/%regiao%, %cash%, %coins%, %player_health%, %player_food%, %player_deaths%, %player_playtime%, %player_kills%, %tickets_mine%, %tickets_open%, %tickets_in_progress%, %tickets_pending%, %crate_keys% e %keys_<caixa>%."
        },
        {
          "title": "Scoreboard lateral",
          "icon": "fas fa-list-ol",
          "text": "As linhas da scoreboard são montadas a partir de lines e atualizadas a cada updateInterval ticks. O título vem de title. Quando enabled = false, o placar não é exibido, mas o TAB continua funcionando."
        },
        {
          "title": "Controle por jogador",
          "icon": "fas fa-toggle-on",
          "text": "/sb alterna o placar apenas para quem executa o comando, mostrando a mensagem \"Scoreboard habilitada/desabilitada para voce\". Não há permissão extra: qualquer jogador pode esconder o próprio placar."
        },
        {
          "title": "Recarregar",
          "icon": "fas fa-rotate",
          "text": "Ao alterar o tab.toml, um reload do servidor relê as listas de header/footer e reenvia o TAB. A scoreboard também é reconfigurada a partir do arquivo no próximo ciclo de atualização."
        }
      ],
      "commands": [
        { "command": "/sb", "description": "Liga ou desliga a scoreboard lateral para quem executa.", "access": "Jogador" }
      ],
      "configFile": "config/InfinityNexusEssentials/tab.toml",
      "config": [
        { "key": "general.tabEnabled", "default": "true", "description": "Ativa ou desativa o cabeçalho, o rodapé e a atualização do nome na lista do TAB." },
        { "key": "general.timeOffsetHours", "default": "0", "description": "Horas somadas ao relógio do servidor no placeholder %time%." },
        { "key": "general.sortByCargo", "default": "true", "description": "Ordena os jogadores no TAB pelo cargo de maior peso do módulo Rank." },
        { "key": "tab.header", "default": "6 linhas", "description": "Linhas do cabeçalho do TAB (uma entrada por linha)." },
        { "key": "tab.footer", "default": "13 linhas", "description": "Linhas do rodapé do TAB (uma entrada por linha)." },
        { "key": "tab.showPlayerCount", "default": "true", "description": "Exibe a contagem de jogadores no TAB." },
        { "key": "scoreboard.enabled", "default": "true", "description": "Liga ou desliga a scoreboard lateral." },
        { "key": "scoreboard.title", "default": "\"§fꐒ\"", "description": "Título exibido no topo da scoreboard." },
        { "key": "scoreboard.updateInterval", "default": "600", "description": "Intervalo de atualização da scoreboard em ticks." },
        { "key": "scoreboard.lines", "default": "15 linhas", "description": "Linhas da scoreboard (uma entrada por linha), com suporte a placeholders." }
      ],
      "configCode": `#Time
[general]
	#Habilita ou desabilita o TAB
	tabEnabled = true
	#Offset de horas para a hora do servidor
	# Default: 0
	# Range: > -2147483648
	timeOffsetHours = 0
	#Ordena os jogadores no TAB pelo cargo de maior peso do modulo ranks
	sortByCargo = true

#Configuracoes do TAB
[tab]
	#Texto do cabecalho do TAB (multiplas linhas)
	header = ["", "", "§f𖤖", "", "", ""]
	#Texto do rodape do TAB (multiplas linhas)
	footer = ["§ePlayers Online: §f[ %online_players% ] §b| §ePing: §f[ %ping% ]  §b|  §eHora: §f%time%"]
	#Mostra a contagem de jogadores no TAB
	showPlayerCount = true

#Configuracoes da Scoreboard
[scoreboard]
	#Habilita ou desabilita a scoreboard
	enabled = true
	#Titulo da scoreboard
	title = "§fꐒ"
	#Intervalo de atualizacao da scoreboard em ticks
	# Default: 20
	# Range: > 1
	updateInterval = 600
	#Linhas da scoreboard (multiplas linhas)
	lines = [" ", "§fꐦ §f%rank% %player_name% §f💀 §c%player_deaths%", "§fꐨ §f%cargo%%progression%", "§6✪ %cash%§6 Cash", "§ec %coins%§a Coins"]`,
      "files": [
        { "path": "config/InfinityNexusEssentials/tab.toml", "description": "Cabeçalho, rodapé, ordenação e scoreboard do módulo Tab." }
      ]
    },
    {
      "key": "messages",
      "name": "Messages",
      "category": "Comunicação",
      "icon": "fas fa-bullhorn",
      "desc": "Mensagens automáticas periódicas no chat e registro de chat/comandos em arquivo.",
      "summary": [
        "O módulo Messages envia mensagens automáticas no chat em intervalos configurados (30 s a 1 h), em ordem sequencial ou aleatória.",
        "Ele também grava em arquivo o chat dos jogadores e os comandos executados, com opção de ocultar argumentos de comandos sensíveis.",
        "Administradores de nível operador 2 usam /messages para ver informações, recarregar a configuração e ler o log."
      ],
      "details": [
        {
          "title": "Mensagens automáticas",
          "icon": "fas fa-bullhorn",
          "text": "A cada intervalSeconds (padrão 900 s, entre 30 e 3600), o MessagesManager envia uma das mensagens. Com randomOrder = false, elas avançam em sequência e voltam ao início; com true, são sorteadas. Os códigos & das mensagens são convertidos para § antes do envio, e a mensagem recebe o prefixo do mod."
        },
        {
          "title": "Log de chat e comandos",
          "icon": "fas fa-file-lines",
          "text": "Com logChat e/ou logCommands ativos, cada mensagem de chat ou comando executado é gravado em uma linha, com data/hora, tipo (CHAT ou COMMAND), nome, UUID, dimensão e posição do jogador. O conteúdo é limitado a 4096 caracteres por linha e quebras de linha viram espaços."
        },
        {
          "title": "Redação de comandos sensíveis",
          "icon": "fas fa-user-secret",
          "text": "Com redactSensitiveCommands = true, os argumentos dos comandos listados em sensitiveCommands são trocados por *** (padrão: login, register e changepassword). O mod também detecta o padrão /execute ... run <comando sensível> e redige a partir dele."
        },
        {
          "title": "Local do log",
          "icon": "fas fa-folder",
          "text": "O arquivo fica em config/InfinityNexusEssentials/messages/<logFileName> (padrão chat.log). Apenas o nome do arquivo é usado: diretórios informados em logFileName são descartados."
        },
        {
          "title": "Consulta e recarga",
          "icon": "fas fa-terminal",
          "text": "/messages info mostra o estado atual (ativo, intervalo, ordem, número de mensagens, flags de log e caminho do arquivo). /messages reload reinicia o contador; /messages log [linhas] exibe as últimas linhas do arquivo (padrão 50, máximo 200)."
        },
        {
          "title": "Acesso",
          "icon": "fas fa-lock",
          "text": "Todos os subcomandos de /messages exigem nível de permissão de Gamemasters (operador 2)."
        }
      ],
      "commands": [
        { "command": "/messages info", "description": "Mostra a configuração atual e o caminho do arquivo de log.", "access": "Operador 2" },
        { "command": "/messages reload", "description": "Recarrega o messages.toml e reinicia o contador de mensagens.", "access": "Operador 2" },
        { "command": "/messages log [linhas]", "description": "Exibe as últimas linhas do log de chat/comandos (1 a 200, padrão 50).", "access": "Operador 2" },
        { "command": "/messages help", "description": "Mostra a página de ajuda do módulo.", "access": "Operador 2" }
      ],
      "configFile": "config/InfinityNexusEssentials/messages.toml",
      "config": [
        { "key": "messages.enabled", "default": "true", "description": "Ativa ou desativa o envio de mensagens automáticas." },
        { "key": "messages.intervalSeconds", "default": "900", "description": "Intervalo entre mensagens, em segundos (30 a 3600)." },
        { "key": "messages.randomOrder", "default": "false", "description": "Envia em ordem aleatória (true) ou sequencial (false)." },
        { "key": "messages.logChat", "default": "true", "description": "Grava o chat dos jogadores no arquivo de log." },
        { "key": "messages.logCommands", "default": "true", "description": "Grava os comandos executados no arquivo de log." },
        { "key": "messages.logFileName", "default": "\"chat.log\"", "description": "Nome do arquivo de log dentro de messages/; diretórios são ignorados." },
        { "key": "messages.redactSensitiveCommands", "default": "true", "description": "Oculta os argumentos de comandos sensíveis no log." },
        { "key": "messages.sensitiveCommands", "default": "[\"login\", \"register\", \"changepassword\"]", "description": "Comandos cujos argumentos serão ocultados." },
        { "key": "messages.messages", "default": "18 mensagens", "description": "Lista de mensagens automáticas (aceitam códigos & de cor)." }
      ],
      "configCode": `#Configuracoes do modulo de mensagens automaticas
[messages]
	#Habilitar o modulo de mensagens automaticas
	enabled = true
	#Intervalo entre mensagens em segundos
	# Default: 300
	# Range: 30 ~ 3600
	intervalSeconds = 900
	#Enviar mensagens em ordem aleatoria (true) ou sequencial (false)
	randomOrder = false
	#Registrar mensagens de chat dos jogadores em arquivo
	logChat = true
	#Registrar comandos executados por jogadores em arquivo
	logCommands = true
	#Nome do arquivo de log dentro de config/InfinityNexusEssentials/messages (diretorios sao ignorados)
	logFileName = "chat.log"
	#Ocultar argumentos de comandos sensiveis no log (senhas etc.)
	redactSensitiveCommands = true
	#Comandos cujos argumentos serao ocultados no log
	sensitiveCommands = ["login", "register", "changepassword"]
	#Lista de mensagens automaticas
	messages = ["&bBem-vindo à &dInfinity Nexus Odyssey &bDivirta-se.", "&bAbra um ticket rapidamente com o comando /ticket"]`,
      "files": [
        { "path": "config/InfinityNexusEssentials/messages.toml", "description": "Mensagens automáticas e opções de log." },
        { "path": "config/InfinityNexusEssentials/messages/chat.log", "description": "Log de chat e comandos (nome configurável em logFileName)." }
      ]
    },
    {
      "key": "tickets",
      "name": "Tickets",
      "category": "Comunicação",
      "icon": "fas fa-ticket",
      "desc": "Sistema de suporte por tickets, com prioridade, respostas, atribuição à staff e status.",
      "summary": [
        "O módulo Tickets cria um sistema de suporte: cada jogador abre tickets com prioridade, recebe respostas e acompanha o status até a resolução.",
        "Cada ticket guarda mensagem, status, prioridade, responsável e histórico de respostas, salvo em um arquivo JSON individual.",
        "A staff (operador 2) recebe notificações com botões clicáveis e alertas sonoros e pode resolver, atribuir, repriorizar e recarregar tickets."
      ],
      "details": [
        {
          "title": "Como funciona",
          "icon": "fas fa-ticket",
          "text": "/ticket criar [prioridade] <mensagem> abre um ticket com ID no formato <nome>_<número> (ex: steve_1). A prioridade pode ser baixa, normal, alta ou urgente (padrão normal) e o status inicial é ABERTO. A mensagem é limitada a 1000 caracteres."
        },
        {
          "title": "Status e prioridade",
          "icon": "fas fa-list-check",
          "text": "Os status são ABERTO, EM ANDAMENTO, RESOLVIDO e FECHADO. As prioridades têm cores: Baixa (cinza), Normal (verde), Alta (amarelo) e Urgente (vermelho). Só é possível responder a tickets abertos ou em andamento; em resolvido/fechado é preciso reabrir antes."
        },
        {
          "title": "Ações da staff",
          "icon": "fas fa-user-shield",
          "text": "Jogadores de nível operador 2 podem listar todos os tickets, resolver, atribuir a si mesmos ou a outro staff online, alterar a prioridade e recarregar todos os tickets do disco. Cada ação gera avisos com botões (Ver, Responder, Resolver, Reabrir) e sons configuráveis."
        },
        {
          "title": "Cooldown e limite",
          "icon": "fas fa-hourglass-half",
          "text": "createCooldownSeconds controla o intervalo entre criações (padrão 30 s) e maxOpenTicketsPerPlayer limita quantos tickets ativos (abertos/em andamento) cada jogador pode ter (padrão 5; 0 = ilimitado)."
        },
        {
          "title": "Visualização e listagem",
          "icon": "fas fa-magnifying-glass",
          "text": "/ticket ver <id> mostra data, status, prioridade, responsável, mensagem e as 10 últimas respostas. /ticket listar aceita os filtros abertos, andamento, resolvidos, fechados e todos, exibindo até 15 por vez. Staff vê todos os tickets; jogadores veem apenas os seus."
        },
        {
          "title": "Armazenamento",
          "icon": "fas fa-database",
          "text": "Cada ticket é salvo em config/InfinityNexusEssentials/tickets/<nome>_<id>.json com UUID, mensagem, timestamp, status, atribuição, prioridade e lista de respostas. /ticket reload recarrega todos do disco."
        }
      ],
      "commands": [
        { "command": "/ticket criar [baixa|normal|alta|urgente] <mensagem>", "description": "Abre um ticket; sem prioridade definida, usa normal.", "access": "Jogador" },
        { "command": "/ticket listar [abertos|andamento|resolvidos|fechados|todos]", "description": "Lista tickets; staff vê todos, jogador vê os seus.", "access": "Jogador" },
        { "command": "/ticket ver <id>", "description": "Mostra os detalhes e as últimas respostas do ticket.", "access": "Autor ou staff" },
        { "command": "/ticket responder <id> <mensagem>", "description": "Adiciona uma resposta (bloqueado em tickets resolvidos/fechados).", "access": "Autor ou staff" },
        { "command": "/ticket fechar <id>", "description": "Fecha o ticket.", "access": "Autor ou staff" },
        { "command": "/ticket reabrir <id>", "description": "Reabre um ticket resolvido ou fechado.", "access": "Autor ou staff" },
        { "command": "/ticket deletar <id>", "description": "Remove o ticket.", "access": "Autor ou staff" },
        { "command": "/ticket resolver <id>", "description": "Marca o ticket como resolvido.", "access": "Staff (OP 2)" },
        { "command": "/ticket atribuir <id> [jogador]", "description": "Assume o ticket ou atribui a outro staff online.", "access": "Staff (OP 2)" },
        { "command": "/ticket prioridade <id> <prioridade>", "description": "Altera a prioridade do ticket.", "access": "Staff (OP 2)" },
        { "command": "/ticket reload", "description": "Recarrega todos os tickets a partir do disco.", "access": "Staff (OP 2)" },
        { "command": "/ticket ajuda", "description": "Mostra a ajuda; a staff vê os comandos administrativos extras.", "access": "Jogador" }
      ],
      "configFile": "config/InfinityNexusEssentials/tickets.toml",
      "config": [
        { "key": "Tickets.ticketsEnabled", "default": "true", "description": "Ativa ou desativa o módulo de tickets." },
        { "key": "Tickets.maxOpenTicketsPerPlayer", "default": "5", "description": "Máximo de tickets ativos por jogador (0 = ilimitado)." },
        { "key": "Tickets.createCooldownSeconds", "default": "30", "description": "Cooldown entre criações de ticket, em segundos (0 = desativado)." },
        { "key": "Tickets.soundAlertsEnabled", "default": "true", "description": "Toca som de alerta para staff/jogador em novos tickets, respostas e resoluções." }
      ],
      "configCode": `[Tickets]
	#Ativar ou desativar o modulo de tickets
	ticketsEnabled = true
	#Maximo de tickets abertos/em andamento por jogador (0 = ilimitado)
	# Default: 5
	# Range: 0 ~ 1000
	maxOpenTicketsPerPlayer = 5
	#Cooldown em segundos entre criacoes de ticket (0 = desativado)
	# Default: 30
	# Range: 0 ~ 86400
	createCooldownSeconds = 30
	#Tocar som de alerta para staff/jogador em novos tickets, respostas e resolucoes
	soundAlertsEnabled = true`,
      "files": [
        { "path": "config/InfinityNexusEssentials/tickets.toml", "description": "Configuração do módulo de tickets." },
        { "path": "config/InfinityNexusEssentials/tickets/<jogador>_<id>.json", "description": "Um arquivo por ticket: jogador, mensagem, status, prioridade, responsável e respostas." }
      ]
    },

    {
      "key": "economy",
      "name": "Economy",
      "category": "Economia",
      "icon": "fas fa-coins",
      "desc": "Saldos de cash e coins por jogador, transferências de coins, administração e rankings.",
      "summary": [
        "O módulo Economy mantém dois saldos por jogador (identificado por UUID): cash e coins, sempre em valores inteiros e nunca negativos.",
        "Jogadores consultam o próprio saldo com /cash balance e /coin balance e transferem coins para outros com /coin pay.",
        "Administradores (nível operador 2) usam /cash-admin e /coin-admin para ver, definir, adicionar ou remover saldos — inclusive de jogadores offline por nome — e listar os maiores saldos."
      ],
      "details": [
        {
          "title": "Cash e coins",
          "icon": "fas fa-coins",
          "text": "São dois sistemas separados, ambos indexados pelo UUID do jogador: o cash fica em cash/economy.json e os coins em coin/coins.json. Definir saldo usa Math.max(0, valor), então nunca fica negativo; remover recusa quando o saldo é insuficiente. Os comandos são registrados em /cash e /coin."
        },
        {
          "title": "Comandos de jogador",
          "icon": "fas fa-user",
          "text": "/cash balance mostra \"Seu saldo: '<valor>' Cash\" e /coin balance faz o mesmo para coins. /coin pay <jogador> <quantia> transfere coins: não permite enviar para si mesmo, exige saldo suficiente e avisa remetente e destinatário. As variantes -name permitem escolher o destino pelo nome."
        },
        {
          "title": "Administração",
          "icon": "fas fa-user-shield",
          "text": "/cash-admin e /coin-admin (operador 2) oferecem balance, balance-name, set, set-name, add, add-name, remove, remove-name, top e help. set aceita quantias a partir de 0; add e remove exigem pelo menos 1. As versões -name funcionam com jogadores offline: o mod procura primeiro online e depois no cadastro de usuários."
        },
        {
          "title": "Ranking (top)",
          "icon": "fas fa-trophy",
          "text": "/cash-admin top e /coin-admin top ordenam os saldos e exibem os 10 maiores, mostrando o valor e os 8 primeiros caracteres do UUID. A linha de ranking é difundida também aos operadores online."
        },
        {
          "title": "Atualização e placeholders",
          "icon": "fas fa-arrows-rotate",
          "text": "Após qualquer alteração de saldo, o mod atualiza a exibição do jogador. Os placeholders %cash% e %coins% podem ser usados no TAB e na scoreboard para mostrar os saldos."
        },
        {
          "title": "Permissões",
          "icon": "fas fa-lock",
          "text": "Consultar o próprio saldo e pagar coins são ações abertas a jogadores. Toda a administração exige nível de operador 2 (admins); não há nós de permissão próprios além do nível de operador."
        }
      ],
      "commands": [
        { "command": "/cash balance", "description": "Mostra o próprio saldo de cash.", "access": "Jogador" },
        { "command": "/cash help", "description": "Mostra a ajuda do sistema de cash.", "access": "Jogador" },
        { "command": "/coin balance", "description": "Mostra o próprio saldo de coins.", "access": "Jogador" },
        { "command": "/coin pay <jogador> <quantia>", "description": "Transfere coins para outro jogador online.", "access": "Jogador" },
        { "command": "/coin pay-name <nome> <quantia>", "description": "Transfere coins escolhendo o destino pelo nome.", "access": "Jogador" },
        { "command": "/coin help", "description": "Mostra a ajuda do sistema de coins.", "access": "Jogador" },
        { "command": "/cash-admin balance <jogador> · balance-name <nome>", "description": "Consulta o saldo de cash de um jogador online ou pelo nome (offline).", "access": "Admin (OP 2)" },
        { "command": "/cash-admin set <jogador> <quantia> · set-name <nome> <quantia>", "description": "Define o saldo de cash (mínimo 0).", "access": "Admin (OP 2)" },
        { "command": "/cash-admin add <jogador> <quantia> · add-name <nome> <quantia>", "description": "Adiciona cash ao saldo (mínimo 1).", "access": "Admin (OP 2)" },
        { "command": "/cash-admin remove <jogador> <quantia> · remove-name <nome> <quantia>", "description": "Remove cash do saldo (mínimo 1).", "access": "Admin (OP 2)" },
        { "command": "/cash-admin top", "description": "Lista os 10 jogadores com mais cash.", "access": "Admin (OP 2)" },
        { "command": "/cash-admin help", "description": "Mostra a ajuda administrativa do cash.", "access": "Admin (OP 2)" },
        { "command": "/coin-admin balance <jogador> · balance-name <nome>", "description": "Consulta o saldo de coins de um jogador online ou pelo nome (offline).", "access": "Admin (OP 2)" },
        { "command": "/coin-admin set <jogador> <quantia> · set-name <nome> <quantia>", "description": "Define o saldo de coins (mínimo 0).", "access": "Admin (OP 2)" },
        { "command": "/coin-admin add <jogador> <quantia> · add-name <nome> <quantia>", "description": "Adiciona coins ao saldo (mínimo 1).", "access": "Admin (OP 2)" },
        { "command": "/coin-admin remove <jogador> <quantia> · remove-name <nome> <quantia>", "description": "Remove coins do saldo (mínimo 1).", "access": "Admin (OP 2)" },
        { "command": "/coin-admin top", "description": "Lista os 10 jogadores com mais coins.", "access": "Admin (OP 2)" },
        { "command": "/coin-admin help", "description": "Mostra a ajuda administrativa dos coins.", "access": "Admin (OP 2)" }
      ],
      "configFile": "config/InfinityNexusEssentials/economy.toml",
      "config": [
        { "key": "Economy.economyEnabled", "default": "true", "description": "Ativa ou desativa o módulo de economia (cash + coins); com false, os comandos não são registrados." }
      ],
      "configCode": `[Economy]
	#Ativar ou desativar o modulo de economia (cash + coins)
	economyEnabled = true`,
      "files": [
        { "path": "config/InfinityNexusEssentials/economy.toml", "description": "Configuração do módulo de economia." },
        { "path": "config/InfinityNexusEssentials/cash/economy.json", "description": "Saldos de cash (UUID → valor inteiro)." },
        { "path": "config/InfinityNexusEssentials/coin/coins.json", "description": "Saldos de coins (UUID → valor inteiro)." }
      ]
    },
    {
      "key": "shop",
      "name": "Shop",
      "category": "Economia",
      "icon": "fas fa-store",
      "desc": "Lojas por bloco com oferta e demanda, taxa, reserva, estoque e a loja comandada com recompensas.",
      "summary": [
        "O módulo Shop oferece lojas ligadas a blocos: o jogador compra e vende itens numa GUI, com preço variando conforme o estoque (oferta e demanda).",
        "Cada loja tem tipo (compra, venda ou mista), estoque/capacidade por item, taxa opcional, reserva de caixa, limite de crédito e restrição por rank.",
        "Há também a loja comandada (/shop e /shop-cash): itens que executam um comando de recompensa, pagos em cash ou coins."
      ],
      "details": [
        {
          "title": "Dois tipos de loja",
          "icon": "fas fa-store",
          "text": "As lojas de bloco ficam em um JSON por loja na pasta shops/ e são abertas clicando no bloco associado. A loja comandada é separada: /shop abre uma GUI com itens cadastrados por /shop-cash e cada compra executa um comando. As duas usam os saldos do módulo Economy."
        },
        {
          "title": "Abrir e negociar",
          "icon": "fas fa-hand-pointer",
          "text": "Clique com o botão direito no bloco da loja para abrir a GUI. Na GUI: clique direito compra 1, Shift+clique direito compra o lote máximo; clique esquerdo vende 1 e Shift+clique esquerdo vende o lote. Negociar exige a sessão aberta e o jogador próximo da loja (até 8 blocos, mesma dimensão); operadores ignoram a distância. Há cooldown de 1 segundo por clique (Shift ignora o cooldown)."
        },
        {
          "title": "Oferta e demanda",
          "icon": "fas fa-scale-balanced",
          "text": "O preço de compra é base × (capacidade − posição) ÷ capacidade: fica mais caro quando o estoque cai. O preço de venda segue a mesma lógica ao contrário e fica menor conforme a loja enche. O estoque inicial é metade da capacidade (buffer), que começa em 500 quando não informado. Cada loja aceita até 54 itens."
        },
        {
          "title": "Taxa, reserva e crédito",
          "icon": "fas fa-percent",
          "text": "A taxa do comprador é um percentual sobre o total mais um valor por unidade. O reserve é o caixa da loja: sobe quando jogadores compram e cai quando vendem. No modo SOFT a loja pode vender até o limite de crédito (creditLimit; se -1, usa o valor do buffer cheio); no modo STRICT é preciso reserva suficiente a cada venda."
        },
        {
          "title": "Loja comandada",
          "icon": "fas fa-terminal",
          "text": "/shop-cash additem shop <preço> <cash|money> <slot> <comando> cadastra o item da mão no slot (0 a 53) com preço e comando de recompensa. Ao clicar no item, o valor é descontado de cash ou coins, o comando é executado no servidor e, se falhar, o valor é reembolsado. Os placeholders {buyer}, {player}, buyer e variações são trocados pelo nome do comprador."
        },
        {
          "title": "Tipos de loja",
          "icon": "fas fa-tags",
          "text": "BUY (o jogador vende para a loja), SELL (o jogador compra da loja) ou MIXED (as duas coisas). O tipo é escolhido em /shop criar <nome> [buy|sell|mixed]; sem informar, usa mixed."
        },
        {
          "title": "Displays das lojas",
          "icon": "fas fa-sign-hanging",
          "text": "Acima do bloco são criados ArmorStands invisíveis com o nome e o subtítulo da loja. Use /shop display update <nome>, /shop display updateall ou /shop display remove <nome> para atualizar ou remover."
        },
        {
          "title": "Estatísticas",
          "icon": "fas fa-chart-line",
          "text": "/shop stats global resume coins movimentados, transações, itens vendidos e número de lojas. /shop stats shop <nome> mostra os mais vendidos/comprados da loja; /shop stats top sold|bought lista o top 10 global. As estatísticas ficam em shops/stats/stats.json e o histórico em shops/stats/logs/transactions.json (o comando transactions ainda está em desenvolvimento)."
        },
        {
          "title": "Armazenamento e recarga",
          "icon": "fas fa-database",
          "text": "Cada loja de bloco é salva em shops/<nome>.json com itens, preços, estoques, capacidades, ranks, posição, reserva, taxa e limite. /shop reload fecha as GUIs abertas e recarrega tudo do disco; se houver dois arquivos com o mesmo nome de loja, o último lido vence."
        },
        {
          "title": "Permissões",
          "icon": "fas fa-lock",
          "text": "Abrir /shop e negociar nas lojas de bloco é aberto a jogadores (respeitando a restrição de rank por item quando rankRestrictionsEnabled = true). Todos os subcomandos de administração de /shop e /shop-cash exigem nível de operador 2."
        }
      ],
      "commands": [
        { "command": "/shop", "description": "Abre a GUI da loja comandada.", "access": "Jogador" },
        { "command": "/shop criar <nome> [buy|sell|mixed]", "description": "Cria uma loja de bloco (padrão mixed).", "access": "Admin (OP 2)" },
        { "command": "/shop remover <nome>", "description": "Remove uma loja e seu arquivo.", "access": "Admin (OP 2)" },
        { "command": "/shop setbloco <nome>", "description": "Associa a loja ao bloco na posição atual.", "access": "Admin (OP 2)" },
        { "command": "/shop setsubtitulo <nome> <subtitulo>", "description": "Define o subtítulo exibido no display da loja.", "access": "Admin (OP 2)" },
        { "command": "/shop additem <nome> <buyPrice> <sellPrice> [buffer] [rank]", "description": "Adiciona o item da mão à loja, com preços, buffer e rank opcionais.", "access": "Admin (OP 2)" },
        { "command": "/shop setrank <nome> <indice> <rank>", "description": "Define o rank necessário para o item.", "access": "Admin (OP 2)" },
        { "command": "/shop setbuffer <nome> <indice> <buffer>", "description": "Define a capacidade (1 a 1.000.000) do item.", "access": "Admin (OP 2)" },
        { "command": "/shop setstock <nome> <indice> <stock>", "description": "Define o estoque atual do item.", "access": "Admin (OP 2)" },
        { "command": "/shop removeritem <nome>", "description": "Abre a GUI para remover itens da loja.", "access": "Admin (OP 2)" },
        { "command": "/shop abrir <nome>", "description": "Abre a GUI de uma loja de bloco.", "access": "Admin (OP 2)" },
        { "command": "/shop display update <nome> · updateall · remove <nome>", "description": "Atualiza um display, todos os displays ou remove o display da loja.", "access": "Admin (OP 2)" },
        { "command": "/shop reload", "description": "Recarrega todas as lojas do disco.", "access": "Admin (OP 2)" },
        { "command": "/shop stats global", "description": "Resumo global de coins, transações, itens e lojas.", "access": "Admin (OP 2)" },
        { "command": "/shop stats shop <nome>", "description": "Estatísticas individuais de uma loja.", "access": "Admin (OP 2)" },
        { "command": "/shop stats top sold · top bought", "description": "Top 10 itens mais vendidos para lojas ou mais comprados.", "access": "Admin (OP 2)" },
        { "command": "/shop stats transactions <quantidade>", "description": "Últimas transações (1 a 50) — ainda em desenvolvimento.", "access": "Admin (OP 2)" },
        { "command": "/shop help [pagina]", "description": "Mostra a ajuda administrativa.", "access": "Admin (OP 2)" },
        { "command": "/shop-cash additem shop <preco> <cash|money> <slot> <comando>", "description": "Cadastra o item da mão na loja comandada (slot 0 a 53).", "access": "Admin (OP 2)" },
        { "command": "/shop-cash removeitem <slot>", "description": "Remove o item do slot da loja comandada.", "access": "Admin (OP 2)" },
        { "command": "/shop-cash list", "description": "Lista os itens cadastrados na loja comandada.", "access": "Admin (OP 2)" },
        { "command": "/shop-cash reload", "description": "Recarrega a loja comandada do disco.", "access": "Admin (OP 2)" },
        { "command": "/shop-cash help", "description": "Mostra a ajuda da loja comandada.", "access": "Admin (OP 2)" }
      ],
      "configFile": "config/InfinityNexusEssentials/shops.toml",
      "config": [
        { "key": "Shop Settings.shopEnabled", "default": "true", "description": "Ativa ou desativa o módulo de lojas." },
        { "key": "Shop Settings.defaultItemCapacity", "default": "500", "description": "Buffer/capacidade padrão por item quando não informado (1 a 1.000.000)." },
        { "key": "Shop Settings.rankRestrictionsEnabled", "default": "true", "description": "Ativa a restrição de compra/venda por rank." }
      ],
      "configCode": `["Shop Settings"]
	#Habilitar o modulo de lojas
	shopEnabled = true
	#Buffer padrao por item quando nao informado (Default: 500)
	# Default: 500
	# Range: 1 ~ 1000000
	defaultItemCapacity = 500
	#Habilitar restricao de compra/venda por rank
	rankRestrictionsEnabled = true`,
      "files": [
        { "path": "config/InfinityNexusEssentials/shops.toml", "description": "Configuração do módulo de lojas." },
        { "path": "config/InfinityNexusEssentials/shops/<nome>.json", "description": "Um arquivo por loja: itens, preços, estoque, capacidade, ranks, posição, taxa e reserva." },
        { "path": "config/InfinityNexusEssentials/shops/stats/stats.json", "description": "Estatísticas agregadas de vendas e compras por loja." },
        { "path": "config/InfinityNexusEssentials/shops/stats/logs/transactions.json", "description": "Histórico de transações registradas." },
        { "path": "config/InfinityNexusEssentials/commandshop/items.json", "description": "Itens, preços, moeda e comando da loja comandada." }
      ]
    },
    {
      "key": "crates",
      "name": "Crates",
      "category": "Economia",
      "icon": "fas fa-gift",
      "desc": "Caixas abertas com chaves e itens sorteados por chance.",
      "summary": [
        "O módulo Crates cria caixas físicas ligadas a um bloco: o jogador usa uma chave para abrir e recebe um item sorteado por chance.",
        "Cada crate tem nome, nome de exibição, até quatro linhas de texto exibidas acima do bloco e uma lista de itens com chance individual.",
        "As chaves são contas por jogador e por crate, guardadas em JSON, e o saldo aparece na exibição do jogador (tab/scoreboard)."
      ],
      "details": [
        {
          "title": "Criando e organizando crates",
          "icon": "fas fa-plus",
          "text": "Use /crate create <nome> para criar uma crate. Os nomes são normalizados para minúsculas e cada crate vira um arquivo JSON. /crate delete <nome> remove a crate e seu arquivo. /crate list (ou /caixas list) mostra todas as crates criadas, incluindo o nome de exibição quando diferente do nome interno."
        },
        {
          "title": "Itens e chances",
          "icon": "fas fa-dice",
          "text": "Segure um item na mão principal e use /crate additem <crate> [chance]. Sem chance informada, o item entra com 100%. A chance vai de 0 a 100 e é usada no sorteio. /crate addinv <crate> adiciona todos os itens dos 36 slots da mochila, e /crate removeitem <crate> <índice> remove um item pelo índice."
        },
        {
          "title": "Posição e exibição",
          "icon": "fas fa-location-crosshairs",
          "text": "Use /crate setpos <crate> mirando no bloco desejado; se não estiver mirando em nada, a posição do jogador é usada. A posição e a dimensão ficam salvas em blockPosition. Acima da crate são criados ArmorStands com até quatro linhas de texto, ajustáveis com /crate setdisplayname <crate> <nome_exibição> e /crate setdisplaytext <crate> <linha 1-4> <texto>."
        },
        {
          "title": "Chaves",
          "icon": "fas fa-key",
          "text": "As chaves ficam em keys.json por UUID do jogador e nome da crate. Use /crate givekey <jogador> <crate> [quantidade] e /crate removekey <jogador> <crate> [quantidade]; a quantidade padrão é 1. Alterar chaves atualiza a exibição de rank/tab do jogador."
        },
        {
          "title": "Abrindo a caixa",
          "icon": "fas fa-gift",
          "text": "Clique com o botão direito na crate com uma chave para abrir a roleta; clique esquerdo abre a prévia e Shift + clique esquerdo abre direto. É preciso ter ao menos uma chave, a crate não pode estar vazia e o jogador precisa de um slot livre no inventário. Cada abertura consome 1 chave. Há um cooldown de 1 segundo por jogador e posição."
        },
        {
          "title": "Sorteio e roleta",
          "icon": "fas fa-rotate",
          "text": "O sorteio tenta 10 vezes escolher um item aleatório e o aceita se o número sorteado (0-99) for menor que a chance do item. Se nenhuma tentativa passar, um item aleatório é escolhido como garantia. A prévia mostra a chance em cada item com chance menor que 100%. Na roleta, as colunas giram e travam em sequência, uma linha horizontal desliza e o prêmio é revelado, indo para o inventário ou sendo dropado no chão se não couber."
        }
      ],
      "commands": [
        { "command": "/crate create <nome>", "description": "Cria uma nova crate.", "access": "Admin (OP 2)" },
        { "command": "/crate delete <nome>", "description": "Remove uma crate e seu arquivo.", "access": "Admin (OP 2)" },
        { "command": "/crate additem <nome> [chance]", "description": "Adiciona o item da mão à crate, com chance de 0 a 100.", "access": "Admin (OP 2)" },
        { "command": "/crate addinv <nome>", "description": "Adiciona todos os itens dos 36 slots da mochila à crate.", "access": "Admin (OP 2)" },
        { "command": "/crate removeitem <nome> <índice>", "description": "Remove um item da crate pelo índice.", "access": "Admin (OP 2)" },
        { "command": "/crate setpos <nome>", "description": "Define a posição da crate no bloco mirado.", "access": "Admin (OP 2)" },
        { "command": "/crate setdisplayname <nome> <nome_exibição>", "description": "Define o nome de exibição da crate.", "access": "Admin (OP 2)" },
        { "command": "/crate setdisplaytext <nome> <linha> <texto>", "description": "Define o texto de exibição de uma das quatro linhas.", "access": "Admin (OP 2)" },
        { "command": "/crate givekey <jogador> <nome> [quantidade]", "description": "Dá chaves de uma crate para um jogador.", "access": "Admin (OP 2)" },
        { "command": "/crate removekey <jogador> <nome> [quantidade]", "description": "Remove chaves de uma crate de um jogador.", "access": "Admin (OP 2)" },
        { "command": "/crate list", "description": "Lista todas as crates.", "access": "Admin (OP 2)" },
        { "command": "/caixas list", "description": "Lista todas as crates.", "access": "Jogador" },
        { "command": "/caixas help", "description": "Mostra a ajuda do módulo de crates.", "access": "Jogador" }
      ],
      "configFile": "config/InfinityNexusEssentials/crates.toml",
      "config": [
        { "key": "cratesEnabled", "default": "true", "description": "Ativa ou desativa o módulo de crates." }
      ],
      "configCode": `[Crates]
    #Ativar ou desativar o modulo de crates
    cratesEnabled = true`,
      "files": [
        { "path": "config/InfinityNexusEssentials/crates.toml", "description": "Configuração do módulo." },
        { "path": "config/InfinityNexusEssentials/crates/crates/<nome>.json", "description": "Uma crate por arquivo: nome, displayName, displayText, itens com chance e blockPosition (x,y,z,dimensão)." },
        { "path": "config/InfinityNexusEssentials/crates/keys.json", "description": "Chaves por jogador: UUID → nome da crate → quantidade." }
      ]
    },
    {
      "key": "ore",
      "name": "Ore",
      "category": "Economia",
      "icon": "fas fa-gem",
      "desc": "Drops extras ao quebrar minérios e regeneração configurável.",
      "summary": [
        "O módulo Ore adiciona drops customizados e uma chance de regeneração aos minérios quebráveis, sem alterar a geração do mundo.",
        "As regras ficam em um único JSON por identificador de bloco, e cada minério pode ter vários drops, cada um com item, quantidade mínima/máxima e chance própria.",
        "O módulo já vem com regras padrão para ferro, carvão, cobre, ouro e diamante; novos minérios são adicionados editando o arquivo."
      ],
      "details": [
        {
          "title": "Como funciona",
          "icon": "fas fa-hammer",
          "text": "Ao quebrar um bloco de minério registrado, o mod verifica a chance de regeneração. Se ela for sorteada, a quebra é cancelada (o bloco permanece no mundo) e os drops customizados são gerados. Caso contrário, o bloco é quebrado normalmente e os drops customizados são entregues além dos drops vanilla."
        },
        {
          "title": "Drops customizados",
          "icon": "fas fa-gem",
          "text": "Cada drop define item, quantidade mínima e máxima e chance (0.0 a 1.0). A quantidade é sorteada entre mínimo e máximo (inclusive) e a chance é testada de forma independente para cada drop. Os itens são lançados como entidades no local do bloco quebrado."
        },
        {
          "title": "Regeneração",
          "icon": "fas fa-arrows-rotate",
          "text": "regenerationChance também vai de 0.0 a 1.0. Quanto maior, mais vezes o minério deixa de ser removido, funcionando como uma fonte renovável. Como o bloco não é quebrado nesse caso, não há drops vanilla naquele evento."
        },
        {
          "title": "Regras padrão",
          "icon": "fas fa-list-check",
          "text": "O arquivo é criado com estas regras na primeira execução:",
          "list": [
            "minecraft:iron_ore — regeneração 20% | raw_iron 0-1 (100%), iron_nugget 0-3 (50%).",
            "minecraft:coal_ore — regeneração 15% | coal 0-2 (100%).",
            "minecraft:copper_ore — regeneração 18% | raw_copper 0-1 (100%), copper_ingot 0-1 (30%).",
            "minecraft:gold_ore — regeneração 10% | raw_gold 0-1 (100%), gold_nugget 0-3 (70%).",
            "minecraft:diamond_ore — regeneração 5% | diamond 0-1 (100%)."
          ]
        },
        {
          "title": "Arquivo de dados",
          "icon": "fas fa-file-code",
          "text": "As regras são lidas de ore/ore_configs.json na inicialização e o arquivo é criado com os padrões se não existir. Não há comando de cadastro: para adicionar um minério, inclua um novo objeto em oreConfigs. Use /ore list para conferir as regras carregadas."
        }
      ],
      "commands": [
        { "command": "/ore list", "description": "Lista as regras de minérios carregadas (regeneração e drops).", "access": "Jogador" }
      ],
      "configFile": "config/InfinityNexusEssentials/ore.toml",
      "config": [
        { "key": "oreEnabled", "default": "true", "description": "Ativa ou desativa o módulo de minérios especiais." }
      ],
      "configCode": `[Ore]
    #Ativar ou desativar o modulo de minerios especiais
    oreEnabled = true`,
      "files": [
        { "path": "config/InfinityNexusEssentials/ore.toml", "description": "Configuração do módulo." },
        { "path": "config/InfinityNexusEssentials/ore/ore_configs.json", "description": "Regras por minério: oreType, regenerationChance e drops (item, minAmount, maxAmount, chance)." }
      ]
    },

    {
      "key": "clan",
      "name": "Clan",
      "category": "Social e Recompensas",
      "icon": "fas fa-users",
      "desc": "Clãs com membros, cargos internos, aliados, rivais, PvP, home e níveis.",
      "summary": [
        "O módulo Clan permite criar clãs com hierarquia de Dono, Oficial e Membro, convidar jogadores, promover, rebaixar, expulsar e excluir o clã.",
        "Clãs podem formar alianças e rivalidades, conversar em chat interno e de aliados, definir uma home compartilhada e subir de nível.",
        "A tag do clã (com cor) aparece no chat e no TAB através do módulo Rank, e os custos de criação, convite, promoção, home e upgrade usam os coins do módulo Economy."
      ],
      "details": [
        {
          "title": "Criando e organizando o clã",
          "icon": "fas fa-users",
          "text": "/clan create <nome> <tag> cria o clã. O nome aceita apenas letras, números, hífen e underscore, deve ser único e respeitar maxClanNameLength (padrão 15); a tag deve ser única e respeitar maxClanTagLength (padrão 5). O criador vira o Dono e já entra como membro. Cada clã começa no nível 0 com a tag na cor branca."
        },
        {
          "title": "Cargos e permissões internas",
          "icon": "fas fa-medal",
          "text": "Há três cargos: Dono, Oficial e Membro. O Dono pode convidar, expulsar qualquer membro, promover Membro a Oficial e rebaixar Oficiais ou Membros. O Oficial pode convidar, expulsar Membros e rebaixar Membros. O Membro usa apenas os comandos comuns (home, chat, info). O Dono não consegue sair pelo /clan leave: para encerrar, precisa excluir o clã."
        },
        {
          "title": "Convites, promoção e expulsão",
          "icon": "fas fa-user-plus",
          "text": "/clan invite <jogador> envia o convite (o alvo precisa estar online e sem clã; até 10 convites pendentes e respeitando o limite de membros do nível). /clan accept aceita o convite pendente. /clan kick <membro> remove um jogador conforme as regras de cargo. /clan promover e /clan demotivar alteram o cargo, com clanPromoteCost como custo opcional."
        },
        {
          "title": "Aliados, rivais e PvP",
          "icon": "fas fa-handshake",
          "text": "Apenas o Dono define alianças e rivalidades com /clan add aliado|rival <clã> e /clan remove aliado|rival <clã>, respeitando o limite do nível. PvP entre membros do mesmo clã é sempre bloqueado; PvP com aliados também é bloqueado, a menos que o PvP de aliados esteja ativado nos dois clãs. Os alternadores de PvP ficam na GUI de /clan info (espadas)."
        },
        {
          "title": "Home do clã",
          "icon": "fas fa-house",
          "text": "/clan sethome define a home no local atual (Dono ou Oficial; custo clanSetHomeCost). /clan home teleporta até ela após clanTeleportDelay segundos (padrão 5). /clan removehome apaga a home. A home guarda coordenadas, rotação e dimensão."
        },
        {
          "title": "Chat do clã e de aliados",
          "icon": "fas fa-comments",
          "text": "/c <mensagem> envia no chat interno (todos os membros online) e /a <mensagem> envia também aos membros online dos clãs aliados. O formato usa os prefixos do módulo Chat e pode ter custo em coins (clanChatCost e allyChatCost). Com o bridge do Discord ativo, as mensagens também são espelhadas para o Discord."
        },
        {
          "title": "Tag e cor",
          "icon": "fas fa-tag",
          "text": "O Dono usa /clan tag set <tag> para trocar a tag (única, de 1 a 5 caracteres) e /clan tag setColor <cor> para a cor. Cores aceitas: verde, ciano, amarelo, branco, preto, azul-escuro, verde-escuro, ciano-escuro, roxo, laranja, cinza, cinza-escuro e azul. A tag colorida aparece entre colchetes antes do nome no chat e no TAB."
        },
        {
          "title": "Níveis e capacidades",
          "icon": "fas fa-arrow-up",
          "text": "O nível define os limites de membros, aliados e rivais. Ele sobe de duas formas: pelo botão de subir de nível na GUI de /clan info (consome níveis de XP do jogador, itens e clanUpgradeCost coins) ou automaticamente ao acumular XP de clã obtido matando rivais (fórmula 5 + nível²). O nível máximo é maxClanLevel (padrão 10). Os requisitos por nível vêm de clanLevelRequirements."
        },
        {
          "title": "XP por abate de rivais",
          "icon": "fas fa-crosshairs",
          "text": "Matar membros de clãs rivais concede XP de clã. Para evitar freekill, o mesmo inimigo só conta até freeKillMaxKills vezes (padrão 3) antes de entrar em cooldown de freeKillCooldownMinutes minutos (padrão 60)."
        },
        {
          "title": "Requisitos padrão por nível",
          "icon": "fas fa-list-ol",
          "text": "Cada entrada de clanLevelRequirements segue o formato xp:membros:aliados:rivais:itens e define o custo para alcançar o nível e a capacidade daquele nível. Os padrões são:",
          "list": [
            "Nível 1 — 50 XP e 10 ferro; capacidade 8 membros, 2 aliados, 2 rivais.",
            "Nível 2 — 100 XP, 5 ouro e 2 diamante; capacidade 12/3/3.",
            "Nível 3 — 150 XP, 5 diamante e 3 esmeralda; capacidade 16/4/4.",
            "Nível 4 — 200 XP, 1 netherite e 10 diamante; capacidade 20/5/5.",
            "Nível 5 — 300 XP, 2 netherite e 10 esmeralda; capacidade 25/6/6.",
            "Nível 6 — 400 XP, 3 netherite e 20 diamante; capacidade 30/7/7.",
            "Nível 7 — 500 XP, 5 netherite e 20 esmeralda; capacidade 35/8/8.",
            "Nível 8 — 600 XP, 8 netherite e 30 diamante; capacidade 40/9/9.",
            "Nível 9 — 750 XP, 10 netherite e 30 esmeralda; capacidade 45/10/10.",
            "Nível 10 — 1000 XP, 15 netherite, 50 diamante e 50 esmeralda; capacidade 50/12/12."
          ]
        },
        {
          "title": "GUI do clã",
          "icon": "fas fa-window-restore",
          "text": "/clan info mostra as informações e abre uma GUI de 6 linhas: teleporte para a home, ajuda, resumo do clã, alternadores de PvP, páginas de nível, itens e XP exigidos para o próximo nível e o botão de subir de nível. As páginas de nível (lãs verde, amarela e vermelha) navegam com as setas."
        },
        {
          "title": "Excluir o clã",
          "icon": "fas fa-trash",
          "text": "O Dono usa /clan delete e confirma com os botões Confirmar/Cancelar (ou repete o comando); /clan canceldelete cancela. A variante administrativa /clan delete <clã> (operador 2) está registrada, mas não executa no momento (bug conhecido herdado do formato antigo)."
        },
        {
          "title": "Custos e armazenamento",
          "icon": "fas fa-database",
          "text": "Todos os custos usam coins do módulo Economy; se ele estiver desativado ou o valor for 0, a ação é gratuita. Cada clã é salvo em clans/<clã>.json com dono, membros, oficiais, convites, nível, XP, home, PvP e contadores de abate. Alianças e rivalidades ficam apenas em memória e são perdidas ao reiniciar o servidor."
        }
      ],
      "commands": [
        { "command": "/clan create <nome> <tag>", "description": "Cria um clã; nome e tag precisam ser únicos.", "access": "Jogador" },
        { "command": "/clan delete", "description": "Inicia a exclusão do clã (pede confirmação).", "access": "Dono do clã" },
        { "command": "/clan canceldelete", "description": "Cancela uma exclusão pendente.", "access": "Dono do clã" },
        { "command": "/clan invite <jogador>", "description": "Convida um jogador online e sem clã.", "access": "Dono/Oficial" },
        { "command": "/clan accept", "description": "Aceita um convite pendente.", "access": "Jogador" },
        { "command": "/clan kick <membro>", "description": "Expulsa um membro do clã.", "access": "Dono/Oficial" },
        { "command": "/clan promover <membro>", "description": "Promove um Membro a Oficial.", "access": "Dono do clã" },
        { "command": "/clan demotivar <membro>", "description": "Rebaixa um Oficial ou Membro.", "access": "Dono/Oficial" },
        { "command": "/clan leave", "description": "Sai do clã (o Dono não pode sair).", "access": "Membro" },
        { "command": "/clan home", "description": "Teleporta para a home do clã.", "access": "Membro" },
        { "command": "/clan sethome", "description": "Define a home do clã na posição atual.", "access": "Dono/Oficial" },
        { "command": "/clan removehome", "description": "Remove a home do clã.", "access": "Dono/Oficial" },
        { "command": "/clan add aliado <clã>", "description": "Forma uma aliança com outro clã.", "access": "Dono do clã" },
        { "command": "/clan remove aliado <clã>", "description": "Desfaz a aliança com outro clã.", "access": "Dono do clã" },
        { "command": "/clan add rival <clã>", "description": "Declara rivalidade com outro clã.", "access": "Dono do clã" },
        { "command": "/clan remove rival <clã>", "description": "Remove a rivalidade com outro clã.", "access": "Dono do clã" },
        { "command": "/clan pvp <on|off>", "description": "Alterna o PvP entre membros (use a GUI de /clan info).", "access": "Dono/Oficial" },
        { "command": "/clan pvp aliados <on|off>", "description": "Alterna o PvP com aliados (use a GUI de /clan info).", "access": "Dono/Oficial" },
        { "command": "/clan tag set <tag>", "description": "Define a tag do clã (1 a 5 caracteres, única).", "access": "Dono do clã" },
        { "command": "/clan tag setColor <cor>", "description": "Define a cor da tag do clã.", "access": "Dono do clã" },
        { "command": "/clan info", "description": "Mostra as informações e abre a GUI do clã.", "access": "Jogador" },
        { "command": "/clan list", "description": "Lista os clãs do servidor por nível.", "access": "Jogador" },
        { "command": "/clan help [página]", "description": "Mostra a ajuda conforme o seu cargo.", "access": "Jogador" },
        { "command": "/c <mensagem>", "description": "Envia mensagem no chat do clã.", "access": "Membro" },
        { "command": "/a <mensagem>", "description": "Envia mensagem no chat dos aliados.", "access": "Membro" },
        { "command": "/clan delete <clã>", "description": "Exclusão administrativa (não funcional no momento).", "access": "Admin (OP 2)" }
      ],
      "configFile": "config/InfinityNexusEssentials/clan.toml",
      "config": [
        { "key": "clan.clansEnabled", "default": "true", "description": "Ativa ou desativa o módulo de clãs." },
        { "key": "clan.clanCreateCost", "default": "1000", "description": "Custo em coins para criar um clã (0 = grátis, exige Economy)." },
        { "key": "clan.clanUpgradeCost", "default": "0", "description": "Custo em coins para subir o nível do clã (0 = grátis)." },
        { "key": "clan.clanSetHomeCost", "default": "0", "description": "Custo em coins para definir a home do clã." },
        { "key": "clan.clanInviteCost", "default": "0", "description": "Custo em coins para convidar um jogador." },
        { "key": "clan.clanPromoteCost", "default": "0", "description": "Custo em coins para promover um membro." },
        { "key": "clan.clanTeleportDelay", "default": "5", "description": "Atraso em segundos do teleporte para a home (0 a 300)." },
        { "key": "clan.maxClanNameLength", "default": "15", "description": "Máximo de caracteres no nome do clã (1 a 50)." },
        { "key": "clan.maxClanTagLength", "default": "5", "description": "Máximo de caracteres na tag do clã (1 a 10)." },
        { "key": "clan.freeKillCooldownMinutes", "default": "60", "description": "Cooldown de freekill em minutos (1 a 1440)." },
        { "key": "clan.freeKillMaxKills", "default": "3", "description": "Máximo de abates no mesmo inimigo antes do cooldown (1 a 10)." },
        { "key": "clan.maxClanLevel", "default": "10", "description": "Nível máximo do clã (1 a 50)." },
        { "key": "clan.clanLevelRequirements", "default": "10 entradas", "description": "Requisitos por nível no formato xp:membros:aliados:rivais:itens." }
      ],
      "configCode": `[clan]
	#Habilitar/Desabilitar o modulo de clans
	clansEnabled = true
	#Custo em coins para criar um clan (0 = gratis, requer economy habilitado)
	# Default: 1000
	# Range: 0 ~ 2147483647
	clanCreateCost = 1000
	#Custo em coins para subir o nivel do clan (0 = gratis, requer economy habilitado)
	# Default: 0
	# Range: 0 ~ 2147483647
	clanUpgradeCost = 0
	#Custo em coins para definir a home do clan (0 = gratis, requer economy habilitado)
	# Default: 0
	# Range: 0 ~ 2147483647
	clanSetHomeCost = 0
	#Custo em coins para convidar um jogador para o clan (0 = gratis, requer economy habilitado)
	# Default: 0
	# Range: 0 ~ 2147483647
	clanInviteCost = 0
	#Custo em coins para promover um membro do clan (0 = gratis, requer economy habilitado)
	# Default: 0
	# Range: 0 ~ 2147483647
	clanPromoteCost = 0
	#Delay em segundos para teletransporte para a home do clan
	# Default: 5
	# Range: 0 ~ 300
	clanTeleportDelay = 5
	#Numero maximo de caracteres no nome do clan
	# Default: 15
	# Range: 1 ~ 50
	maxClanNameLength = 15
	#Numero maximo de caracteres na tag do clan
	# Default: 5
	# Range: 1 ~ 10
	maxClanTagLength = 5
	#Minutos de cooldown de freekill (matar o mesmo inimigo varias vezes)
	# Default: 60
	# Range: 1 ~ 1440
	freeKillCooldownMinutes = 60
	#Maximo de kills no mesmo inimigo antes do cooldown
	# Default: 3
	# Range: 1 ~ 10
	freeKillMaxKills = 3
	#Nivel maximo do clan
	# Default: 10
	# Range: 1 ~ 50
	maxClanLevel = 10
	#Requisitos por nivel (indice = nivel-1): formato 'xp:item1,count1;item2,count2' (xp = niveis de XP do jogador)
	clanLevelRequirements = ["50:8:2:2:minecraft:iron_ingot,10", "100:12:3:3:minecraft:gold_ingot,5;minecraft:diamond,2", "150:16:4:4:minecraft:diamond,5;minecraft:emerald,3", "200:20:5:5:minecraft:netherite_ingot,1;minecraft:diamond,10", "300:25:6:6:minecraft:netherite_ingot,2;minecraft:emerald,10", "400:30:7:7:minecraft:netherite_ingot,3;minecraft:diamond,20", "500:35:8:8:minecraft:netherite_ingot,5;minecraft:emerald,20", "600:40:9:9:minecraft:netherite_ingot,8;minecraft:diamond,30", "750:45:10:10:minecraft:netherite_ingot,10;minecraft:emerald,30", "1000:50:12:12:minecraft:netherite_ingot,15;minecraft:diamond,50;minecraft:emerald,50"]`,
      "files": [
        { "path": "config/InfinityNexusEssentials/clan.toml", "description": "Configuração do módulo de clãs." },
        { "path": "config/InfinityNexusEssentials/clans/<clã>.json", "description": "Um arquivo por clã: nome, tag, cor, dono, membros, oficiais, convites, nível, XP, home, PvP e contadores de abate." }
      ]
    },
    {
      "key": "rank",
      "name": "Rank",
      "category": "Social e Recompensas",
      "icon": "fas fa-medal",
      "desc": "Cargos, ranks, progressões e tags por jogador, exibidos no chat, no TAB e no nome acima da cabeça.",
      "summary": [
        "O módulo Rank reúne quatro sistemas por jogador: cargos (com bases e permissões), ranks por tipo e nível, progressões e tags livres de prefixo/sufixo.",
        "Tudo é combinado em um único formato de nome (nameFormat) aplicado ao nome customizado, ao prefixo/sufixo de time do scoreboard e ao TAB.",
        "Os dados ficam em ranks/players.json, e as definições de cada sistema ficam em ranks/ranks.json, ranks/cargos.json e ranks/progressoes.json."
      ],
      "details": [
        {
          "title": "Como o nome é montado",
          "icon": "fas fa-i-cursor",
          "text": "O formato vem de nameFormat e aceita as tags %cargos% (prefixo do cargo de maior peso), %progression%, %prefixes%, %clanTag% (tag do módulo Clan, entre colchetes), %playerName%, %ranks% e %suffixes%. Espaços extras são colapsados. O prefixo e o sufixo do time são a parte do formato antes e depois do nome do jogador. Jogadores sem entrada em players.json recebem o nome padrão usando defaultCargo + defaultProgressionPrefix + tag do clã + nome."
        },
        {
          "title": "Cargos",
          "icon": "fas fa-user-tag",
          "text": "Os cargos ficam em ranks/cargos.json e são administrados por /cargo. O arquivo aceita o formato antigo (nome → prefixo) e o novo (objeto com prefix, parents/bases/base e permissions). O peso de cada cargo é a posição no JSON: o primeiro listado tem o maior peso, e é o prefixo dele que aparece em %cargos%. Nomes são normalizados para minúsculas. Se um jogador ficar sem nenhum cargo, o cargo \"membro\" (constante interna) é reaplicado automaticamente. Qualquer alteração regrava o arquivo inteiro no formato novo."
        },
        {
          "title": "Cargos padrão",
          "icon": "fas fa-list",
          "text": "O cargos.json gerado já vem com 23 cargos usando glifos customizados como prefixo. Você pode renomear, reordenar (reordenar muda o peso), adicionar ou remover livremente:",
          "list": [
            "Staff: diretor, developer, moderador, admin, builder, ajudante.",
            "Premium/assinaturas: premium, vipcosmos, vipinfinity, vipnexus, vipplus, vip.",
            "Criadores e comunidade: twitch, youtube, tiktok, symmbatbr, magnata, booster, parceiro.",
            "Temporadas e padrão: season1, season2, season3, membro."
          ]
        },
        {
          "title": "Bases e permissões de cargo",
          "icon": "fas fa-sitemap",
          "text": "Um cargo pode herdar de outros cargos (bases/parents) e possuir permissões próprias. A checagem de permissão percorre recursivamente as bases, impedindo ciclos. Nomes e permissões são comparados em minúsculas. Use /cargo base add|remove|list e /cargo permission add|remove|list para editar, e /cargo check <jogador> <permissao> para testar. Permissões de cargo são consideradas junto dos nós internos (PermissionNodes) e dos nós de kits na sugestão de comandos."
        },
        {
          "title": "Ranks por tipo e nível",
          "icon": "fas fa-medal",
          "text": "Os ranks ficam em ranks/ranks.json no formato {tipo: {nivel: prefixo}}. O comando usa tipo_nivel, por exemplo /rank set Steve diamante_1. Os ranks padrão são platinum (nível 1), diamante (1 a 5), ouro (1 a 5), ferro (1 a 5) e cobre (1 a 5). /rank info e /rank check mostram o prefixo do seu rank atual; /rank clear remove o rank do jogador."
        },
        {
          "title": "Comportamento do diamante",
          "icon": "fas fa-circle-info",
          "text": "O /rank list e a sugestão do /rank set escondem os níveis 2 a 5 do tipo diamante (só diamante_1 aparece), embora eles existam em ranks.json e possam ser definidos digitando o tipo_nivel na mão. É um comportamento herdado do sistema antigo, mantido por compatibilidade."
        },
        {
          "title": "Progressões",
          "icon": "fas fa-layer-group",
          "text": "As progressões ficam em ranks/progressoes.json dentro de validInputs, no formato chave numérica → prefixo. O /progression set <jogador> <progressao> usa exatamente a chave do JSON, e a sugestão lista todas as chaves. /progression list mostra chave e prefixo; /progression clear zera a progressão do jogador."
        },
        {
          "title": "Tags de prefixo e sufixo",
          "icon": "fas fa-tag",
          "text": "/tag prefix add|remove <jogador> <texto> e /tag suffix add|remove <jogador> <texto> gravam prefixos/sufixos livres por jogador, e /tag prefix clear e /tag suffix clear apagam todos de uma vez. O texto aceita & como cor, que é convertido para §. Eles entram no nome pelos marcadores %prefixes% e %suffixes%."
        },
        {
          "title": "Persistência por jogador",
          "icon": "fas fa-database",
          "text": "ranks/players.json é um mapa UUID → PlayerRank com uuid, playerName, cargos[], prefixes[], suffixes[], rank e progression. No primeiro login de quem ainda não tem registro, o módulo cria a entrada com defaultCargo e defaultProgressionPrefix. rank e progression guardam o prefixo resolvido, não o nome do tipo."
        },
        {
          "title": "Times, chat e TAB",
          "icon": "fas fa-users-rectangle",
          "text": "O módulo aplica um time de scoreboard por jogador com o prefixo/sufixo calculados, atualiza o nome customizado (sempre visível) e refresca o TAB. Isso roda no login, respawn, morte, troca de dimensão e recarregamento da config do Rank ou do TAB. A cor do time usa sempre defaultColor (padrão §7), independentemente do rank."
        },
        {
          "title": "Integração e configurações não usadas",
          "icon": "fas fa-puzzle-piece",
          "text": "O módulo Clan fornece a tag exibida em %clanTag% e o módulo Tab consome o nome formatado para ordenação e exibição. Observação: defaultPrefix e defaultSuffix existem em rank.toml, mas o formatador atual não os utiliza — prefixo e sufixo vêm do nameFormat."
        }
      ],
      "commands": [
        { "command": "/cargo help", "description": "Mostra a ajuda de cargos conforme o nível de permissão.", "access": "Admin (OP 2)" },
        { "command": "/cargo add <jogador> <cargo>", "description": "Adiciona um cargo ao jogador.", "access": "Admin (OP 2)" },
        { "command": "/cargo remove <jogador> <cargo>", "description": "Remove um cargo do jogador (reaplica o padrão se ficar sem nenhum).", "access": "Admin (OP 2)" },
        { "command": "/cargo list", "description": "Lista todos os cargos e seus prefixos.", "access": "Admin (OP 2)" },
        { "command": "/cargo info <cargo>", "description": "Mostra prefixo, peso, bases e permissões do cargo.", "access": "Admin (OP 2)" },
        { "command": "/cargo permission add <cargo> <permissao>", "description": "Adiciona uma permissão a um cargo.", "access": "Admin (OP 2)" },
        { "command": "/cargo permission remove <cargo> <permissao>", "description": "Remove uma permissão de um cargo.", "access": "Admin (OP 2)" },
        { "command": "/cargo permission list <cargo>", "description": "Lista as permissões de um cargo.", "access": "Admin (OP 2)" },
        { "command": "/cargo base add <cargo> <base>", "description": "Faz o cargo herdar de outro cargo (evita ciclos).", "access": "Admin (OP 2)" },
        { "command": "/cargo base remove <cargo> <base>", "description": "Remove uma base do cargo.", "access": "Admin (OP 2)" },
        { "command": "/cargo base list <cargo>", "description": "Lista as bases de um cargo.", "access": "Admin (OP 2)" },
        { "command": "/cargo check <jogador> <permissao>", "description": "Verifica se o jogador tem a permissão via cargos.", "access": "Admin (OP 2)" },
        { "command": "/rank info", "description": "Mostra o prefixo do seu rank atual.", "access": "Jogador" },
        { "command": "/rank check", "description": "Alias de /rank info.", "access": "Jogador" },
        { "command": "/rank help", "description": "Mostra a ajuda de ranks.", "access": "Jogador" },
        { "command": "/rank set <jogador> <tipo_nivel>", "description": "Define o rank do jogador (ex.: diamante_1).", "access": "Admin (OP 2)" },
        { "command": "/rank clear <jogador>", "description": "Limpa o rank do jogador.", "access": "Admin (OP 2)" },
        { "command": "/rank list", "description": "Lista os ranks disponíveis (oculta diamante 2 a 5).", "access": "Admin (OP 2)" },
        { "command": "/progression help", "description": "Mostra a ajuda de progressões.", "access": "Admin (OP 2)" },
        { "command": "/progression set <jogador> <progressao>", "description": "Define a progressão do jogador pela chave.", "access": "Admin (OP 2)" },
        { "command": "/progression clear <jogador>", "description": "Limpa a progressão do jogador.", "access": "Admin (OP 2)" },
        { "command": "/progression list", "description": "Lista as progressões disponíveis e seus prefixos.", "access": "Admin (OP 2)" },
        { "command": "/tag help", "description": "Mostra a ajuda de tags.", "access": "Admin (OP 2)" },
        { "command": "/tag prefix add <jogador> <prefixo>", "description": "Adiciona um prefixo livre ao jogador.", "access": "Admin (OP 2)" },
        { "command": "/tag prefix remove <jogador> <prefixo>", "description": "Remove um prefixo livre do jogador.", "access": "Admin (OP 2)" },
        { "command": "/tag prefix clear <jogador>", "description": "Remove todos os prefixos do jogador.", "access": "Admin (OP 2)" },
        { "command": "/tag suffix add <jogador> <sufixo>", "description": "Adiciona um sufixo livre ao jogador.", "access": "Admin (OP 2)" },
        { "command": "/tag suffix remove <jogador> <sufixo>", "description": "Remove um sufixo livre do jogador.", "access": "Admin (OP 2)" },
        { "command": "/tag suffix clear <jogador>", "description": "Remove todos os sufixos do jogador.", "access": "Admin (OP 2)" }
      ],
      "configFile": "config/InfinityNexusEssentials/rank.toml",
      "config": [
        { "key": "rank.enabled", "default": "true", "description": "Ativa ou desativa o módulo Rank." },
        { "key": "rank.defaultPrefix", "default": "§f", "description": "Presente na config, mas não usado pelo formatador atual." },
        { "key": "rank.defaultSuffix", "default": "(vazio)", "description": "Presente na config, mas não usado pelo formatador atual." },
        { "key": "rank.defaultColor", "default": "§7", "description": "Cor aplicada ao time do scoreboard." },
        { "key": "rank.defaultCargo", "default": "§f𓃙§r", "description": "Cargo/prefixo inicial dado no primeiro login." },
        { "key": "rank.defaultProgressionPrefix", "default": "§f𓆉§r", "description": "Progressão inicial dada no primeiro login." },
        { "key": "rank.nameFormat", "default": "%cargos%%progression%%prefixes%%clanTag%%playerName%%ranks%%suffixes%", "description": "Ordem das tags no nome; pode ser reordenado livremente." }
      ],
      "configCode": `[rank]
	#Habilitar o modulo de Rank
	enabled = true
	#Prefixo padrao para jogadores sem rank (nao usado pelo formatador atual)
	defaultPrefix = "§f"
	#Sufixo padrao para jogadores sem rank (nao usado pelo formatador atual)
	defaultSuffix = ""
	#Cor padrao para jogadores sem rank (codigo de formatacao Minecraft)
	defaultColor = "§7"
	#Cargo padrao para jogadores sem rank
	defaultCargo = "§f𓃙§r"
	#Prefixo de progressao padrao para jogadores sem rank
	defaultProgressionPrefix = "§f𓆉§r"
	#Formato do nome do jogador. Tags disponiveis: %cargos%%progression%%prefixes%%clanTag%%playerName%%ranks%%suffixes%
	nameFormat = "%cargos%%progression%%prefixes%%clanTag%%playerName%%ranks%%suffixes%"`,
      "files": [
        { "path": "config/InfinityNexusEssentials/rank.toml", "description": "Configuração do módulo (seção [rank])." },
        { "path": "config/InfinityNexusEssentials/ranks/players.json", "description": "Dados por jogador: cargos, prefixes, suffixes, rank e progression." },
        { "path": "config/InfinityNexusEssentials/ranks/ranks.json", "description": "Definições de rank: {tipo: {nivel: prefixo}}." },
        { "path": "config/InfinityNexusEssentials/ranks/cargos.json", "description": "Definições de cargos: aceita nome→prefixo ou objeto com prefix, bases e permissions." },
        { "path": "config/InfinityNexusEssentials/ranks/progressoes.json", "description": "Progressões em validInputs: chave numérica → prefixo." }
      ]
    },
    {
      "key": "vote",
      "name": "Vote",
      "category": "Social e Recompensas",
      "icon": "fas fa-check-to-slot",
      "desc": "Servidor Votifier v1 integrado, com coins, comandos e recompensas especiais por marcos de votos.",
      "summary": [
        "O módulo Vote sobe um servidor Votifier v1 (TCP + RSA) na porta configurada para receber os votos enviados pelos sites de votação.",
        "Cada voto é contado por jogador em votes.json e, se o jogador estiver online, recebe coins do módulo Economy, comandos de recompensa e bônus especiais por marcos.",
        "Os jogadores usam /vote sites e /vote top; a administração usa /vote-admin info <jogador>."
      ],
      "details": [
        {
          "title": "Servidor Votifier v1",
          "icon": "fas fa-server",
          "text": "Ao iniciar o servidor (se voteModuleEnabled estiver ativo), o módulo abre um ServerSocket na votePort e aceita conexões TCP. Para cada cliente, envia a linha VOTIFIER 1.9, lê exatamente 256 bytes criptografados, descriptografa com RSA/ECB/PKCS1Padding, interpreta o payload e responde OK. Há timeout de 30 segundos por conexão e as threads são daemon, então não seguram o processo no shutdown."
        },
        {
          "title": "Formato da mensagem",
          "icon": "fas fa-file-lines",
          "text": "O texto descriptografado é dividido por linhas e precisa ter ao menos 5 partes, com a primeira igual a VOTE. A ordem é: VOTE, nome do serviço, nome do jogador, endereço, timestamp e (opcional) desafio. O timestamp enviado é ignorado e o módulo registra o horário local do recebimento. Nulos são removidos antes da leitura."
        },
        {
          "title": "Chaves RSA",
          "icon": "fas fa-key",
          "text": "Se publicKey e privateKey estiverem preenchidas com chaves Base64 válidas (X.509 e PKCS8), elas são usadas. Se apenas a pública estiver configurada, o módulo sobe mas não consegue descriptografar, e os votos não são processados. Se ambas estiverem vazias, um par RSA de 2048 bits é gerado no início e a chave pública aparece no log — porém esse par NÃO é salvo e muda a cada reinício. Para uso real, configure as duas chaves no vote.toml."
        },
        {
          "title": "Recompensas por voto",
          "icon": "fas fa-gift",
          "text": "Quando o jogador do voto está online, o módulo soma o voto, paga rewardAmount coins via Economy, executa cada linha de rewardCommands trocando {player} pelo nome e envia a mensagem de agradecimento se enableRewardMessage estiver ativo. Os comandos rodam pelo console do servidor, com permissão total."
        },
        {
          "title": "Recompensas especiais",
          "icon": "fas fa-trophy",
          "text": "specialRewards usa o formato quantidade:comando1,comando2,.... A regra dispara somente quando o total de votos do jogador é exatamente igual à quantidade configurada (não é >=), então cada marco é entregue uma única vez. Os padrões são 10, 50 e 100 votos. Ao atingir, o jogador também recebe uma mensagem de parabéns."
        },
        {
          "title": "Voto com jogador offline",
          "icon": "fas fa-user-slash",
          "text": "Se o jogador do voto não estiver online, o voto ainda é contado em votes.json, mas nenhuma recompensa é entregue: sem coins, sem rewardCommands, sem specialRewards e sem mensagem. Os bônus especiais também não são reavaliados depois; para não perder prêmios, o ideal é votar com o jogador online ou entregar manualmente."
        },
        {
          "title": "Contagem e ranking",
          "icon": "fas fa-ranking-star",
          "text": "votes.json guarda um mapa nome (sempre em minúsculas) → total de votos. /vote top mostra os 10 maiores totais em ordem decrescente. /vote-admin info <jogador> mostra o total do jogador e exige operador nível 3."
        },
        {
          "title": "Sites de votação",
          "icon": "fas fa-link",
          "text": "/vote sites lista os links configurados em votingSites, numerados. O comando exige um jogador (não funciona pelo console). Se a lista estiver vazia, avisa que nenhum site foi configurado."
        },
        {
          "title": "Observações",
          "icon": "fas fa-circle-info",
          "text": "A chave debugMode existe no arquivo de config mas não é usada pelo código atual. O arquivo votes.json é criado no primeiro voto recebido. A porta 8192 é a padrão do Votifier, mas pode ser trocada livremente (1 a 65535)."
        }
      ],
      "commands": [
        { "command": "/vote sites", "description": "Lista os sites de votação configurados.", "access": "Jogador" },
        { "command": "/vote top", "description": "Mostra o Top 10 de jogadores por votos.", "access": "Jogador" },
        { "command": "/vote help", "description": "Mostra a ajuda do módulo de votos.", "access": "Jogador" },
        { "command": "/vote-admin info <jogador>", "description": "Mostra o total de votos de um jogador.", "access": "Admin (OP 3)" }
      ],
      "configFile": "config/InfinityNexusEssentials/vote.toml",
      "config": [
        { "key": "voteModuleEnabled", "default": "true", "description": "Ativa ou desativa o módulo e o servidor de votos." },
        { "key": "votePort", "default": "8192", "description": "Porta TCP do Votifier (1 a 65535)." },
        { "key": "debugMode", "default": "true", "description": "Presente na config, mas não usado pelo código atual." },
        { "key": "publicKey", "default": "(vazio)", "description": "Chave pública RSA em Base64 (deixe vazio para gerar no início)." },
        { "key": "privateKey", "default": "(vazio)", "description": "Chave privada RSA em Base64 (necessária para descriptografar)." },
        { "key": "rewardAmount", "default": "100", "description": "Coins dados por voto (0 a 10000)." },
        { "key": "enableRewardMessage", "default": "true", "description": "Mostra a mensagem de agradecimento ao jogador." },
        { "key": "rewardCommands", "default": "2 comandos", "description": "Comandos executados por voto; use {player}." },
        { "key": "specialRewards", "default": "3 marcos", "description": "Marcos no formato quantidade:comando1,comando2,..." },
        { "key": "votingSites", "default": "3 links", "description": "Links exibidos em /vote sites." }
      ],
      "configCode": `["Configuracoes do Modulo de Votos"."Configuracoes do Servidor"]
	#Habilita ou desabilita o modulo de votos
	voteModuleEnabled = true
	#Porta para o servidor de votos (padrao: 8192)
	# Default: 8192
	# Range: 1 ~ 65535
	votePort = 8192
	#Habilita o modo de depuracao para logs detalhados
	debugMode = true
	#Chave publica RSA para autenticacao com sites de votacao (deixe vazio para gerar automaticamente)
	publicKey = ""
	#Chave privada RSA correspondente (requerida se publicKey estiver configurada, deixe vazio para gerar automaticamente)
	privateKey = ""

	["Configuracoes do Modulo de Votos"."Configuracoes de Recompensas"]
	#Quantidade de moedas/recompensa por voto
	# Default: 100
	# Range: 0 ~ 10000
	rewardAmount = 100
	#Mostrar mensagem de recompensa ao jogador
	enableRewardMessage = true
	#Lista de comandos a serem executados como recompensa pelo voto (use {player} para o nome do jogador)
	rewardCommands = ["give {player} diamond 1", "effect give {player} speed 600 1"]
	#Lista de recompensas especiais baseadas na quantidade total de votos do jogador (formato: quantidade:comando1,comando2,...)
	specialRewards = ["10:give {player} diamond 2,effect give {player} haste 600 1", "50:give {player} emerald 1,eco add {player} 1000", "100:give {player} netherite_ingot 1,spawnpoint {player}"]

	["Configuracoes do Modulo de Votos"."Configuracoes dos Sites de Votacao"]
	#Lista de sites de votacao para exibir no comando /vote sites
	votingSites = ["https://minecraftservers.org/vote/example-server", "https://topg.org/minecraft-servers/server-12345", "https://mcserver-list.com/server/example"]`,
      "files": [
        { "path": "config/InfinityNexusEssentials/vote.toml", "description": "Configuração do módulo (servidor, recompensas e sites)." },
        { "path": "config/InfinityNexusEssentials/votes.json", "description": "Mapa nome (minúsculo) → total de votos; criado no primeiro voto." }
      ]
    },
    {
      "key": "vip",
      "name": "VIP",
      "category": "Social e Recompensas",
      "icon": "fas fa-crown",
      "desc": "Tipos de VIP com validade, comandos de ativação/desativação e anúncio no chat.",
      "summary": [
        "O módulo VIP cadastra tipos de VIP em vip/vips.json e atribui esses tipos aos jogadores com data de expiração em vip/players.json.",
        "Cada VIP define comandos de ativação, comandos de desativação e linhas de anúncio. Ao ativar, os comandos rodam pelo console e o anúncio é enviado a todos; ao remover ou expirar, os comandos de desativação rodam.",
        "Os benefícios reais (cargo, permissões, warps etc.) vêm dos comandos configurados em cada VIP — por exemplo cargo add vip ou permission set."
      ],
      "details": [
        {
          "title": "Como funciona",
          "icon": "fas fa-crown",
          "text": "Há dois arquivos: vip/vips.json define os tipos de VIP (nome interno → dados) e vip/players.json guarda quais VIPs cada jogador possui e até quando. O módulo não aplica prefixo/sufixo automaticamente no chat/TAB: o visual e os poderes vêm dos comandos de ativação que você cadastrar em cada VIP."
        },
        {
          "title": "Definindo um VIP (vips.json)",
          "icon": "fas fa-file-code",
          "text": "Cada entrada tem displayName, prefix, suffix, activationCommands, deactivationCommands e chatAnnouncements. Nos comandos e anúncios, %player% é trocado pelo nome do jogador e %prefix% pelo prefixo do VIP. O arquivo não é criado automaticamente: se não existir, não haverá VIPs disponíveis. O pacote padrão traz os VIPs \"vip\" e \"vipplus\"."
        },
        {
          "title": "Campos não usados",
          "icon": "fas fa-circle-info",
          "text": "displayName e suffix são carregados mas não são usados em nenhum lugar do código atual. Apenas prefix aparece, e somente dentro das linhas de chatAnnouncements via %prefix%. Para o VIP mudar o nome/tag do jogador, use um cargo no comando de ativação."
        },
        {
          "title": "Atribuindo e removendo VIPs",
          "icon": "fas fa-user-plus",
          "text": "/vip add <vip> <jogador> <dias> define a expiração como hoje + dias. Se o jogador já tiver esse mesmo VIP, o tempo é estendido em vez de reiniciado. /vip remove <vip> <jogador> executa os comandos de desativação e apaga o VIP. Os dados são indexados pelo nome do jogador (não pelo UUID) e diferenciam maiúsculas de minúsculas."
        },
        {
          "title": "Adicionando e removendo tempo",
          "icon": "fas fa-hourglass-half",
          "text": "/vipTime add <vip> <jogador> <dias> soma dias à expiração. /vipTime remove <vip> <jogador> <dias> subtrai dias, mas se o resultado cair no passado a expiração é ajustada para amanhã (hoje + 1 dia), nunca para hoje. Dias é sempre inteiro maior ou igual a 1."
        },
        {
          "title": "Ativação, desativação e anúncio",
          "icon": "fas fa-bullhorn",
          "text": "Ao ativar, cada activationCommands é executado pelo console com %player% substituído. Em seguida, cada linha de chatAnnouncements é transmitida a todos, trocando %player% e %prefix%. Ao remover ou expirar, os deactivationCommands rodam da mesma forma. Comandos inválidos ou sem permissão simplesmente falham no console."
        },
        {
          "title": "Expiração",
          "icon": "fas fa-calendar-xmark",
          "text": "As datas usam o formato ISO yyyy-MM-dd. Um VIP vence quando a data atual é posterior à data de expiração, então ele continua válido durante o próprio dia de expiração. A varredura de vencidos roda no login de qualquer jogador e verifica todos os registros: executa a desativação, remove os VIPs vencidos e apaga do arquivo os jogadores que ficaram sem VIP ativo."
        },
        {
          "title": "Consultando VIPs",
          "icon": "fas fa-list",
          "text": "/vips ou /vip lista os seus VIPs ativos com os dias restantes. /vips <jogador> (operador nível 2) consulta os VIPs ativos de outro jogador. Se não houver nenhum ativo, o comando responde com erro."
        },
        {
          "title": "Exemplos padrão e integrações",
          "icon": "fas fa-puzzle-piece",
          "text": "O vips.json de exemplo concede o cargo \"vip\" e permissões como warp.vip, fly.use, teleport.instant e limites de home via activationCommands, removendo tudo na deactivationCommands. Isso depende do módulo Permissions (comando permission) e do /cargo do módulo Rank. O VIP \"vipplus\" segue o mesmo modelo com limites maiores."
        },
        {
          "title": "Limitações e comportamentos herdados",
          "icon": "fas fa-triangle-exclamation",
          "text": "Os comandos de administração (/vip add, /vip remove, /vipTime, /vips <jogador>) exigem que quem executa seja um jogador — não funcionam pelo console. Atribuir um VIP que não existe em vips.json grava a entrada em players.json, mas não roda comandos nem anúncio. O campo playerUUID existe no formato mas não é preenchido no fluxo normal."
        }
      ],
      "commands": [
        { "command": "/vips", "description": "Lista os seus VIPs ativos e os dias restantes.", "access": "Jogador" },
        { "command": "/vip", "description": "Alias de /vips: lista os seus VIPs ativos.", "access": "Jogador" },
        { "command": "/vip help", "description": "Mostra a ajuda do módulo VIP.", "access": "Jogador" },
        { "command": "/vips <jogador>", "description": "Lista os VIPs ativos de outro jogador.", "access": "Admin (OP 2)" },
        { "command": "/vip add <vip> <jogador> <dias>", "description": "Ativa um VIP por N dias (estende se já existir).", "access": "Admin (OP 2)" },
        { "command": "/vip remove <vip> <jogador>", "description": "Remove um VIP e executa a desativação.", "access": "Admin (OP 2)" },
        { "command": "/vipTime add <vip> <jogador> <dias>", "description": "Soma dias à expiração do VIP.", "access": "Admin (OP 2)" },
        { "command": "/vipTime remove <vip> <jogador> <dias>", "description": "Subtrai dias do VIP (mínimo amanhã).", "access": "Admin (OP 2)" }
      ],
      "configFile": "config/InfinityNexusEssentials/vips.toml",
      "config": [
        { "key": "vipsEnabled", "default": "true", "description": "Ativa ou desativa o módulo de VIPs." }
      ],
      "configCode": `[Vips]
	#Ativar ou desativar o modulo de vips
	vipsEnabled = true`,
      "files": [
        { "path": "config/InfinityNexusEssentials/vips.toml", "description": "Configuração do módulo (seção [Vips])." },
        { "path": "config/InfinityNexusEssentials/vip/vips.json", "description": "Definições dos VIPs: displayName, prefix, suffix, comandos e anúncios." },
        { "path": "config/InfinityNexusEssentials/vip/players.json", "description": "VIPs por jogador: vipName e expirationDate (ISO yyyy-MM-dd)." }
      ]
    },
    {
      "key": "missoes",
      "name": "Missões",
      "category": "Social e Recompensas",
      "icon": "fas fa-scroll",
      "desc": "Missões automáticas por jogador com objetivos, prazo, recompensa em comando e estatísticas.",
      "summary": [
        "O módulo Missões atribui automaticamente uma missão por hora a todos os jogadores online e acompanha o progresso de 15 tipos de objetivo: pescar, quebrar, minerar, plantar, craftar, coletar, fundir, matar, domar, reproduzir, encantar, comer, andar, explorar e construir.",
        "Cada missão tem quantidade, alvo opcional, prazo e uma recompensa configurada como comando (por padrão coins do módulo Economy). Ao completar, o comando é executado e o jogador é avisado.",
        "As definições de cada tipo ficam em missions/config.json e as regras gerais em events.toml; o progresso de cada jogador é salvo em missions/player_missions/<jogador>.json."
      ],
      "details": [
        {
          "title": "Como funciona",
          "icon": "fas fa-scroll",
          "text": "A cada hora, um timer global tenta atribuir uma missão aleatória a todos os jogadores online (a primeira atribuição acontece logo no início do servidor). Cada jogador pode ter no máximo 5 missões ativas; ao atingir o limite, a nova atribuição é recusada. O jogador recebe uma mensagem com tipo, alvo, quantidade, recompensa, mundo e prazo, e pode conferir tudo em /missoes."
        },
        {
          "title": "Tipos de missão e como o progresso é detectado",
          "icon": "fas fa-list-check",
          "text": "Os 15 tipos são fixos no código; o que você configura é a quantidade, o alvo, o prazo e os textos. Cada tipo escuta um evento do servidor:",
          "list": [
            "FISHING — conta cada peixe pescado (ItemFishedEvent), filtrando o item alvo.",
            "BLOCK_BREAK — conta cada bloco quebrado, filtrando o bloco alvo.",
            "MINING — usa o mesmo evento de quebra, filtrando o minério alvo.",
            "FARMING — conta a colheita de CropBlock ou NetherWart ao quebrar.",
            "CRAFTING — soma a quantidade do item craftado.",
            "SMELTING — soma a quantidade retirada do forno.",
            "COLLECTING — soma a quantidade do item pego no chão.",
            "KILLING — conta mortes causadas pelo jogador, filtrando o tipo da entidade (suicídio não conta).",
            "TAMING — conta animais domados, filtrando o tipo.",
            "BREEDING — conta filhotes gerados por cruzamento do jogador.",
            "ENCHANTING — conta qualquer item encantado.",
            "EATING — conta alimentos consumidos (itens com componente FOOD).",
            "WALKING — acumula distância 2D (X/Z, ignora Y) a cada tick.",
            "EXPLORING — conta cada bioma único visitado pelo jogador.",
            "BUILDING — conta cada bloco colocado (o alvo configurado não é verificado)."
          ]
        },
        {
          "title": "Configuração dos tipos (missions/config.json)",
          "icon": "fas fa-file-code",
          "text": "O arquivo é criado automaticamente se não existir. missionTypes é um mapa tipo → objeto com descriptionTemplate, minQuantity, maxQuantity, minDurationMinutes, maxDurationMinutes, minReward, maxReward e targets. {quantity} no template é trocado pela quantidade sorteada. targets é uma lista de IDs; para blocos/colheita/mineração usa bloco, para craft/coleta/fundição/pesca/comida usa item, e para matar/domar/reproduzir usa entidade. A comparação é por substring do ID de registro."
        },
        {
          "title": "Geração da missão",
          "icon": "fas fa-dice",
          "text": "O tipo é sorteado uniformemente entre os 15. Em seguida são sorteados quantidade e duração dentro do min/max do tipo, um alvo aleatório da lista e a recompensa. A missão recebe um id tipo_timestamp, descrição, contagem alvo, comando de recompensa e duração. Se um tipo não existir no config.json, a missão ainda pode ser sorteada: quantidade 1, duração 60 min, sem alvo e descrição genérica."
        },
        {
          "title": "Alvos e recompensas do config.json não controlam a recompensa",
          "icon": "fas fa-circle-info",
          "text": "Os campos minReward e maxReward dentro de missionTypes são carregados mas não são usados: o valor real da recompensa vem sempre de minReward, maxReward e rewardPercentages do events.toml. Além disso, uma missão repetida só progride enquanto o alvo sorteado bater com o evento; quebrar/craftar/coletar outro item não conta."
        },
        {
          "title": "Anti-farm de blocos colocados",
          "icon": "fas fa-shield-halved",
          "text": "Blocos colocados por jogadores ficam registrados em memória enquanto houver missão de BUILDING, BLOCK_BREAK, MINING ou FARMING compatível. Se alguém quebrar um bloco que havia colocado, a quebra não conta progresso (block break, mineração e colheita). Esse registro não é salvo: reinícios do servidor limpam a proteção."
        },
        {
          "title": "Expiração e missões ignoradas",
          "icon": "fas fa-hourglass-end",
          "text": "A expiração é verificada a cada tick do jogador. Missões vencidas saem da lista ativa, o jogador recebe o aviso \"Missao expirada\" e o id da missão é guardado em ignoredMissions, usado apenas para estatísticas."
        },
        {
          "title": "Recompensa e comandos",
          "icon": "fas fa-gift",
          "text": "No events.toml, rewardCommand define o comando executado ao completar (padrão /coin-admin add @p {amount}). Na criação, {amount} é substituído pelo valor sorteado; na conclusão, {player} e @p viram o nome do jogador. Comandos antigos salvos como /cash add ou /cash-admin add são convertidos para o formato novo, então missões antigas continuam pagando."
        },
        {
          "title": "Distribuição das recompensas",
          "icon": "fas fa-percent",
          "text": "O valor é sorteado entre minReward e maxReward. Se rewardPercentages estiver vazio, o sorteio é uniforme. Caso contrário, a lista define a probabilidade de cada faixa de valores, dividindo o intervalo em partes iguais (uma lista [25,30,45] soma 100; se a soma não for 100 o módulo normaliza proporcionalmente e registra um aviso)."
        },
        {
          "title": "Caminhada e exploração",
          "icon": "fas fa-person-walking",
          "text": "WALKING ignora os primeiros 5 segundos após a missão ser atribuída e só conta deslocamentos entre 1 e 1000 blocos por tick (para ignorar teleportes), acumulando frações de bloco. EXPLORING conta cada bioma único visitado; esse conjunto é mantido em memória e não é salvo, então biomas já visitados voltam a contar após reiniciar o servidor. Ele é limpo se a mapa passar de 2000 jogadores."
        },
        {
          "title": "Persistência e estatísticas",
          "icon": "fas fa-database",
          "text": "O progresso fica em missions/player_missions/<nome do jogador>.json com playerUUID, playerName, activeMissions, completedMissionsByType e ignoredMissions. Salvamentos normais são limitados a um a cada 30 segundos por jogador; atribuir, completar, deslogar e parar o servidor forçam o salvamento. /missoes estatisticas mostra completadas, ignoradas e taxa de conclusão; /missoes estatisticas-globais mostra totais em memória (jogadores, completadas e ignoradas)."
        },
        {
          "title": "Integrações e observações",
          "icon": "fas fa-puzzle-piece",
          "text": "As recompensas costumam usar o módulo Economy via /coin-admin. Se o bridge do Discord estiver ativo e discordMissionMessagesEnabled estiver ligado, receber e completar missão são anunciados no Discord. A ajuda lista os comandos como /missaos (grafia errada no texto), mas o comando real é /missoes. As estatísticas globais usam o jogador da fonte e podem falhar se executadas pelo console."
        }
      ],
      "commands": [
        { "command": "/missoes", "description": "Lista as missões ativas com progresso, objetivo, recompensa e tempo restante.", "access": "Jogador" },
        { "command": "/missoes help", "description": "Mostra a ajuda do módulo de missões.", "access": "Jogador" },
        { "command": "/missoes estatisticas", "description": "Mostra suas missões completadas, ignoradas e taxa de conclusão.", "access": "Jogador" },
        { "command": "/missoes estatisticas-globais", "description": "Mostra jogadores participantes, completadas e ignoradas no total.", "access": "Jogador" },
        { "command": "/missoes-admin atribuir-aleatoria <jogador>", "description": "Atribui uma missão aleatória na hora ao jogador.", "access": "Admin (OP 3)" },
        { "command": "/missoes-admin listar-missoes", "description": "Informa que as missões são geradas dinamicamente pelo config.json.", "access": "Admin (OP 3)" }
      ],
      "configFile": "config/InfinityNexusEssentials/events.toml",
      "config": [
        { "key": "enabled", "default": "true", "description": "Ativa ou desativa o módulo de missões." },
        { "key": "discordMissionMessagesEnabled", "default": "true", "description": "Envia anúncios de missão ao Discord (exige o bridge ativo)." },
        { "key": "rewardPercentages", "default": "[25, 30, 45]", "description": "Probabilidades das faixas de recompensa (soma ideal 100)." },
        { "key": "rewardCommand", "default": "/coin-admin add @p {amount}", "description": "Comando de recompensa; use {amount} e {player}." },
        { "key": "minReward", "default": "1", "description": "Valor mínimo sorteado da recompensa." },
        { "key": "maxReward", "default": "5", "description": "Valor máximo sorteado da recompensa." }
      ],
      "configCode": `["Configurações de Eventos e Missões"]
	#Habilitar o modulo de missoes e eventos
	enabled = true

	["Configurações de Eventos e Missões"."Mensagens de Missões no Discord"]
		#Habilitar o envio de mensagens de missões para o Discord
		discordMissionMessagesEnabled = true

	["Configurações de Eventos e Missões"."Configurações de Recompensas"]
		#Lista de porcentagens para distribuição de recompensas. A soma deve ser 100. Ex: [25, 30, 45]
		rewardPercentages = [25, 30, 45]
		#Comando executado ao completar uma missão.
		#Use {amount} para o valor sorteado e {player} para o jogador.
		#Ex: /coin-admin add @p {amount}
		rewardCommand = "/coin-admin add @p {amount}"
		#Valor mínimo da recompensa das missões
		# Default: 1
		# Range: > 0
		minReward = 1
		#Valor máximo da recompensa das missões
		# Default: 5
		# Range: > 0
		maxReward = 5`,
      "files": [
        { "path": "config/InfinityNexusEssentials/events.toml", "description": "Configuração do módulo (seção de eventos/missões e recompensas)." },
        { "path": "config/InfinityNexusEssentials/missions/config.json", "description": "Definições por tipo de missão: template, quantidades, duração, alvos e recompensa (não usada)." },
        { "path": "config/InfinityNexusEssentials/missions/player_missions/<jogador>.json", "description": "Missões ativas, contagem de completadas por tipo e ids ignorados de cada jogador." }
      ]
    },

    {
      "key": "protect",
      "name": "Protect",
      "category": "Administração e Construção",
      "icon": "fas fa-shield-halved",
      "desc": "Regiões 3D por mundo, com líderes, membros, flags de proteção, firewall de blocos e venda de terrenos.",
      "summary": [
        "O módulo Protect cria regiões 3D protegidas por mundo, com donos (líderes), administradores, membros e uma matriz de flags que controla construção, interação, ambiente natural, explosões, pistões, fluidos e mais.",
        "Além dos eventos do jogo, um firewall global intercepta toda mudança de bloco do servidor (inclusive fake players, máquinas e magias), usando autorizações temporárias e whitelist de processos.",
        "Os dados ficam em terrenos/ (um JSON por mundo, mais playersBlocks.json e land_sales.json), e a configuração em protection.toml.",
        "Terrenos podem ser vendidos e comprados com Cash ou Coins, e regiões especiais de servidor são autoregenerativas."
      ],
      "details": [
        {
          "title": "Como as regiões funcionam",
          "icon": "fas fa-shield-halved",
          "text": "Cada região tem nome único dentro do mundo, limite mínimo/máximo (coordenadas X, Y e Z), líderes, administradores, membros e um mapa de flags. As regiões são consultadas por um índice de chunks, então uma posição pode casar com várias regiões: vence a de maior priority (padrão 0). O mundo faz parte da identidade da região; regiões de mundos diferentes são independentes. Nomear a região é obrigatório e nomes repetidos no mesmo mundo são rejeitados."
        },
        {
          "title": "Criando regiões",
          "icon": "fas fa-crop-simple",
          "text": "Há três caminhos: /terreno (sem argumentos) protege uma área de 3x3 chunks centrada no jogador; /terreno pos1 e /terreno pos2 marcam dois blocos e /terreno proteger <nome> cria a região; e a varinha (/terreno wand, uma pá de ouro) marca pos1/pos2 com clique direito em blocos. Na criação por seleção, o Y é forçado de -64 até 320, e a área considerada é apenas o plano horizontal (largura x profundidade). Seções de chão/altura não são usadas no cálculo de custo."
        },
        {
          "title": "Limites de criação",
          "icon": "fas fa-ruler-combined",
          "text": "allowedWorlds restringe em quais dimensões regiões podem ser criadas (vazio = todas). maxRegionsPerPlayer limita quantas regiões o jogador pode criar (-1 = ilimitado). A criação é bloqueada se a nova área se sobrepõe à região de outro jogador (regiões onde você já é líder são ignoradas na checagem). A opção maxRegionSize existe no TOML mas não é usada pelo código atual."
        },
        {
          "title": "Blocos de proteção e custo",
          "icon": "fas fa-coins",
          "text": "Cada jogador começa com startBlocks blocos e gasta um bloco por bloco de área (largura x profundidade). Ao acabar, /terreno proteger e /terreno redefinir oferecem comprar os blocos faltantes: o custo é calculado com protectionCostPerBlock e inflação (protectionInflationPerBlock por bloco já possuído, limitada por protectionInflationMaxMultiplier). O chat mostra [ CONFIRMAR ] e [ CANCELAR ]; a confirmação expira em 60 segundos (/terreno confirmar e /terreno cancelar-compra). Também dá para comprar direto com /terreno blocos comprar <quantidade>. O preço do próximo bloco aparece em /terreno blocos."
        },
        {
          "title": "Redefinir uma região",
          "icon": "fas fa-arrows-left-right",
          "text": "/terreno redefinir <nome> usa pos1/pos2 para mudar X e Z, mantendo o Y atual da região. Apenas líder, administrador da região ou operador podem redefinir. Expandir consome a diferença de blocos (se faltar, oferece compra confirmável) e reduzir devolve a diferença. A nova área não pode se sobrepor à região de outro jogador. Nomes de regiões do mundo atual são sugeridos."
        },
        {
          "title": "Líderes, administradores e membros",
          "icon": "fas fa-users",
          "text": "Líder tem poder total (pode deletar, vender, redefinir e editar membros/flags). Administrador herda as permissões de jogador da região e conta como membro para build/interação. Membro pode construir, quebrar, interagir, abrir containers e usar itens conforme as checagens. Visitante só pode o que as flags permitirem. Atenção: /terreno adicionar-membro, /terreno adicionar-admin e /terreno remover estão quebrados nesta versão — o argumento é registrado como \"jogador\", mas o código procura \"player\", então sempre respondem \"Jogador nao encontrado!\"."
        },
        {
          "title": "Flags booleanas (29)",
          "icon": "fas fa-toggle-on",
          "text": "As flags controlam: build, break, interact, container, useItem, entityInteract, entityAttack, pvp, trample, explosions, pistons, mobGriefing, automation, fire, portals, mobDamage, fluids, fluidSources, naturalGrowth, naturalSpawn, leafDecay, grassSpread, plantDecay, snowForm, snowMelt, fallingBlocks, farmlandMoisture, sculkSpread e naturalBlockFormation. mobDamage e plantDecay são exclusivas de administrador (OP 3). Jogadores da região (membros) sempre podem construir/quebrar/interagir independentemente da flag."
        },
        {
          "title": "Flags de lista (6)",
          "icon": "fas fa-list-check",
          "text": "interagir, quebrar, colocar, interagirEntidades, atacarEntidades e usarItem são listas de IDs que liberam ações específicas mesmo com a flag mestre desligada. Aceitam curingas no padrão do IdUtils (ex.: minecraft:*_sign). Só administradores (OP 3) editam listas, via /terreno flag adicionar|remover <tipoFlag> <idItem>, sempre dentro da região. IDs são normalizados ao entrar. O modo TOML não edita listas de região."
        },
        {
          "title": "Menu visual de flags",
          "icon": "fas fa-table-cells",
          "text": "/terreno flags abre um baú de 5 linhas com um item por flag (encantado = ligada). Só líder da região ou OP 3 pode abrir e alternar. O menu cobre apenas as 29 flags booleanas, não as listas. Cada clique alterna e salva na hora; se a região for removida ou o jogador perder a permissão, o menu fecha. Existe também /terreno flag lista, que mostra todas as flags booleanas com descrição e valor, e as listas de itens."
        },
        {
          "title": "Firewall de blocos",
          "icon": "fas fa-fire-extinguisher",
          "text": "Com firewallEnabled, o ProtectionGuard intercepta toda mudança de bloco (place/break, mixins de tick de chunk, drops, explosões etc.), não só os eventos normais. Cada ação autorizada deixa um \"permit\" temporário com TTL firewallPermitTtlMs (150 ms). Se uma mudança não tem ator reconhecido e não cai em nenhuma regra natural, ela é bloqueada e registrada no log. firewallLogOnly apenas registra sem cancelar, e firewallAudit controla o log das mudanças bloqueadas."
        },
        {
          "title": "Mudanças naturais e classificação",
          "icon": "fas fa-leaf",
          "text": "O firewall classifica mudanças naturais: fluxo e fonte de fluidos, formação de blocos por lava+água, queda de folhas (leafDecay), queda de plantas (plantDecay), crescimento de plantas (naturalGrowth), espalhamento de grama/micélio/musgo (grassSpread), neve (snowForm/snowMelt), blocos que caem (fallingBlocks), sculk (sculkSpread), umidade de terra arada (farmlandMoisture), fogo (fire) e portais (portals). Cada uma é permitida pela flag correspondente. firewallAllowStateChanges libera mudanças de estado do mesmo bloco e firewallAllowLeafDecay libera folhas, ambos por padrão ligados. allowUnclassifiedNaturalChanges libera mudanças sem ator durante ticks naturais."
        },
        {
          "title": "Processos, fake players e automação",
          "icon": "fas fa-robot",
          "text": "allowedChangeCallers libera processos por classe/método (ex.: StarQuarryBlockEntity#mine ou prefixo com *) mesmo dentro de regiões; o valor \"caller\" aparece no log de bloqueio. allowNaturalBreaks permite quebras naturais sem ator feitas por threads do servidor. Fake players são detectados por isFakePlayer/connection/classe/nome e só automatizam na MESMA região em que estão, a menos que estejam em globallyAllowedFakePlayers ou que allowAllFakePlayers esteja ligado. Máquinas e automação em geral exigem a flag automation."
        },
        {
          "title": "Combate, mobs e ambiente",
          "icon": "fas fa-swords",
          "text": "PvP entre jogadores depende da flag pvp; dano por mobs dentro da região depende de mobDamage (padrão desligado = zona segura). Ataques a entidades dependem de entityAttack e das listas atacarEntidades. Spawn natural depende de naturalSpawn; mobGriefing controla creeper/enderman etc.; explosions, pistons, fluids, fluidSources, fire e portals têm flags próprias. Pisar em terra arada (trample) e uso de baldes também são interceptados."
        },
        {
          "title": "Proteção fora das regiões",
          "icon": "fas fa-border-all",
          "text": "protectOutsideRegions liga a proteção global fora de qualquer região (jogadores só interagem nas próprias regiões). protectOutsideRegionsWorlds limita isso a dimensões específicas (vazio = todos). Nesse modo, operadores nível 2, jogadores em bypass e fake players globalmente permitidos ficam isentos. Sem essa opção, fora das regiões tudo é livre."
        },
        {
          "title": "Venda e compra de terrenos",
          "icon": "fas fa-handshake",
          "text": "/terreno vender [valor] [cash|coin] coloca a região (onde você está) à venda; sem valor, o preço é área x landSaleCostPerBlock. Só líder (ou OP 3 para região de servidor) vende. /terreno comprar <valor> [moeda] exige estar dentro da região à venda, não ser o próprio líder, oferecer ao menos o preço e ter saldo; o valor pago vai para o vendedor. /terreno cancelar-venda cancela. allowCashPayment e allowCoinPayment habilitam cada moeda. Vendas ficam em land_sales.json."
        },
        {
          "title": "Regiões de servidor e autoregeneração",
          "icon": "fas fa-server",
          "text": "/terreno proteger-server <nome> (OP 2) cria uma região sem custo, liderada pelo UUID fixo \"SERVER\", marcada como autoregenerativa. Ao deletar uma região autoregenerativa que já teve venda, ela volta à venda com as condições originais em vez de ser apagada; sem venda original, é apagada de vez. Região de servidor também pode ser colocada à venda por OP 3."
        },
        {
          "title": "Administração de blocos e regiões",
          "icon": "fas fa-screwdriver-wrench",
          "text": "/terreno blocos adicionar <jogador> <quantidade> e /terreno regioes adicionar <jogador> <quantidade> dão blocos/regiões a um jogador (o nó exige OP 2 e a checagem interna pede nível 2). /terreno regioes venda lista as vendas ativas (exige OP 2). A abertura do help lista /terreno blocos remover e /terreno regioes remover, mas esses subcomandos não existem na árvore real."
        },
        {
          "title": "Bypass",
          "icon": "fas fa-user-shield",
          "text": "/terreno bypass (OP 3) liga/desliga o modo bypass, que ignora as permissões de região para quem está com ele ativo (a varinha ainda avisa e ignora). O estado fica só em memória e é perdido no restart. As posições pos1/pos2 e as compras pendentes também são apenas em memória."
        },
        {
          "title": "Persistência",
          "icon": "fas fa-database",
          "text": "As regiões ficam em terrenos/<mundo_com_:_trocado_por_>.json (ex.: terrenos/minecraft_overworld.json), num objeto com a lista regions. Cada região guarda name, min, max, leaders, admins, members, flags, world, priority, creationDate, flagsVersion, autoregen e originalSaleInfo. O mesmo diretório tem playersBlocks.json (mapa UUID → blocos, gastos, regions, regionsProtegidas) e land_sales.json (chave \"mundo/regiao\" → venda). Regiões com formato inválido são preservadas no arquivo para não perder dados."
        },
        {
          "title": "Valores padrão das flags",
          "icon": "fas fa-sliders",
          "text": "Novas regiões nascem com build, break, interact, container, pvp, explosions, pistons, automation, fire e portals desligados; fluidos, fontes de fluido e o ambiente natural (crescimento, spawn, folhas, grama, neve, blocos que caem, terra arada, sculk, formação) ligados; mobGriefing, trample e mobDamage desligados. Regiões antigas com flagsVersion 1 têm a flag fluids migrada para ligada uma única vez. As listas de itens começam vazias, exceto colocar, que copia defaultPlaceList."
        },
        {
          "title": "Nomes de comando e detalhes herdados",
          "icon": "fas fa-circle-info",
          "text": "O comando real é /terreno, mas várias mensagens antigas citam /proteger (ex.: depois de pegar a varinha). /terreno borda desenha a borda no Y do jogador, mesmo quando a seleção tem alturas diferentes. /terreno info e /terreno listar exigem estar dentro/participar de uma região. /terreno deletar devolve os blocos gastos (exceto regiões de servidor). Clicar com a pá de ouro sempre cancela a interação normal do bloco."
        }
      ],
      "commands": [
        { "command": "/terreno", "description": "Cria uma região rápida de 3x3 chunks ao redor do jogador.", "access": "Jogador" },
        { "command": "/terreno wand", "description": "Dá uma pá de ouro para marcar pos1/pos2 com clique direito.", "access": "Jogador" },
        { "command": "/terreno pos1", "description": "Define a primeira posição na localização atual.", "access": "Jogador" },
        { "command": "/terreno pos2", "description": "Define a segunda posição (precisa de pos1 e ser diferente).", "access": "Jogador" },
        { "command": "/terreno proteger <nome>", "description": "Cria uma região com a seleção pos1/pos2 (consome blocos).", "access": "Jogador" },
        { "command": "/terreno redefinir <nome>", "description": "Redefine X/Z de uma região usando pos1/pos2.", "access": "Líder/Admin da região ou OP" },
        { "command": "/terreno confirmar", "description": "Confirma a compra de blocos pendente (expira em 60 s).", "access": "Jogador" },
        { "command": "/terreno cancelar-compra", "description": "Cancela a compra de blocos pendente.", "access": "Jogador" },
        { "command": "/terreno info", "description": "Mostra dados da região em que você está (inclui flags).", "access": "Jogador" },
        { "command": "/terreno adicionar-membro <jogador>", "description": "Adiciona um membro (quebrado nesta versão: argumento não encontrado).", "access": "Líder da região" },
        { "command": "/terreno adicionar-admin <jogador>", "description": "Adiciona um administrador (quebrado nesta versão).", "access": "Líder da região" },
        { "command": "/terreno remover <jogador>", "description": "Remove jogador da região (quebrado nesta versão).", "access": "Líder da região" },
        { "command": "/terreno flag lista", "description": "Lista todas as flags com descrição e valor atual.", "access": "Jogador (na região)" },
        { "command": "/terreno flag <flag> [valor]", "description": "Mostra ou define uma flag booleana da região.", "access": "Líder da região ou OP 3" },
        { "command": "/terreno flag adicionar <tipoFlag> <idItem>", "description": "Adiciona um ID a uma flag de lista.", "access": "Admin (OP 3)" },
        { "command": "/terreno flag remover <tipoFlag> <idItem>", "description": "Remove um ID de uma flag de lista.", "access": "Admin (OP 3)" },
        { "command": "/terreno flags", "description": "Abre o menu visual de flags booleanas.", "access": "Líder da região ou OP 3" },
        { "command": "/terreno deletar <regiao>", "description": "Deleta uma região (devolve blocos; autoregen pode voltar à venda).", "access": "Líder da região" },
        { "command": "/terreno listar", "description": "Lista as regiões do jogador com botão de teleporte.", "access": "Jogador" },
        { "command": "/terreno borda", "description": "Mostra a borda da seleção ou da região atual.", "access": "Jogador" },
        { "command": "/terreno blocos", "description": "Mostra blocos totais, disponíveis, usados, preço e regiões.", "access": "Jogador" },
        { "command": "/terreno blocos comprar <quantidade>", "description": "Compra blocos de proteção com coins.", "access": "Jogador" },
        { "command": "/terreno blocos adicionar <jogador> <quantidade>", "description": "Dá blocos de proteção a um jogador.", "access": "Admin (OP 2)" },
        { "command": "/terreno regioes adicionar <jogador> <quantidade>", "description": "Aumenta o contador de regiões criadas de um jogador.", "access": "Admin (OP 2)" },
        { "command": "/terreno regioes venda", "description": "Lista as regiões à venda.", "access": "Admin (OP 2)" },
        { "command": "/terreno vender [valor] [cash|coin]", "description": "Coloca a região atual à venda (preço automático se omitido).", "access": "Líder da região ou OP 3 (server)" },
        { "command": "/terreno cancelar-venda", "description": "Cancela a venda da região atual.", "access": "Líder da região" },
        { "command": "/terreno proteger-server <nome>", "description": "Cria uma região de servidor autoregenerativa e sem custo.", "access": "Admin (OP 2)" },
        { "command": "/terreno comprar <valor> [cash|coin]", "description": "Compra a região à venda em que você está.", "access": "Jogador" },
        { "command": "/terreno bypass", "description": "Liga/desliga o bypass de proteção (só em memória).", "access": "Admin (OP 3)" },
        { "command": "/terreno help [pagina]", "description": "Mostra a ajuda do módulo Protect.", "access": "Jogador" }
      ],
      "configFile": "config/InfinityNexusEssentials/protection.toml",
      "config": [
        { "key": "enableProtection", "default": "true", "description": "Ativa ou desativa todo o módulo de proteção." },
        { "key": "maxRegionsPerPlayer", "default": "-1", "description": "Máximo de regiões por jogador (-1 = ilimitado)." },
        { "key": "maxRegionSize", "default": "1000000", "description": "Presente na config, mas não é usada pelo código atual." },
        { "key": "startBlocks", "default": "100", "description": "Blocos de proteção iniciais (-1 não é tratado como ilimitado)." },
        { "key": "protectionCostPerBlock", "default": "1.0", "description": "Custo base de proteção por bloco, em Coins." },
        { "key": "protectionInflationPerBlock", "default": "0.001", "description": "Inflação por bloco já possuído (0.001 = +0,1%)." },
        { "key": "protectionInflationMaxMultiplier", "default": "10.0", "description": "Multiplicador máximo do preço por bloco." },
        { "key": "landSaleCostPerBlock", "default": "10.0", "description": "Preço automático de venda por bloco, em Cash." },
        { "key": "allowCashPayment", "default": "true", "description": "Permite pagar terrenos em Cash." },
        { "key": "allowCoinPayment", "default": "true", "description": "Permite pagar terrenos em Coins." },
        { "key": "defaultBuildFlag", "default": "false", "description": "Valor inicial da flag build para novas regiões." },
        { "key": "defaultBreakFlag", "default": "false", "description": "Valor inicial da flag break para novas regiões." },
        { "key": "defaultInteractFlag", "default": "false", "description": "Valor inicial da flag interact." },
        { "key": "defaultContainerFlag", "default": "false", "description": "Valor inicial da flag container." },
        { "key": "defaultPVPFlag", "default": "false", "description": "Valor inicial da flag pvp." },
        { "key": "defaultPlaceList", "default": "[]", "description": "Blocos copiados para a lista colocar de cada nova região." },
        { "key": "defaultFluidFlowFlag", "default": "true", "description": "Valor inicial da flag fluids." },
        { "key": "defaultFluidSourceFlag", "default": "true", "description": "Valor inicial da flag fluidSources." },
        { "key": "defaultNaturalGrowthFlag", "default": "true", "description": "Valor inicial da flag naturalGrowth." },
        { "key": "defaultNaturalSpawnFlag", "default": "true", "description": "Valor inicial da flag naturalSpawn." },
        { "key": "defaultLeafDecayFlag", "default": "true", "description": "Valor inicial da flag leafDecay." },
        { "key": "defaultGrassSpreadFlag", "default": "true", "description": "Valor inicial da flag grassSpread." },
        { "key": "defaultPlantDecayFlag", "default": "true", "description": "Valor inicial da flag plantDecay." },
        { "key": "defaultSnowFormationFlag", "default": "true", "description": "Valor inicial da flag snowForm." },
        { "key": "defaultSnowMeltFlag", "default": "true", "description": "Valor inicial da flag snowMelt." },
        { "key": "defaultFallingBlocksFlag", "default": "true", "description": "Valor inicial da flag fallingBlocks." },
        { "key": "defaultFarmlandMoistureFlag", "default": "true", "description": "Valor inicial da flag farmlandMoisture." },
        { "key": "defaultSculkSpreadFlag", "default": "true", "description": "Valor inicial da flag sculkSpread." },
        { "key": "defaultNaturalBlockFormationFlag", "default": "true", "description": "Valor inicial da flag naturalBlockFormation." },
        { "key": "defaultMobGriefingFlag", "default": "false", "description": "Valor inicial da flag mobGriefing." },
        { "key": "defaultTrampleFlag", "default": "false", "description": "Valor inicial da flag trample." },
        { "key": "defaultMobDamageFlag", "default": "false", "description": "Valor inicial da flag mobDamage (zona segura)." },
        { "key": "protectOutsideRegions", "default": "false", "description": "Protege o mundo fora de qualquer região." },
        { "key": "protectOutsideRegionsWorlds", "default": "[]", "description": "Mundos onde a proteção fora das regiões vale (vazio = todos)." },
        { "key": "firewallEnabled", "default": "true", "description": "Intercepta toda mudança de bloco no servidor." },
        { "key": "firewallLogOnly", "default": "false", "description": "Só registra o que seria bloqueado, sem cancelar." },
        { "key": "firewallAllowStateChanges", "default": "true", "description": "Permite mudanças de estado do mesmo bloco." },
        { "key": "firewallAllowLeafDecay", "default": "true", "description": "Permite folhas/videiras sumirem naturalmente." },
        { "key": "firewallPermitTtlMs", "default": "150", "description": "Validade (ms) da autorização de mudança de bloco." },
        { "key": "firewallAudit", "default": "true", "description": "Loga no console as mudanças bloqueadas." },
        { "key": "allowedChangeCallers", "default": "[]", "description": "Processos liberados a alterar blocos em regiões." },
        { "key": "allowNaturalBreaks", "default": "false", "description": "Permite quebras naturais sem ator de threads do servidor." },
        { "key": "allowUnclassifiedNaturalChanges", "default": "true", "description": "Permite mudanças sem ator durante ticks naturais." },
        { "key": "allowAllFakePlayers", "default": "false", "description": "Qualquer fake player ignora as regras de região." },
        { "key": "globallyAllowedFakePlayers", "default": "[]", "description": "Fake players confiáveis por nome, UUID ou classe." },
        { "key": "allowedWorlds", "default": "[]", "description": "Mundos onde criar regiões é permitido (vazio = todos)." },
        { "key": "globalInteractList", "default": "[]", "description": "Blocos interagíveis em qualquer terreno." },
        { "key": "globalBreakList", "default": "[]", "description": "Blocos quebráveis em qualquer terreno." },
        { "key": "globalPlaceList", "default": "[]", "description": "Blocos colocáveis em qualquer terreno." },
        { "key": "globalInteractEntitiesList", "default": "[]", "description": "Entidades interagíveis em qualquer terreno." },
        { "key": "globalAttackEntitiesList", "default": "[]", "description": "Entidades atacáveis em qualquer terreno." },
        { "key": "globalUseItemList", "default": "[]", "description": "Itens usáveis em qualquer terreno." }
      ],
      "configCode": `["Flags Globais"]
	#Lista global de itens que podem ser interagidos
	globalInteractList = []
	#Lista global de itens que podem ser quebrados
	globalBreakList = []
	#Lista global de blocos que podem ser construidos/colocados em qualquer terreno
	#Aplicada a todas as regioes, mesmo com a flag build desativada
	globalPlaceList = []
	#Lista global de entidades que podem ser interagidas
	globalInteractEntitiesList = []
	#Lista global de entidades que podem ser atacadas
	globalAttackEntitiesList = []
	#Lista global de itens que podem ser usados (comida, arco, etc.) em qualquer terreno
	#Nao afeta baldes (continuam presos as flags place/break/useItem)
	globalUseItemList = []

["Mundos Permitidos"]
	#Lista de mundos onde e permitido criar regioes (deixe vazio para permitir todos)
	allowedWorlds = []

["Configuracoes Gerais"]
	#Ativar ou desativar o sistema de protecao de regioes
	enableProtection = true
	#Numero maximo de regioes que um jogador pode criar (-1 para ilimitado)
	# Default: -1
	# Range: > -1
	maxRegionsPerPlayer = -1
	#Tamanho maximo de uma regiao em blocos (comprimento * largura * altura)
	# Default: 1000000
	# Range: > 1
	maxRegionSize = 1000000
	#Numero de blocos de protecao que um jogador inicia (-1 para ilimitado)
	# Default: 100
	# Range: > -1
	startBlocks = 100

["Configuracoes de Economia"]
	#Custo de protecao por bloco em Coins
	# Default: 1.0
	# Range: 0.0 ~ 1.7976931348623157E308
	protectionCostPerBlock = 1.0
	#Custo de venda de terreno por bloco em Cash
	# Default: 10.0
	# Range: 0.0 ~ 1.7976931348623157E308
	landSaleCostPerBlock = 10.0
	#Permitir pagamento em Cash para compra de terrenos
	allowCashPayment = true
	#Permitir pagamento em Coins para compra de terrenos
	allowCoinPayment = true
	#Inflacao do preco por bloco para cada bloco de protecao que o jogador ja possui
	#0.001 = +0.1% por bloco possuido; 0 = sem inflacao
	#Cada bloco comprado em lote recebe seu proprio preco inflacionado
	# Default: 0.001
	# Range: 0.0 ~ 1.7976931348623157E308
	protectionInflationPerBlock = 0.001
	#Multiplicador maximo do preco por bloco (1.0 = sem inflacao)
	# Default: 10.0
	# Range: 1.0 ~ 1.7976931348623157E308
	protectionInflationMaxMultiplier = 10.0

["Flags Padrao"]
	#Valor padrao para a flag de construcao (colocar blocos)
	#Use a lista 'colocar' da regiao ou 'defaultPlaceList' para liberar blocos especificos
	defaultBuildFlag = false
	#Valor padrao para a flag de interacao (portas, botoes, placas, etc.)
	#Use a lista 'interagir' da regiao para liberar blocos especificos
	defaultInteractFlag = false
	#Valor padrao para a flag de abertura de containers (bau, forno, etc.)
	defaultContainerFlag = false
	#Valor padrao para a flag de PVP
	defaultPVPFlag = false
	#Valor padrao para a flag break (quebrar blocos), par da flag build
	#Use a lista 'quebrar' da regiao para liberar blocos especificos
	defaultBreakFlag = false
	#Lista de blocos que podem ser construidos por padrao no terreno
	#Copiada para a lista 'colocar' de cada nova regiao
	#Aceita IDs como 'minecraft:torch' ou curingas como 'minecraft:*_sign'
	defaultPlaceList = []

["Protecao Fora das Regioes"]
	#Proteger o mundo fora das regioes (jogadores so podem interagir dentro de suas regioes)
	protectOutsideRegions = false
	#Lista de mundos/dimensoes onde a protecao fora das regioes sera aplicada (deixe vazio para aplicar em todos)
	protectOutsideRegionsWorlds = []

["Firewall de Blocos"]
	#Ativa o firewall global que intercepta TODAS as mudancas de bloco no servidor
	#Isso impede block placers/breakers, magias, meteoros e fake players de burlarem os eventos
	firewallEnabled = true
	#Se true, o firewall apenas registra no log o que seria bloqueado, sem cancelar
	#Use durante os testes com o modpack para descobrir falsos positivos
	firewallLogOnly = false
	#Permite mudancas de estado do MESMO bloco dentro de regioes (crescimento, idade, rotacao, waterlogged)
	firewallAllowStateChanges = true
	#Permite folhas/videiras sumirem naturalmente dentro de regioes
	firewallAllowLeafDecay = true
	#Tempo (ms) que uma autorizacao de mudanca de bloco permanece valida
	# Default: 150
	# Range: 1 ~ 5000
	firewallPermitTtlMs = 150
	#Registra no console toda mudanca desconhecida bloqueada pelo firewall
	firewallAudit = true

["Fake Players"]
	#Permite que QUALQUER fake player ignore as regras de regiao (perigoso)
	#Recomendado manter false e usar a lista abaixo para liberar apenas os mods necessarios
	allowAllFakePlayers = false
	#Fake players permitidos globalmente (tratados como confiaveis em qualquer regiao)
	#Aceita nome, UUID ou nome completo da classe. Ex: 'create_deployer', 'FakePlayer'
	#Deixe vazio para negar todos os fake players dentro de regioes
	globallyAllowedFakePlayers = []

["Flags do Ambiente Natural"]
	#Valor padrao da flag 'fluids': permite agua/lava do proprio mundo escorrerem na regiao
	#Nao afeta baldes de jogadores (isso continua preso as flags place/break/useItem)
	defaultFluidFlowFlag = true
	#Valor padrao da flag 'fluidSources': permite formar novas fontes de agua/lava
	defaultFluidSourceFlag = true
	#Valor padrao da flag 'naturalGrowth': crescimento natural de plantacoes, mudas, cana, cacto etc.
	defaultNaturalGrowthFlag = true
	#Valor padrao da flag 'naturalSpawn': spawn natural de mobs na regiao
	defaultNaturalSpawnFlag = true
	#Valor padrao da flag 'leafDecay': folhas e videiras sumindo naturalmente
	defaultLeafDecayFlag = true
	#Valor padrao da flag 'grassSpread': propagacao de grama, micelio, podzol e musgo
	defaultGrassSpreadFlag = true
	#Valor padrao da flag 'plantDecay': plantas/flores/torras que caem quando o apoio e removido
	defaultPlantDecayFlag = true
	#Valor padrao da flag 'snowForm': formacao de neve e gelo
	defaultSnowFormationFlag = true
	#Valor padrao da flag 'snowMelt': derretimento de neve e gelo
	defaultSnowMeltFlag = true
	#Valor padrao da flag 'fallingBlocks': areia, cascalho e bigorna caindo
	defaultFallingBlocksFlag = true
	#Valor padrao da flag 'farmlandMoisture': terra arada secando ou ficando umida
	defaultFarmlandMoistureFlag = true
	#Valor padrao da flag 'sculkSpread': propagacao de sculk
	defaultSculkSpreadFlag = true
	#Valor padrao da flag 'naturalBlockFormation': blocos formados por fluidos
	#Ex.: pedra, cobblestone, obsidiana e basalto gerados por lava + agua
	defaultNaturalBlockFormationFlag = true
	#Valor padrao da flag 'mobGriefing': mobs alterarem blocos (creeper, enderman, etc.)
	defaultMobGriefingFlag = false
	#Valor padrao da flag 'trample': visitantes pisarem em terra arada
	defaultTrampleFlag = false
	#Valor padrao da flag 'mobDamage': mobs podem causar dano dentro da regiao
	#false mantem a regiao como zona segura contra mobs (padrao historico)
	defaultMobDamageFlag = false

["Whitelist de Processos"]
	#Processos autorizados a alterar blocos mesmo dentro de regioes protegidas
	#Use o valor 'caller' mostrado no log de bloqueio do firewall
	#Ex: 'de.scc.calculator.network.StarQuarryBlockEntity#mine'
	#Aceita a classe inteira (todos os metodos), 'Classe#metodo' ou prefixo terminando em '*'
	#Ex: 'de.scc.calculator.network.StarQuarryBlockEntity', 'de.scc.calculator.*'
	allowedChangeCallers = []
	#Permite quebras naturais sem ator (atualizacao de bloco, cacto, metade de porta, etc.)
	#Aplica somente quando o caller e uma thread do proprio servidor (natural)
	#Mantenha false para continuar bloqueando processos desconhecidos
	allowNaturalBreaks = false
	#Permite mudancas de bloco sem ator durante ticks naturais do mundo
	#Cobre fluidos, ticks agendados e random ticks de blocos de mods que nao usam as tags vanilla
	#Desligue para voltar ao firewall estrito (somente eventos reconhecidos passam)
	allowUnclassifiedNaturalChanges = true`,
      "files": [
        { "path": "config/InfinityNexusEssentials/protection.toml", "description": "Configuração do módulo (geral, economia, flags, firewall, fake players, mundos e flags globais)." },
        { "path": "config/InfinityNexusEssentials/terrenos/<mundo>.json", "description": "Regiões do mundo (nome com ':' trocado por '_'), com limites, líderes, cargos, flags, autoregen e venda original." },
        { "path": "config/InfinityNexusEssentials/terrenos/playersBlocks.json", "description": "Blocos de proteção por jogador: blocos disponíveis, gastos, regiões criadas e protegidas." },
        { "path": "config/InfinityNexusEssentials/terrenos/land_sales.json", "description": "Vendas ativas de terreno, com vendedor, preço e moeda." }
      ]
    },
    {
      "key": "lag",
      "name": "Lag",
      "category": "Administração e Construção",
      "icon": "fas fa-broom",
      "desc": "Limpeza periódica de itens e entidades no chão, com avisos, listas negras e proteções configuráveis.",
      "summary": [
        "O módulo Lag agenda uma limpeza global a cada N segundos e remove itens dropados e entidades do chão em todos os mundos.",
        "Antes da limpeza, avisos são enviados aos jogadores nos tempos configurados (por padrão 30, 3, 2 e 1 segundos).",
        "Listas negras e proteções evitam remover itens valiosos, mobs nomeados, montados, domados, presos em coleira, persistentes e chefes."
      ],
      "details": [
        {
          "title": "Como o agendamento funciona",
          "icon": "fas fa-clock",
          "text": "Um contador global de ticks (ServerTickEvent.Post) é incrementado a cada tick enquanto enabled estiver ligado. Quando o contador alcança cleanupInterval × 20, a limpeza roda, o contador zera e a lista de avisos já enviados é limpa. O contador não é por mundo: a limpeza atinge todos os níveis do servidor de uma vez."
        },
        {
          "title": "Avisos antes da limpeza",
          "icon": "fas fa-bullhorn",
          "text": "Com showAlerts ligado, o módulo verifica warningTimes (lista de segundos) e envia warningMessage (com %d substituído) a todos os jogadores quando o contador chega exatamente em (intervalo − aviso) × 20. Cada aviso é enviado uma única vez por ciclo. Valores de aviso iguais ou maiores que o intervalo nunca disparam, pois o tick calculado cai em zero ou antes do primeiro tick. A lista de avisos é reiniciada a cada limpeza."
        },
        {
          "title": "Remoção de itens",
          "icon": "fas fa-box",
          "text": "Com removeItems ligado, todos os ItemEntity de cada mundo são varridos numa AABB que cobre o mundo inteiro (±30 milhões de blocos, Y de -64 a 320) e descartados, exceto os que estão em itemBlacklist. A lista é separada por vírgula e aceita tanto o ID completo (minecraft:diamond) quanto só o caminho (diamond); a comparação é feita em minúsculas. Não há proteção por nome para itens no chão."
        },
        {
          "title": "Remoção de entidades",
          "icon": "fas fa-paw",
          "text": "Com removeEntities ligado, todas as entidades são varridas (jogadores sempre são ignorados). Se onlyRemoveHostileMobs estiver ligado (padrão), apenas mobs da categoria MONSTER entram na remoção. Depois a entityBlacklist é aplicada (ID completo ou caminho, separada por vírgula, minúsculas) e, por fim, as proteções são checadas: nome customizado, entidade montada (com passageiros), domada/com dono, presa em coleira, persistente e chefes."
        },
        {
          "title": "Proteções de entidades",
          "icon": "fas fa-shield-heart",
          "text": "protectNamedEntities poupa mobs com nome; protectRiddenEntities poupa quem tem passageiros; protectTamedEntities poupa OwnableEntity com dono; protectLeashedEntities poupa entidades Leashable presas; protectPersistentEntities poupa mobs com persistência obrigatória; protectBosses poupa Ender Dragon, Wither, Warden e Elder Guardian. Como onlyRemoveHostileMobs liga por padrão, várias dessas proteções só têm efeito prático se ele for desligado."
        },
        {
          "title": "Mensagens e status",
          "icon": "fas fa-circle-info",
          "text": "Ao terminar, cleanupCompleteMessage é enviada a todos com os totais de itens e entidades removidos. cleanupStartMessage existe no TOML mas não é usada (a limpeza não envia aviso de início). /lag info mostra a contagem regressiva (Próxima limpeza em Xmin Ys) e os principais valores da config; /lag now (OP 2) executa a limpeza na hora. Após limpar, o módulo também invalida os caches do módulo Mobs (MobsManager.invalidateAll)."
        },
        {
          "title": "Config, divergências e limitações",
          "icon": "fas fa-triangle-exclamation",
          "text": "cleanupInterval usa intervalo em segundos e aceita de 30 a 3600; o código tem default 300, embora o lag.toml de exemplo em run/ esteja com 600 — o help interno lista /lag reload, mas esse subcomando não está registrado. O método initialize() e o campo lastCleanupTime existem mas não são usados no fluxo normal. A varredura usa uma área gigante em vez de por jogador, então em servidores grandes pode custar caro no tick da limpeza."
        }
      ],
      "commands": [
        { "command": "/lag info", "description": "Mostra a contagem até a próxima limpeza e os valores atuais.", "access": "Jogador" },
        { "command": "/lag now", "description": "Executa uma limpeza imediata.", "access": "Admin (OP 2)" },
        { "command": "/lag help", "description": "Mostra a ajuda do módulo Lag.", "access": "Jogador" }
      ],
      "configFile": "config/InfinityNexusEssentials/lag.toml",
      "config": [
        { "key": "enabled", "default": "true", "description": "Ativa ou desativa a limpeza automática." },
        { "key": "cleanupInterval", "default": "300", "description": "Intervalo entre limpezas, em segundos (30 a 3600)." },
        { "key": "removeItems", "default": "true", "description": "Remove itens dropados no chão." },
        { "key": "removeEntities", "default": "true", "description": "Remove entidades (exceto jogadores)." },
        { "key": "showAlerts", "default": "true", "description": "Envia avisos antes da limpeza." },
        { "key": "warningTimes", "default": "[30, 3, 2, 1]", "description": "Segundos antes da limpeza em que cada aviso é enviado." },
        { "key": "itemBlacklist", "default": "minecraft:diamond,minecraft:netherite_ingot", "description": "Itens que nunca são removidos (ID completo ou caminho)." },
        { "key": "entityBlacklist", "default": "minecraft:item_frame,minecraft:armor_stand", "description": "Entidades que nunca são removidas." },
        { "key": "protectNamedEntities", "default": "true", "description": "Protege entidades com nome customizado." },
        { "key": "protectRiddenEntities", "default": "true", "description": "Protege entidades com passageiros." },
        { "key": "onlyRemoveHostileMobs", "default": "true", "description": "Limita a remoção de entidades à categoria MONSTER." },
        { "key": "protectTamedEntities", "default": "true", "description": "Protege mobs domados ou com dono." },
        { "key": "protectLeashedEntities", "default": "true", "description": "Protege mobs presos em coleira." },
        { "key": "protectPersistentEntities", "default": "true", "description": "Protege mobs marcados como persistentes." },
        { "key": "protectBosses", "default": "true", "description": "Protege Ender Dragon, Wither, Warden e Elder Guardian." },
        { "key": "cleanupStartMessage", "default": "§eLimpeza de lag iniciada...", "description": "Presente na config, mas não é usada pela limpeza atual." },
        { "key": "cleanupCompleteMessage", "default": "§aLimpeza de lag concluída! %d itens e %d entidades removidos.", "description": "Mensagem final com %d para itens e %d para entidades." },
        { "key": "warningMessage", "default": "§cLimpeza de lag em %d segundos!", "description": "Mensagem de aviso; %d é o número de segundos." }
      ],
      "configCode": `#Configuracoes do modulo de limpeza de lag
[lag]
	#Habilitar o modulo de limpeza de lag
	enabled = true
	#Intervalo de limpeza em segundos
	# Default: 300
	# Range: 30 ~ 3600
	cleanupInterval = 300
	#Remover itens dropados no chao
	removeItems = true
	#Remover entidades (exceto jogadores)
	removeEntities = true
	#Mostrar alertas aos jogadores antes da limpeza
	showAlerts = true
	#Tempos em segundos antes da limpeza para mostrar aviso (lista)
	warningTimes = [30, 3, 2, 1]
	#IDs dos itens que nao devem ser removidos (separados por virgula)
	itemBlacklist = "minecraft:diamond,minecraft:netherite_ingot"
	#IDs das entidades que nao devem ser removidas (separados por virgula)
	entityBlacklist = "minecraft:item_frame,minecraft:armor_stand"
	#Proteger entidades com nomes customizados
	protectNamedEntities = true
	#Proteger entidades com passageiros (cavalos com jogadores, etc.)
	protectRiddenEntities = true
	#Remover apenas mobs hostis (categoria MONSTER)
	onlyRemoveHostileMobs = true
	#Proteger mobs domesticados ou com dono
	protectTamedEntities = true
	#Proteger mobs presos em coleira
	protectLeashedEntities = true
	#Proteger mobs marcados como persistentes
	protectPersistentEntities = true
	#Proteger chefes (Ender Dragon, Wither, Warden e Elder Guardian)
	protectBosses = true
	#Mensagem mostrada quando a limpeza comeca
	cleanupStartMessage = "§eLimpeza de lag iniciada..."
	#Mensagem mostrada quando a limpeza e concluida
	cleanupCompleteMessage = "§aLimpeza de lag concluida! %d itens e %d entidades removidos."
	#Mensagem de aviso antes da limpeza
	warningMessage = "§cLimpeza de lag em %d segundos!"`,
      "files": [
        { "path": "config/InfinityNexusEssentials/lag.toml", "description": "Configuração do módulo (seção [lag]): intervalo, remoções, avisos, listas negras, proteções e mensagens." }
      ]
    },
    {
      "key": "mobs",
      "name": "Mobs",
      "category": "Administração e Construção",
      "icon": "fas fa-paw",
      "desc": "Limita o spawn de mobs por categoria e por jogador, com listas de exceção e vida extra por rank.",
      "summary": [
        "O módulo Mobs controla quantos mobs de cada categoria podem existir ao redor de um jogador, bloqueando spawns quando o limite é atingido.",
        "A contagem é feita dentro de um cubo configurável ao redor do jogador (range horizontal e vertical) e somada entre os jogadores que cobrem a posição do spawn.",
        "Opcionalmente, aumenta a vida de mobs hostis conforme o rank do jogador mais próximo (integração com o módulo Rank)."
      ],
      "details": [
        {
          "title": "Limites por categoria",
          "icon": "fas fa-layer-group",
          "text": "Cada categoria tem seu próprio limite por jogador: maxMonster, maxCreature, maxAmbient, maxAxolotls, maxUndergroundWaterCreature, maxWaterCreature e maxWaterAmbient. Limite -1 desativa aquela categoria (não bloqueia nem conta). Por padrão só MONSTER tem limite (10); as demais ficam em -1. Categorias sem limite configurado nunca são bloqueadas."
        },
        {
          "title": "Range e cache",
          "icon": "fas fa-ruler",
          "text": "range é a metade do lado horizontal do cubo ao redor do jogador, e verticalRange é a metade da altura; verticalRange -1 usa o mesmo valor de range. A contagem de cada jogador fica em cache e é recalculada a cada cacheTicks ticks (ou ao trocar de dimensão). O comando /lag também limpa esse cache após uma limpeza."
        },
        {
          "title": "Como o spawn é bloqueado",
          "icon": "fas fa-ban",
          "text": "No SpawnPlacementCheck e no FinalizeSpawn, se a categoria tem limite e a razão de spawn está em blockedSpawnReasons, o módulo verifica se a posição do spawn está no range de algum jogador. O limite efetivo é limite × quantidade de jogadores que cobrem a posição. A comparação usa a contagem em cache do jogador mais próximo. Se houver jogador criativo/espectador no range e blockCreativeSpawning/blockSpectatorSpawning estiverem ligados, o spawn é bloqueado."
        },
        {
          "title": "Comportamento com poucos jogadores",
          "icon": "fas fa-triangle-exclamation",
          "text": "Quando não há nenhum jogador sobrevivente elegível cobrindo a posição, o spawn é tratado como bloqueado (mesmo com blockCreativeSpawning/blockSpectatorSpawning desligados). Na prática, com o range padrão de 48, mobs naturais só aparecem perto de jogadores em modo sobrevivência. Jogadores criativos/espectadores não entram na contagem."
        },
        {
          "title": "Razões de spawn",
          "icon": "fas fa-dice",
          "text": "blockedSpawnReasons define quais EntitySpawnReason passam pelo limite; o padrão é apenas NATURAL. Razões como SPAWNER, STRUCTURE, COMMAND, MOB_SUMMONED etc. ficam livres por padrão. A comparação ignora maiúsculas/minúsculas."
        },
        {
          "title": "Listas e exclusões",
          "icon": "fas fa-filter",
          "text": "dimensionBlacklist desliga o controle em dimensões específicas e entityBlacklist isenta tipos de entidade (ambas aceitam o ID completo ou só o caminho). Além disso, com ignoreNamedEntities, ignorePersistentEntities, ignoreTamedEntities, ignoreLeashedEntities e ignoreBosses ligados (padrão), esses mobs não são contados nem bloqueados. Chefes reconhecidos: Ender Dragon, Wither, Warden e Elder Guardian."
        },
        {
          "title": "Vida extra por rank",
          "icon": "fas fa-heart",
          "text": "Com rankHealthEnabled, ao entrar no mundo (não recarregado do disco), um mob MONSTER recebe vida multiplicada conforme o rank do jogador elegível mais próximo dentro de rankHealthRange. Requer o módulo Rank ativo e rank definido. rankHealthMultipliers aceita \"rank=multiplicador\" ou \"tipo=multiplicador\"; o rank completo (ex.: ferro_3) tem prioridade, depois o tipo (ferro), senão 1.0. Multiplicadores ≤ 1 não alteram a vida. Spawns LOAD, DIMENSION_TRAVEL e CONVERSION são ignorados e cada mob é escalado uma única vez (marcado em dados persistentes)."
        },
        {
          "title": "Comando de inspeção",
          "icon": "fas fa-circle-info",
          "text": "/mobs, /mobs info e /mobs help exigem operador nível 2. /mobs info mostra a configuração atual (range, cache, limites ativos, razões, dimensões e entidades ignoradas, vida por rank) e a contagem por jogador em cada mundo, comparando com o limite da categoria."
        }
      ],
      "commands": [
        { "command": "/mobs", "description": "Mostra a configuração e a contagem de mobs por jogador.", "access": "Admin (OP 2)" },
        { "command": "/mobs info", "description": "Alias de /mobs: detalhes da configuração e contagens.", "access": "Admin (OP 2)" },
        { "command": "/mobs help", "description": "Mostra a ajuda do módulo Mobs.", "access": "Admin (OP 2)" }
      ],
      "configFile": "config/InfinityNexusEssentials/mobs.toml",
      "config": [
        { "key": "enabled", "default": "true", "description": "Ativa ou desativa o controle de spawn." },
        { "key": "range", "default": "48", "description": "Metade do lado horizontal do cubo ao redor do jogador." },
        { "key": "verticalRange", "default": "-1", "description": "Metade da altura vertical; -1 usa o valor de range." },
        { "key": "maxMonster", "default": "10", "description": "Máximo de MONSTER por jogador (-1 desativa)." },
        { "key": "maxCreature", "default": "-1", "description": "Máximo de CREATURE por jogador (-1 desativa)." },
        { "key": "maxAmbient", "default": "-1", "description": "Máximo de AMBIENT por jogador (-1 desativa)." },
        { "key": "maxAxolotls", "default": "-1", "description": "Máximo de AXOLOTLS por jogador (-1 desativa)." },
        { "key": "maxUndergroundWaterCreature", "default": "-1", "description": "Máximo de UNDERGROUND_WATER_CREATURE por jogador." },
        { "key": "maxWaterCreature", "default": "-1", "description": "Máximo de WATER_CREATURE por jogador." },
        { "key": "maxWaterAmbient", "default": "-1", "description": "Máximo de WATER_AMBIENT por jogador." },
        { "key": "cacheTicks", "default": "20", "description": "Ticks entre recálculos da contagem de cada jogador." },
        { "key": "blockedSpawnReasons", "default": "[NATURAL]", "description": "Razões de spawn sujeitas ao limite." },
        { "key": "dimensionBlacklist", "default": "[]", "description": "Dimensões onde o controle não é aplicado." },
        { "key": "entityBlacklist", "default": "[]", "description": "Entidades nunca bloqueadas nem contadas." },
        { "key": "ignoreNamedEntities", "default": "true", "description": "Não conta mobs com nome customizado." },
        { "key": "ignorePersistentEntities", "default": "true", "description": "Não conta mobs marcados como persistentes." },
        { "key": "ignoreTamedEntities", "default": "true", "description": "Não conta mobs domados ou com dono." },
        { "key": "ignoreLeashedEntities", "default": "true", "description": "Não conta mobs presos em coleira." },
        { "key": "ignoreBosses", "default": "true", "description": "Não conta nem bloqueia chefes." },
        { "key": "blockCreativeSpawning", "default": "true", "description": "Bloqueia spawns com jogador criativo no range." },
        { "key": "blockSpectatorSpawning", "default": "true", "description": "Bloqueia spawns com jogador espectador no range." },
        { "key": "rankHealthEnabled", "default": "false", "description": "Ativa vida extra de mobs hostis conforme o rank." },
        { "key": "rankHealthRange", "default": "64", "description": "Raio para achar o jogador mais próximo ao escalar vida." },
        { "key": "rankHealthMultipliers", "default": "cobre=1.0,ferro=1.15,ouro=1.3,diamante=1.5,platinum=1.8", "description": "Multiplicadores de vida por rank ou tipo." }
      ],
      "configCode": `[Mobs]
	#Ativar ou desativar o controle de spawn de mobs
	enabled = true
	#Metade do lado horizontal do cubo ao redor do jogador usado para contar mobs e validar spawns
	# Default: 48
	# Range: 24 ~ 128
	range = 48
	#Metade da altura vertical usada na contagem e na validacao de spawns
	#-1 usa o mesmo valor de range
	# Default: -1
	# Range: -1 ~ 256
	verticalRange = -1
	#Maximo de mobs hostis (MONSTER) por jogador dentro do range
	#-1 desativa o limite desta categoria
	# Default: 10
	# Range: -1 ~ 200
	maxMonster = 10
	#Maximo de mobs passivos (CREATURE) por jogador dentro do range
	#-1 desativa o limite desta categoria
	# Default: -1
	# Range: -1 ~ 200
	maxCreature = -1
	#Maximo de mobs ambientes (AMBIENT, morcegos) por jogador dentro do range
	#-1 desativa o limite desta categoria
	# Default: -1
	# Range: -1 ~ 200
	maxAmbient = -1
	#Maximo de axolotes (AXOLOTLS) por jogador dentro do range
	#-1 desativa o limite desta categoria
	# Default: -1
	# Range: -1 ~ 200
	maxAxolotls = -1
	#Maximo de criaturas aquaticas subterraneas (UNDERGROUND_WATER_CREATURE) por jogador dentro do range
	#-1 desativa o limite desta categoria
	# Default: -1
	# Range: -1 ~ 200
	maxUndergroundWaterCreature = -1
	#Maximo de criaturas aquaticas (WATER_CREATURE) por jogador dentro do range
	#-1 desativa o limite desta categoria
	# Default: -1
	# Range: -1 ~ 200
	maxWaterCreature = -1
	#Maximo de mobs aquaticos ambientes (WATER_AMBIENT, peixes) por jogador dentro do range
	#-1 desativa o limite desta categoria
	# Default: -1
	# Range: -1 ~ 200
	maxWaterAmbient = -1
	#Intervalo em ticks para recalcular a contagem de mobs de cada jogador
	# Default: 20
	# Range: 1 ~ 200
	cacheTicks = 20
	#Razoes de spawn sujeitas ao limite (NATURAL, SPAWNER, STRUCTURE, etc.)
	blockedSpawnReasons = ["NATURAL"]
	#Dimensoes onde o controle de mobs nao sera aplicado
	dimensionBlacklist = []
	#Tipos de entidade que nunca serao bloqueados nem contados
	entityBlacklist = []
	#Nao contar mobs com nome customizado
	ignoreNamedEntities = true
	#Nao contar mobs marcados como persistentes
	ignorePersistentEntities = true
	#Nao contar mobs domesticados ou com dono
	ignoreTamedEntities = true
	#Nao contar mobs presos em coleira
	ignoreLeashedEntities = true
	#Nao contar nem bloquear chefes
	ignoreBosses = true
	#Impedir spawns gerenciados quando houver jogador criativo no range
	blockCreativeSpawning = true
	#Impedir spawns gerenciados quando houver jogador espectador no range
	blockSpectatorSpawning = true
	#Ativar ou desativar o aumento de vida de mobs hostis conforme o rank do jogador mais proximo
	rankHealthEnabled = false
	#Raio em blocos para encontrar o jogador mais proximo ao aplicar a vida por rank
	# Default: 64
	# Range: 8 ~ 128
	rankHealthRange = 64
	#Multiplicadores de vida por rank. Formato: "rank=multiplicador".
	#Use o rank completo (ex.: "ferro_3=1.20") ou apenas o tipo (ex.: "ferro=1.15").
	#O rank completo tem prioridade; se nao existir, usa o tipo; se nenhum, usa 1.0.
	rankHealthMultipliers = ["cobre=1.0", "ferro=1.15", "ouro=1.3", "diamante=1.5", "platinum=1.8"]`,
      "files": [
        { "path": "config/InfinityNexusEssentials/mobs.toml", "description": "Configuração do módulo (seção [Mobs]): limites, range, cache, razões, listas e vida por rank." }
      ]
    },
    {
      "key": "holograms",
      "name": "Holograms",
      "category": "Administração e Construção",
      "icon": "fas fa-comment-dots",
      "desc": "Textos flutuantes criados, editados e movidos pela administração.",
      "summary": [
        "O módulo Holograms cria textos flutuantes no mundo usando Armor Stands invisíveis, um para cada linha do holograma.",
        "Cada holograma é salvo em um arquivo JSON próprio e recriado automaticamente quando o servidor inicia.",
        "O gerenciamento é feito pelo comando /holo, exclusivo para administradores (nível 2), com criação, edição, movimentação, remoção e uma GUI de listagem."
      ],
      "details": [
        {
          "title": "Renderização por Armor Stands",
          "icon": "fas fa-masks-theater",
          "text": "Cada linha não vazia vira um Armor Stand invisível, sem gravidade, invulnerável, silencioso, com nome customizado visível e no modo marker/small/sem baseplate. As linhas ficam centralizadas em x+0.5 e z+0.5 e descem 0.3 bloco por índice (a linha 0 fica na altura Y do holograma, a linha 1 em Y-0.3, e assim por diante). Códigos de cor com & são convertidos para § ao renderizar."
        },
        {
          "title": "Arquivos e nomes",
          "icon": "fas fa-file-code",
          "text": "Os hologramas ficam em config/InfinityNexusEssentials/holograms/<nome>.json. O arquivo guarda name, lines[], x, y, z e dimension. O nome é case-insensitive: o arquivo usa o nome em minúsculas e o campo name preserva o original. Se dois arquivos apontarem para o mesmo nome, o primeiro é mantido e o duplicado é ignorado no carregamento. Sem name no JSON, vale o nome do arquivo; sem dimension válida, cai no overworld."
        },
        {
          "title": "Criação",
          "icon": "fas fa-plus",
          "text": "/holo criar <nome> <texto> cria um holograma de uma linha na posição do jogador. /holo criar multiline <nome> <linha1|linha2|...> separa as linhas pelo caractere |. A criação exige um jogador (usa a posição e a dimensão dele) e é recusada se o nome já existir, se não houver nenhuma linha visível ou se houver outro holograma com exatamente o mesmo conteúdo num cubo de 1.5 × 5 × 1.5 ao redor da posição."
        },
        {
          "title": "Editar, mover e deletar",
          "icon": "fas fa-pen",
          "text": "/holo editar <nome> <linha> <texto> altera uma linha pelo índice (começando em 0); índices além do fim preenchem as linhas intermediárias com vazio. /holo mover <nome> leva o holograma para a posição e a dimensão atuais do jogador. /holo deletar <nome> remove as entidades e o arquivo e funciona também pelo console. Criar, mover e editar exigem jogador. Editar uma linha para vazio remove a linha física; se todas ficarem vazias, o comando falha, mas as linhas em memória já foram alteradas e o arquivo não é salvo. Existe addHologramLine no manager, sem comando que a exponha."
        },
        {
          "title": "Carregamento e reconciliação",
          "icon": "fas fa-rotate",
          "text": "No início do servidor, os JSONs são lidos e cada holograma entra numa fila de carregamento. A cada tick o chunk é carregado até as entidades estarem disponíveis; então as entidades antigas são descartadas, novas são criadas e o arquivo é regravado. Se a espera passar de 200 ticks, um aviso é registrado. Se o arquivo estiver sem linhas visíveis mas existirem entidades do holograma no mundo, as linhas, a posição e a dimensão são recuperadas das entidades."
        },
        {
          "title": "Recuperação de órfãos",
          "icon": "fas fa-magnifying-glass",
          "text": "Depois que a fila de carregamento esvazia e passam 20 ticks, o módulo varre todos os mundos em busca de Armor Stands com a tag INE_Hologram_ que não tenham arquivo ou entrada correspondente. As linhas são reconstruídas pelas tags hologram_line_ e o holograma é recriado e salvo. Abrir a GUI também dispara essa descoberta via refreshFromWorld()."
        },
        {
          "title": "GUI de listagem",
          "icon": "fas fa-table-cells",
          "text": "/holo listar abre um baú 9×6 com até 54 hologramas em ordem alfabética. Cada ícone de Armor Stand mostra nome, posição e quantidade de linhas. Clique esquerdo teleporta para a base do holograma (na dimensão correta) e Shift+Clique remove. Não há paginação: hologramas além dos 54 primeiros não aparecem. O comando exige jogador."
        },
        {
          "title": "Comando e permissão",
          "icon": "fas fa-lock",
          "text": "O comando é o literal /holo, restrito a LEVEL_ADMINS (operador nível 2), sem comandos para membros. /holo help lista cinco comandos administrativos, mas não inclui /holo listar nem o próprio help. Desativar enabled impede o registro de /holo, porém o carregamento, o tick e o unload do HologramManager continuam ligados incondicionalmente no ciclo do servidor — ou seja, hologramas já salvos ainda carregam e aparecem com o módulo desligado."
        }
      ],
      "commands": [
        { "command": "/holo criar <nome> <texto>", "description": "Cria um holograma de uma linha na posição do jogador.", "access": "Admin (OP 2)" },
        { "command": "/holo criar multiline <nome> <linha1|linha2|...>", "description": "Cria um holograma com várias linhas separadas por |.", "access": "Admin (OP 2)" },
        { "command": "/holo deletar <nome>", "description": "Remove o holograma e o arquivo JSON.", "access": "Admin (OP 2)" },
        { "command": "/holo mover <nome>", "description": "Move o holograma para a posição e dimensão do jogador.", "access": "Admin (OP 2)" },
        { "command": "/holo editar <nome> <linha> <texto>", "description": "Edita a linha indicada, criando linhas vazias se necessário.", "access": "Admin (OP 2)" },
        { "command": "/holo listar", "description": "Abre a GUI de hologramas: clique teleporta, Shift+Clique remove.", "access": "Admin (OP 2)" },
        { "command": "/holo help", "description": "Mostra a ajuda do módulo de hologramas.", "access": "Admin (OP 2)" }
      ],
      "configFile": "config/InfinityNexusEssentials/holograms.toml",
      "config": [
        { "key": "enabled", "default": "true", "description": "Habilita o módulo e o registro do comando /holo." }
      ],
      "configCode": `[holograms]
	#Habilitar o modulo de hologramas
	enabled = true`,
      "files": [
        { "path": "config/InfinityNexusEssentials/holograms.toml", "description": "Configuração do módulo (seção [holograms])." },
        { "path": "config/InfinityNexusEssentials/holograms/<nome>.json", "description": "Um arquivo por holograma, com name, lines[], x, y, z e dimension." }
      ]
    },
    {
      "key": "gui",
      "name": "GUI",
      "category": "Administração e Construção",
      "icon": "fas fa-window-restore",
      "desc": "Menus em baús de 54 slots com itens, botões e presets salvos em JSON.",
      "summary": [
        "O módulo GUI fornece menus de baú duplo (9×6, 54 slots) para exibir itens e executar comandos ao clicar.",
        "Os menus podem ser salvos como presets em arquivos JSON e reabertos por comando, inclusive para outro jogador.",
        "Há dois comandos administrativos: /preset (criar, editar, abrir, listar e remover) e /guipreset (abrir, editar como admin, registrar preset de teste e listar), ambos com permissão de gamemaster (OP 2)."
      ],
      "details": [
        {
          "title": "Tipos de GUI",
          "icon": "fas fa-table-cells-large",
          "text": "O GuiManager expõe quatro montagens: somente visual (itens não podem ser retirados nem colocados), administrativa (interação total, usada para editar presets), interativa (clique executa um comando associado ao slot) e por ação (clique chama um handler Java). Todas usam baú duplo GENERIC_9x6 com 54 slots; a GUI por ação é usada internamente pelos módulos Kits e Warps."
        },
        {
          "title": "Presets em JSON",
          "icon": "fas fa-file-code",
          "text": "Cada preset fica em config/InfinityNexusEssentials/guis/<nome>.json com name, title, items (54 strings JSON serializadas, vazio quando o slot está vazio) e commands (mapa slot → comando). Os presets são carregados uma única vez, de forma preguiçosa, na primeira chamada de GuiPresetManager.getInstance(); editar os arquivos com o servidor rodando não recarrega nada. Os nomes são case-sensitive e viram o nome do arquivo sem sanitização, então evite / e .. no nome."
        },
        {
          "title": "Comando /preset",
          "icon": "fas fa-sliders",
          "text": "/preset create <nome> <título> cria um preset vazio (título é argumento de texto, use aspas se tiver espaços). /preset edit <nome> abre a GUI administrativa para montar os itens. /preset open <jogador> <nome> abre a GUI interativa para o jogador alvo. /preset list mostra os presets e /preset remove <nome> apaga o arquivo. Create, list e remove funcionam pelo console; edit exige jogador."
        },
        {
          "title": "Comando /guipreset",
          "icon": "fas fa-window-restore",
          "text": "/guipreset open <jogador> <preset> abre a GUI interativa para o jogador alvo. /guipreset admin <preset> abre a GUI administrativa. /guipreset list lista os presets. /guipreset register <nome> cria um preset vazio com o título padronizado §7[§0Infinity§7]§f: §6<nome> e não verifica se o nome já existe, sobrescrevendo um preset anterior. As mensagens de open, register e list usam o jogador da origem, então na prática o comando deve ser executado por um jogador."
        },
        {
          "title": "Edição administrativa",
          "icon": "fas fa-pen-to-square",
          "text": "A GUI administrativa abre o preset num baú com interação total: o admin pode tirar itens do preset para o inventário ou colocar itens do inventário no baú. Ao fechar, todos os 54 slots são copiados e o preset é salvo automaticamente, sem opção de cancelar. Por isso, itens retirados somem do preset e itens colocados passam a fazer parte dele; fechar sem mudanças também regrava o arquivo."
        },
        {
          "title": "GUI interativa e comandos",
          "icon": "fas fa-hand-pointer",
          "text": "Na GUI interativa, cada slot pode ter um comando no mapa commands. O valor pode ser um comando único ou \"esquerdo|direito\" para ações diferentes por botão; botão do meio/outros são ignorados. Valor vazio, null ou a string \"null\" desativa aquele clique. O comando é executado sem barra com performPrefixedCommand usando a fonte do próprio jogador (portanto respeita as permissões dele) e a GUI permanece aberta. Com Shift+Clique, o sufixo \" pack\" é acrescentado ao comando por padrão, mesmo que o comando não o suporte."
        },
        {
          "title": "GUI por ação",
          "icon": "fas fa-bolt",
          "text": "openActionGui recebe um mapa slot → ClickHandler e um callback de fechamento. Os cliques são classificados em LEFT, RIGHT, SHIFT_LEFT e SHIFT_RIGHT; qualquer outro tipo é ignorado. É a base das GUIs de Kits e Warps, que exibem páginas, teleportam e abrem submenus. Os slots do baú são protegidos; o inventário do jogador continua normal."
        },
        {
          "title": "Limitações conhecidas",
          "icon": "fas fa-triangle-exclamation",
          "text": "Não há comando para editar o mapa commands: updatePresetCommands existe no manager mas nunca é chamado, então os comandos precisam ser escritos manualmente no JSON. openViewOnlyGui também está exposto mas sem uso atual. /preset list e /guipreset list não ordenam os nomes (vêm da listagem de arquivos e do mapa em memória). Desativar enabled apenas impede o registro dos dois comandos; os presets continuam no disco."
        }
      ],
      "commands": [
        { "command": "/preset create <nome> <título>", "description": "Cria um preset vazio e salva o JSON.", "access": "Admin (OP 2)" },
        { "command": "/preset edit <nome>", "description": "Abre a GUI administrativa para editar os itens do preset.", "access": "Admin (OP 2)" },
        { "command": "/preset open <jogador> <nome>", "description": "Abre a GUI interativa do preset para o jogador alvo.", "access": "Admin (OP 2)" },
        { "command": "/preset list", "description": "Lista os presets registrados.", "access": "Admin (OP 2)" },
        { "command": "/preset remove <nome>", "description": "Remove o preset do mapa e apaga o arquivo JSON.", "access": "Admin (OP 2)" },
        { "command": "/preset help", "description": "Mostra a ajuda do comando /preset.", "access": "Admin (OP 2)" },
        { "command": "/guipreset open <jogador> <preset>", "description": "Abre a GUI interativa do preset para o jogador alvo.", "access": "Admin (OP 2)" },
        { "command": "/guipreset admin <preset>", "description": "Abre a GUI administrativa do preset.", "access": "Admin (OP 2)" },
        { "command": "/guipreset register <nome>", "description": "Cria (ou sobrescreve) um preset vazio com título padronizado.", "access": "Admin (OP 2)" },
        { "command": "/guipreset list", "description": "Lista os presets registrados.", "access": "Admin (OP 2)" },
        { "command": "/guipreset help", "description": "Mostra a ajuda do comando /guipreset.", "access": "Admin (OP 2)" }
      ],
      "configFile": "config/InfinityNexusEssentials/guis.toml",
      "config": [
        { "key": "enabled", "default": "true", "description": "Habilita o módulo e o registro de /preset e /guipreset." }
      ],
      "configCode": `[guis]
	#Habilitar o modulo de GUIs
	enabled = true`,
      "files": [
        { "path": "config/InfinityNexusEssentials/guis.toml", "description": "Configuração do módulo (seção [guis])." },
        { "path": "config/InfinityNexusEssentials/guis/<nome>.json", "description": "Um arquivo por preset, com name, title, items[54] e commands." }
      ]
    },
    {
      "key": "commandblocks",
      "name": "Command Blocks",
      "category": "Administração e Construção",
      "icon": "fas fa-terminal",
      "desc": "Vincula comandos a qualquer bloco do mundo, executados ao clicar com o botão direito.",
      "summary": [
        "O módulo Command Blocks associa um ID a uma posição de bloco e guarda uma lista de comandos para ela.",
        "Ao clicar com o botão direito nesse bloco, os comandos são executados na hora, como se o próprio jogador os tivesse digitado.",
        "Não é preciso colocar um bloco de comando de verdade: qualquer bloco pode receber um vínculo. Todo o gerenciamento fica em /blococomando (OP 2)."
      ],
      "details": [
        {
          "title": "Como funciona",
          "icon": "fas fa-hand-pointer",
          "text": "Um vínculo guarda id, dimensão, coordenadas, estado (ativado/desativado) e uma lista de comandos. O bloco físico não é alterado nem substituído: o módulo apenas registra aquela posição e escuta o clique direito. Ao executar, o evento é cancelado para impedir a interação normal com o bloco, e cada comando roda em sequência com performPrefixedCommand usando a fonte de comando do jogador."
        },
        {
          "title": "Criação e vínculo",
          "icon": "fas fa-plus",
          "text": "/blococomando criar <id> [comando] usa o bloco que o jogador está mirando (raycast do olhar) na dimensão atual. O ID aceita letras, números, _ e - com até 32 caracteres e não pode repetir. Um bloco já vinculado a outro ID é recusado. O comando inicial é opcional e passa pela normalização; depois podem ser adicionados outros pelo ID."
        },
        {
          "title": "Execução e permissões",
          "icon": "fas fa-bolt",
          "text": "O clique precisa ser com a mão principal, no servidor, por um jogador que não esteja no espectador. Com sneakBypass ligado, agachar não executa nada (permite usar o bloco normalmente). Vínculos desativados, sem comandos ou inexistentes não cancelam o clique. Cada comando roda com a permissão do jogador que clicou, então coordenadas relativas (~) e @s apontam para ele; um jogador sem permissão não consegue disparar comandos administrativos."
        },
        {
          "title": "Cooldown",
          "icon": "fas fa-stopwatch",
          "text": "O cooldown é por jogador e por posição, medido em milissegundos; 500 ms por padrão e 0 desativa. Ele fica apenas em memória e é zerado ao reiniciar. O clique é cancelado mesmo durante o cooldown, mas os comandos não são executados."
        },
        {
          "title": "Gerenciamento dos comandos",
          "icon": "fas fa-list-ol",
          "text": "addcomando inclui um comando no fim da lista, editar altera pelo índice (começando em 0), removercomando apaga pelo índice e listarcomandos mostra todos. O limite maxCommandsPerBlock (16 por padrão) é checado ao adicionar. Comandos são normalizados: espaços nas pontas são removidos e todas as barras / iniciais são retiradas; comandos vazios são recusados."
        },
        {
          "title": "Posição, ID e estado",
          "icon": "fas fa-pen",
          "text": "setarbloco move o vínculo para o bloco mirado, desde que ele não pertença a outro ID. renomear troca o ID (validado e sem duplicata). ativar e desativar controlam se o clique executa. remover apaga o vínculo do JSON, mas deixa o bloco físico intacto. info aceita um ID ou usa o bloco mirado, e listar mostra todos os vínculos ordenados por ID."
        },
        {
          "title": "Persistência e recarga",
          "icon": "fas fa-database",
          "text": "Os dados ficam em config/InfinityNexusEssentials/commandblocks/blocks.json, num mapa ID → vínculo. Cada alteração regrava o arquivo inteiro. Na inicialização (com o módulo ativo), o manager carrega o arquivo; IDs vazios são ignorados e, se dois vínculos ocuparem a mesma posição, o primeiro vence e o outro é descartado com aviso. /blococomando reload descarta o cache em memória e relê o disco."
        },
        {
          "title": "Comando e permissão",
          "icon": "fas fa-lock",
          "text": "Tudo é feito pelo literal /blococomando, restrito a LEVEL_GAMEMASTERS (OP 2), com ajuda por /blococomando, /blococomando ajuda [página] ou /blococomando help [página]. Criar, info sem ID e setarbloco exigem um jogador mirando em um bloco. Desativar o módulo impede o registro do comando e a inicialização, e o handler de clique também respeita a config."
        }
      ],
      "commands": [
        { "command": "/blococomando", "description": "Mostra a ajuda do módulo.", "access": "Admin (OP 2)" },
        { "command": "/blococomando ajuda [página]", "description": "Mostra a ajuda, opcionalmente em outra página.", "access": "Admin (OP 2)" },
        { "command": "/blococomando help [página]", "description": "Alias de ajuda.", "access": "Admin (OP 2)" },
        { "command": "/blococomando criar <id> [comando]", "description": "Vincula o bloco mirado ao ID, com comando inicial opcional.", "access": "Admin (OP 2)" },
        { "command": "/blococomando addcomando <id> <comando>", "description": "Adiciona um comando ao fim da lista do bloco.", "access": "Admin (OP 2)" },
        { "command": "/blococomando editar <id> <índice> <comando>", "description": "Substitui o comando do índice indicado.", "access": "Admin (OP 2)" },
        { "command": "/blococomando removercomando <id> <índice>", "description": "Remove o comando do índice indicado.", "access": "Admin (OP 2)" },
        { "command": "/blococomando listarcomandos <id>", "description": "Lista os comandos e seus índices.", "access": "Admin (OP 2)" },
        { "command": "/blococomando info [id]", "description": "Mostra mundo, posição, estado e comandos; sem ID usa o bloco mirado.", "access": "Admin (OP 2)" },
        { "command": "/blococomando listar", "description": "Lista todos os blocos vinculados.", "access": "Admin (OP 2)" },
        { "command": "/blococomando setarbloco <id>", "description": "Move o vínculo para o bloco mirado.", "access": "Admin (OP 2)" },
        { "command": "/blococomando renomear <id> <novoId>", "description": "Renomeia o ID do vínculo.", "access": "Admin (OP 2)" },
        { "command": "/blococomando ativar <id>", "description": "Reativa a execução do bloco.", "access": "Admin (OP 2)" },
        { "command": "/blococomando desativar <id>", "description": "Desativa a execução do bloco.", "access": "Admin (OP 2)" },
        { "command": "/blococomando remover <id>", "description": "Apaga o vínculo (o bloco físico permanece).", "access": "Admin (OP 2)" },
        { "command": "/blococomando reload", "description": "Recarrega os vínculos do disco.", "access": "Admin (OP 2)" }
      ],
      "configFile": "config/InfinityNexusEssentials/commandblocks.toml",
      "config": [
        { "key": "commandBlocksEnabled", "default": "true", "description": "Habilita o módulo, o comando e o handler de clique." },
        { "key": "clickCooldownMillis", "default": "500", "description": "Intervalo mínimo entre cliques no mesmo bloco, em ms (0 desativa)." },
        { "key": "maxCommandsPerBlock", "default": "16", "description": "Número máximo de comandos por bloco." },
        { "key": "sneakBypass", "default": "true", "description": "Se true, agachar não executa os comandos." }
      ],
      "configCode": `["Command Blocks"]
	#Habilitar o modulo de blocos com comandos
	commandBlocksEnabled = true
	#Tempo minimo entre cliques no mesmo bloco, em milissegundos (Default: 500)
	# Default: 500
	# Range: 0 ~ 60000
	clickCooldownMillis = 500
	#Numero maximo de comandos por bloco (Default: 16)
	# Default: 16
	# Range: 1 ~ 128
	maxCommandsPerBlock = 16
	#Se true, agachar (shift) nao executa os comandos, permitindo interagir com o bloco
	sneakBypass = true`,
      "files": [
        { "path": "config/InfinityNexusEssentials/commandblocks.toml", "description": "Configuração do módulo (seção [\"Command Blocks\"])." },
        { "path": "config/InfinityNexusEssentials/commandblocks/blocks.json", "description": "Mapa ID → vínculo, com dimensão, posição, estado e comandos." }
      ]
    },
    {
      "key": "extras",
      "name": "Extras",
      "category": "Administração e Construção",
      "icon": "fas fa-road",
      "desc": "Construção automática de estradas com meio-fio a partir de uma área selecionada.",
      "summary": [
        "O módulo Extras adiciona o comando /estrada, que constrói uma estrada sobre a superfície de uma área selecionada.",
        "O jogador define duas posições, monta uma lista de blocos e dispara a construção; o primeiro bloco da lista vira o meio-fio e os demais são sorteados para o piso.",
        "Todo o estado é mantido em memória por jogador, então seleções e listas somem ao reiniciar o servidor."
      ],
      "details": [
        {
          "title": "Seleção da área",
          "icon": "fas fa-crop-simple",
          "text": "/estrada pos1 guarda a posição do bloco onde o jogador está; /estrada pos2 faz o mesmo e exige que a posição 1 já exista, recusando posições iguais. As duas posições formam uma caixa 3D (min/max em X, Y e Z). A seleção não tem destaque visual e fica só em memória, por UUID."
        },
        {
          "title": "Lista de blocos",
          "icon": "fas fa-cubes-stacked",
          "text": "/estrada addBloco adiciona o ID do item na mão principal à lista; /estrada removerBloco remove uma ocorrência desse ID. Não há validação de que o item seja um bloco: itens comuns entram na lista e simplesmente são ignorados na construção (viram ar). Duplicatas são permitidas, o que aumenta a chance de um bloco no sorteio. O índice 0 é reservado ao meio-fio e os índices 1 em diante são o piso."
        },
        {
          "title": "Como a superfície é encontrada",
          "icon": "fas fa-mountain-sun",
          "text": "Para cada coluna X/Z dentro da área, o módulo varre de maxY até minY e escolhe o primeiro bloco não vazio cujo bloco acima pode ver o céu. Isso significa que o intervalo de Y selecionado limita a busca, e que árvores, folhas, água e lava contam como superfície (o filtro que exclui água/lava existe em findSurfacePosition, mas não é usado). Colunas sem nenhum bloco nessas condições ficam sem estrada."
        },
        {
          "title": "Construção do piso",
          "icon": "fas fa-trowel-bricks",
          "text": "Para cada superfície encontrada, se a lista tem mais de um bloco, sorteia um ID entre os índices 1 e o fim, coloca uma pedra no bloco imediatamente abaixo (desde que ainda dentro do Y mínimo) e substitui a superfície pelo bloco sorteado. A pedra é colocada mesmo quando o bloco não precisa de apoio, e o bloco anterior abaixo é sobrescrito. Com apenas um bloco na lista, nenhum piso é colocado."
        },
        {
          "title": "Meio-fio",
          "icon": "fas fa-border-all",
          "text": "Depois do piso, o bloco do índice 0 é aplicado num anel de uma posição ao redor da área (uma borda externa, sem invadir o interior). Para cada coluna da borda, a mesma busca de superfície é feita e o meio-fio é colocado no bloco acima da superfície, e não no lugar dela. O comando informa o total de blocos alterados, somando pedras, piso e meio-fio."
        },
        {
          "title": "Limitações e quirks",
          "icon": "fas fa-triangle-exclamation",
          "text": "Não há comando para definir a lista de uma vez: a mensagem de erro cita /estrada blocos <ids>, que não existe. Não há subcomando de ajuda. As posições não guardam dimensão; se o jogador trocar de mundo entre a seleção e a construção, as mesmas coordenadas serão aplicadas no mundo atual. A construção usa setBlock direto e não consulta o módulo Protect. Seleções, listas e o progresso são perdidos no restart."
        },
        {
          "title": "Comando e permissão",
          "icon": "fas fa-lock",
          "text": "O comando é o literal /estrada, restrito a LEVEL_GAMEMASTERS (OP 2). Todos os subcomandos exigem um jogador (console recebe erro). Desativar o módulo em extras.toml impede o registro do comando."
        }
      ],
      "commands": [
        { "command": "/estrada pos1", "description": "Define a posição 1 na posição atual do jogador.", "access": "Admin (OP 2, jogador)" },
        { "command": "/estrada pos2", "description": "Define a posição 2; exige pos1 e recusa posições iguais.", "access": "Admin (OP 2, jogador)" },
        { "command": "/estrada addBloco", "description": "Adiciona o bloco do item na mão à lista de blocos.", "access": "Admin (OP 2, jogador)" },
        { "command": "/estrada removerBloco", "description": "Remove uma ocorrência do bloco do item na mão.", "access": "Admin (OP 2, jogador)" },
        { "command": "/estrada construir", "description": "Constrói piso e meio-fio na área selecionada.", "access": "Admin (OP 2, jogador)" }
      ],
      "configFile": "config/InfinityNexusEssentials/extras.toml",
      "config": [
        { "key": "enabled", "default": "true", "description": "Habilita o módulo e o registro de /estrada." }
      ],
      "configCode": `[extras]
	#Habilitar o modulo de extras
	enabled = true`,
      "files": [
        { "path": "config/InfinityNexusEssentials/extras.toml", "description": "Configuração do módulo (seção [extras])." }
      ]
    },
    {
      "key": "restart",
      "name": "Restart",
      "category": "Administração e Construção",
      "icon": "fas fa-power-off",
      "desc": "Reinícios agendados por horário, avisos com contagem e salvamento automático periódico.",
      "summary": [
        "O módulo Restart reúne dois sistemas independentes: reinício automático em horários configurados (com avisos e kick) e salvamento automático periódico do mundo.",
        "Também expõe /restart para agendar ou cancelar um reinício manualmente e /save para salvar o mundo na hora.",
        "Tudo é administrativo (OP 2); o estado de agendamento fica apenas em memória."
      ],
      "details": [
        {
          "title": "Dois sistemas separados",
          "icon": "fas fa-diagram-project",
          "text": "A seção [restart] controla o reinício automático e os comandos /restart; a seção [autosave] controla o salvamento periódico e o /save. Elas têm chaves enabled próprias: desligar restart.enabled impede o reinício automático e o registro dos comandos, mas o autosave continua rodando se autosave.enabled estiver true."
        },
        {
          "title": "Horários automáticos",
          "icon": "fas fa-clock",
          "text": "times aceita horários \"HH:mm\" separados por vírgula (com dois dígitos na hora). A cada tick, quando não há reinício agendado, o módulo soma offset horas ao relógio do sistema e verifica se o horário atual está entre um minuto antes e um minuto depois de algum alvo. Se estiver, agenda o reinício para 5 minutos depois. O offset desloca o relógio usado na comparação; com -3.0, o horário configurado é lido como GMT-3 em relação ao relógio do servidor."
        },
        {
          "title": "Avisos",
          "icon": "fas fa-bullhorn",
          "text": "Os avisos são fixos e disparam no segundo exato 30, 10, 3, 2 e 1 antes do reinício, uma vez cada. A mensagem vai no chat (com %s substituído pelos segundos); title e subtitle são concatenados e enviados na action bar, não na tela de título. Com playSound, cada aviso toca um som: no de 30 segundos usa o ID de sound configurado (se vazio ou inválido, o clique padrão); nos demais, sempre o clique padrão."
        },
        {
          "title": "Execução do reinício",
          "icon": "fas fa-power-off",
          "text": "Ao chegar a zero, todos os jogadores são desconectados com kickMessage (com & convertido para §), o evento é registrado no log e o servidor chama halt(false). O agendamento e os avisos já enviados não são persistidos: reiniciar o processo zera tudo."
        },
        {
          "title": "Comando /restart",
          "icon": "fas fa-hourglass-half",
          "text": "/restart agenda para 10 segundos; /restart <segundos> aceita 1 ou mais. O comando limpa qualquer agendamento anterior antes de criar o novo, avisa os administradores e manda uma mensagem imediata a todos os jogadores. /restart cancelar desfaz o agendamento e avisa os jogadores, e /restart help mostra a ajuda. Como a verificação automática continua rodando, cancelar dentro da janela de ±1 minuto de um horário configurado faz o reinício ser reagendado no tick seguinte."
        },
        {
          "title": "Salvamento automático",
          "icon": "fas fa-floppy-disk",
          "text": "Com autosave.enabled, a cada interval minutos (1 a 60) o módulo envia startMessage na action bar com som UI_TOAST_IN e chama saveAllChunks(true, true, false) na thread do servidor. Ao terminar, envia completeMessage com UI_TOAST_OUT. O intervalo é medido em ticks do servidor, não no relógio, e uma flag isSaving evita salvamentos sobrepostos. Mensagens e sons são controlados por autosave.playSound."
        },
        {
          "title": "Comando /save",
          "icon": "fas fa-download",
          "text": "/save (OP 2) dispara o mesmo saveAllChunks(true, true, false) na thread do servidor, com mensagens de início e conclusão e tratamento de erro. /save help mostra a ajuda. É útil antes de manutenções ou de um /restart manual."
        },
        {
          "title": "Observações e divergências",
          "icon": "fas fa-triangle-exclamation",
          "text": "Os horários de aviso não são configuráveis. O agendamento automático não redefine lastWarning, mas isso só importa se o processo continuar vivo entre ciclos. O título e o subtítulo não usam a interface de título do Minecraft, e sim a action bar. No servidor de exemplo, times está como 00:00,06:00,13:15,18:00 e offset como 0.0, diferente dos padrões do código (06:00,12:00,18:00,00:00 e -3.0)."
        }
      ],
      "commands": [
        { "command": "/restart", "description": "Agenda um reinício para daqui a 10 segundos.", "access": "Admin (OP 2)" },
        { "command": "/restart <segundos>", "description": "Agenda um reinício para daqui a N segundos (mínimo 1).", "access": "Admin (OP 2)" },
        { "command": "/restart cancelar", "description": "Cancela o reinício agendado e avisa os jogadores.", "access": "Admin (OP 2)" },
        { "command": "/restart help", "description": "Mostra a ajuda do comando restart.", "access": "Admin (OP 2)" },
        { "command": "/save", "description": "Salva o mundo manualmente na hora.", "access": "Admin (OP 2)" },
        { "command": "/save help", "description": "Mostra a ajuda do comando save.", "access": "Admin (OP 2)" }
      ],
      "configFile": "config/InfinityNexusEssentials/restart.toml",
      "config": [
        { "key": "restart.enabled", "default": "true", "description": "Habilita o reinício automático e os comandos /restart." },
        { "key": "restart.times", "default": "06:00,12:00,18:00,00:00", "description": "Horários HH:mm separados por vírgula." },
        { "key": "restart.offset", "default": "-3.0", "description": "Offset em horas somado ao relógio do sistema (-12 a 12)." },
        { "key": "restart.playSound", "default": "true", "description": "Toca som nos avisos de reinício." },
        { "key": "restart.message", "default": "§cO servidor sera reiniciado em %s segundos!", "description": "Mensagem de chat dos avisos; %s é o tempo restante." },
        { "key": "restart.title", "default": "§cReinicializacao", "description": "Parte do texto enviado na action bar." },
        { "key": "restart.subtitle", "default": "§eServidor reiniciando em %s segundos", "description": "Segunda parte da action bar; %s é o tempo restante." },
        { "key": "restart.kickMessage", "default": "§cServidor reiniciando. Por favor, reconecte-se em alguns instantes!", "description": "Mensagem de kick ao reiniciar." },
        { "key": "restart.sound", "default": "(vazio)", "description": "ID de som usado apenas no aviso de 30s." },
        { "key": "autosave.enabled", "default": "true", "description": "Habilita o salvamento automático periódico." },
        { "key": "autosave.interval", "default": "5", "description": "Intervalo entre salvamentos, em minutos (1 a 60)." },
        { "key": "autosave.playSound", "default": "true", "description": "Toca sons de início e fim do salvamento." },
        { "key": "autosave.startMessage", "default": "§eSalvando o mundo...", "description": "Mensagem na action bar ao iniciar." },
        { "key": "autosave.completeMessage", "default": "§aMundo salvo com sucesso!", "description": "Mensagem na action bar ao concluir." }
      ],
      "configCode": `[restart]
	#Habilitar o modulo de reinicializacao automatica
	enabled = true
	#Horarios de reinicializacao no formato "HH:mm" separados por virgula (ex: "06:00,18:00")
	times = "06:00,12:00,18:00,00:00"
	#Offset em horas para ajuste de fuso horario (ex: -3.0 para Brasil GMT-3)
	# Default: -3.0
	# Range: -12.0 ~ 12.0
	offset = -3.0
	#Tocar som durante os avisos de reinicializacao
	playSound = true
	#Mensagem de aviso de reinicializacao
	message = "§cO servidor sera reiniciado em %s segundos!"
	#Titulo do aviso de reinicializacao
	title = "§cReinicializacao"
	#Subtitulo do aviso de reinicializacao
	subtitle = "§eServidor reiniciando em %s segundos"
	#Mensagem de kick ao reiniciar o servidor
	kickMessage = "§cServidor reiniciando. Por favor, reconecte-se em alguns instantes!"
	#Som tocado apenas no primeiro aviso, 30s antes do restart.
	#Use um ID de som, ex: "minecraft:block.note_block.bell" ou um som de resource pack.
	#Deixe vazio para usar o som padrao de clique.
	sound = ""

#Configuracoes de salvamento automatico
[autosave]
	#Habilitar salvamento automatico periodico
	enabled = true
	#Intervalo de salvamento automatico em minutos
	# Default: 5
	# Range: 1 ~ 60
	interval = 5
	#Tocar som durante os avisos de salvamento
	playSound = true
	#Mensagem de aviso quando o salvamento automatico inicia
	startMessage = "§eSalvando o mundo..."
	#Mensagem de aviso quando o salvamento automatico e concluido
	completeMessage = "§aMundo salvo com sucesso!"`,
      "files": [
        { "path": "config/InfinityNexusEssentials/restart.toml", "description": "Configuração do módulo (seções [restart] e [autosave])." }
      ]
    },
    {
      "key": "vote_restart",
      "name": "Vote Restart",
      "category": "Administração e Construção",
      "icon": "fas fa-arrows-rotate",
      "desc": "Votação iniciada por jogadores para reiniciar o servidor, com mínimo de 3 online e 33% dos votos.",
      "summary": [
        "Qualquer jogador pode iniciar ou participar de uma votação de reinício com /voterestart.",
        "São exigidos pelo menos 3 jogadores online para abrir a votação, e o reinício dispara quando os votos alcançam 33% dos jogadores online (arredondado para cima).",
        "A votação não tem tempo limite nem comando de cancelamento; ao atingir o alvo, o reinício é encadeado no módulo Restart."
      ],
      "details": [
        {
          "title": "Abertura da votação",
          "icon": "fas fa-check-to-slot",
          "text": "/voterestart exige um jogador. Se houver menos de 3 online, o comando recusa. Se não existir votação ativa, ela é iniciada e o próprio autor já registra o primeiro voto; uma mensagem é transmitida a todos. Se a votação já estiver ativa, o comando apenas registra o voto de quem ainda não votou."
        },
        {
          "title": "Contagem e limiar",
          "icon": "fas fa-percent",
          "text": "O número exigido é ceil(jogadoresOnline × 0.33), com mínimo 1, recalculado a cada voto. Na prática: 3 online exigem 1 voto; 4 a 6 exigem 2; 7 a 9 exigem 3. O limiar só é verificado quando alguém vota, então se o número de online cair e o alvo for alcançado, o reinício não dispara sozinho até o próximo voto. Votos são guardados por UUID e jogadores que saíram continuam contando."
        },
        {
          "title": "Reinício encadeado",
          "icon": "fas fa-hourglass-half",
          "text": "Ao alcançar os votos, o módulo agenda internamente um reinício para 310 segundos depois (5 min 10 s). Quando esse tempo termina, a votação é encerrada e o módulo Restart é acionado para reiniciar em mais 31 segundos. O Restart então envia os avisos de 30, 10, 3, 2 e 1 segundo antes de derrubar o servidor. O intervalo total desde o voto decisivo é de cerca de 5 min 41 s."
        },
        {
          "title": "Votos extras estendem o prazo",
          "icon": "fas fa-clock-rotate-left",
          "text": "Enquanto os 310 segundos correm, a votação continua ativa. Cada novo voto que chega com o limiar já atingido reagenda o reinício para mais 310 segundos a partir daquele momento, esticando o prazo. Depois que o prazo termina, a votação é encerrada e os votos limpos, então não há mais extensões."
        },
        {
          "title": "Cancelamento",
          "icon": "fas fa-ban",
          "text": "Não existe /voterestart cancelar. Durante os 310 segundos iniciais, /restart cancelar responde que não há reinício agendado, porque o Restart só é acionado no fim desse período. Só é possível cancelar usando /restart cancelar na janela final de 31 segundos. Se o módulo Restart estiver desativado, o agendamento final não roda e o servidor não reinicia, mas a votação ainda é encerrada."
        },
        {
          "title": "Config inoperante",
          "icon": "fas fa-triangle-exclamation",
          "text": "vote_restart.toml declara voteRestartEnabled e o registro do módulo o conhece, mas essa chave não é lida em nenhum lugar. O comando é registrado incondicionalmente pelo CommandRegister e o manager sempre faz tick. Portanto, colocar false não desativa a votação; a única forma de impedir o uso é remover ou bloquear o comando."
        },
        {
          "title": "Mensagens e permissão",
          "icon": "fas fa-bullhorn",
          "text": "O comando é liberado para todos os jogadores (sem requires), mas exige um jogador de verdade. As mensagens incluem o aviso de início, um informativo a cada voto com o placar X/Y e um aviso de sucesso quando o limiar é atingido. /voterestart help mostra a ajuda de membro. Votos e agendamento ficam só em memória e somem no restart."
        }
      ],
      "commands": [
        { "command": "/voterestart", "description": "Inicia a votação (se necessário) e registra seu voto.", "access": "Todos os jogadores (requer jogador)" },
        { "command": "/voterestart help", "description": "Mostra a ajuda da votação de reinício.", "access": "Todos os jogadores" }
      ],
      "configFile": "config/InfinityNexusEssentials/vote_restart.toml",
      "config": [
        { "key": "voteRestartEnabled", "default": "true", "description": "Declarada e registrada, mas não lida: não desativa a votação." }
      ],
      "configCode": `[VoteRestart]
	#Ativar ou desativar a votacao para reiniciar o servidor
	voteRestartEnabled = true`,
      "files": [
        { "path": "config/InfinityNexusEssentials/vote_restart.toml", "description": "Configuração do módulo (seção [VoteRestart]); a chave não tem efeito prático." }
      ]
    },
    {
      "key": "vote_skipnight",
      "name": "Vote Skipnight",
      "category": "Administração e Construção",
      "icon": "fas fa-moon",
      "desc": "Votação iniciada por jogadores para avançar o mundo até o início do dia.",
      "summary": [
        "Qualquer jogador pode iniciar ou participar de uma votação para pular a noite com /voteskipnight.",
        "São exigidos pelo menos 3 jogadores online, e a votação passa quando os votos alcançam 33% dos online (arredondado para cima).",
        "Ao passar, o tempo de todos os mundos é reposicionado para o início do ciclo diário atual, e a votação é encerrada na hora."
      ],
      "details": [
        {
          "title": "Abertura da votação",
          "icon": "fas fa-check-to-slot",
          "text": "/voteskipnight exige um jogador. Com menos de 3 online, o comando recusa. Se não houver votação ativa, ela começa, o autor registra automaticamente o primeiro voto e uma mensagem é transmitida a todos. Se já estiver ativa, o comando apenas registra o voto de quem ainda não votou."
        },
        {
          "title": "Contagem e limiar",
          "icon": "fas fa-percent",
          "text": "O número exigido é ceil(jogadoresOnline × 0.33), com mínimo 1, recalculado a cada voto. Na prática: 3 online exigem 1 voto; 4 a 6 exigem 2; 7 a 9 exigem 3. O limiar só é conferido quando alguém vota, então uma queda no número de online não dispara a votação sozinha. Votos são guardados por UUID e continuam valendo se o jogador sair."
        },
        {
          "title": "O que o comando faz",
          "icon": "fas fa-sun",
          "text": "Ao atingir o limiar, skipToDay percorre todos os mundos do servidor e reposiciona o gameTime para o múltiplo de 24000 imediatamente anterior (time - time % 24000). Isso coloca o relógio no começo do ciclo diário atual, ou seja, no amanhecer. Em seguida, a votação é encerrada e os votos limpos."
        },
        {
          "title": "Não exige que seja noite",
          "icon": "fas fa-clock",
          "text": "O comando não verifica o horário do mundo. Se for usado durante o dia, ele ainda reposiciona o tempo para o início do ciclo atual, o que pode inclusive voltar o relógio (por exemplo, de 3000 para 0). O efeito é sempre \"ir para o começo do dia\", não \"avançar para a próxima manhã\"."
        },
        {
          "title": "Sem prazo e sem cancelamento",
          "icon": "fas fa-triangle-exclamation",
          "text": "A votação não tem tempo limite: fica ativa indefinidamente até o limiar ser atingido. Não existe /voteskipnight cancelar. O estado (votação ativa, votos e UUIDs) fica só em memória e some no restart. Este sistema é independente do Vote Restart e os dois podem ficar ativos ao mesmo tempo."
        },
        {
          "title": "Config inoperante",
          "icon": "fas fa-sliders",
          "text": "vote_skipnight.toml declara voteSkipNightEnabled e o ConfigRegistry o registra, mas a chave não é lida em nenhum ponto. O comando é registrado incondicionalmente pelo CommandRegister, então definir false não desativa a votação."
        },
        {
          "title": "Mensagens e permissão",
          "icon": "fas fa-bullhorn",
          "text": "O comando é liberado para todos os jogadores (sem requires), mas exige um jogador de verdade para votar. As mensagens incluem o anúncio de início, o placar X/Y a cada voto e o aviso de sucesso quando o limiar é alcançado. /voteskipnight help mostra a ajuda de membro."
        }
      ],
      "commands": [
        { "command": "/voteskipnight", "description": "Inicia a votação (se necessário) e registra seu voto.", "access": "Todos os jogadores (requer jogador)" },
        { "command": "/voteskipnight help", "description": "Mostra a ajuda da votação para pular a noite.", "access": "Todos os jogadores" }
      ],
      "configFile": "config/InfinityNexusEssentials/vote_skipnight.toml",
      "config": [
        { "key": "voteSkipNightEnabled", "default": "true", "description": "Declarada e registrada, mas não lida: não desativa a votação." }
      ],
      "configCode": `[VoteSkipNight]
	#Ativar ou desativar a votacao para pular a noite
	voteSkipNightEnabled = true`,
      "files": [
        { "path": "config/InfinityNexusEssentials/vote_skipnight.toml", "description": "Configuração do módulo (seção [VoteSkipNight]); a chave não tem efeito prático." }
      ]
    },

    {
      "key": "login",
      "name": "Login",
      "category": "Conta e Segurança",
      "icon": "fas fa-key",
      "desc": "Registro e login com senha, congelamento pré-login, timeout, auto-login por IP e verificação via Discord.",
      "summary": [
        "O módulo Login protege o servidor exigindo que cada jogador se registre e faça login com senha antes de jogar.",
        "Enquanto não estiver logado, o jogador fica congelado, invulnerável e com ações, chat, crafting e comandos bloqueados.",
        "O registro pode exigir verificação por um bot Discord via TCP, e o auto-login dispensa a senha quando o IP coincide ou quando a sessão anterior ainda é válida."
      ],
      "details": [
        {
          "title": "Fluxo de entrada",
          "icon": "fas fa-door-open",
          "text": "Ao entrar, o módulo repara abilities possivelmente corrompidas e, se o jogador já tem conta, atualiza o início do tempo de login. Com auto-login válido, ele entra direto; caso contrário, é congelado e recebe a instrução de usar /login. Quem ainda não tem conta também é congelado e recebe a instrução de usar /register. O desbloqueio acontece no login/registro bem-sucedido ou no auto-login."
        },
        {
          "title": "Congelamento",
          "icon": "fas fa-snowflake",
          "text": "Congelar guarda posição, rotação, modo de jogo, velocidade de caminhada e estado de voo; em seguida coloca o jogador em SURVIVAL, invulnerável, sem voo e com velocidade 0. A cada tick o jogador congelado é teleportado de volta à posição original. Ao descongelar, tudo é restaurado; ao sair, as abilities são restauradas antes do save para não gravar velocidade 0 no arquivo do jogador."
        },
        {
          "title": "Ações bloqueadas antes do login",
          "icon": "fas fa-ban",
          "text": "Jogador congelado e não logado não pode interagir com blocos ou entidades, quebrar ou colocar blocos, usar itens, dropar itens, pegar itens do chão, enviar mensagens no chat ou usar comandos. A única exceção de comando é login e register. Se ele abrir uma bancada e colocar itens no grid de crafting, o container é fechado com aviso."
        },
        {
          "title": "Registro com Discord",
          "icon": "fas fa-link",
          "text": "/register <discordID> <senha> abre uma conexão TCP simples (sem TLS) com o bot configurado, envia \"discordId:nick\" e espera uma linha de resposta. SUCCESS:<usuário> registra a conta, grava o Discord ID e libera o jogador; NOT_FOUND e ERROR:<msg> viram mensagens de erro. O ID só é validado por tamanho mínimo de 17 caracteres no mod; a validação real fica com o bot. A operação roda em thread separada e o comando responde antes do fim."
        },
        {
          "title": "Registro sem Discord",
          "icon": "fas fa-user-plus",
          "text": "/register <senha> só funciona quando requireDiscordId está false. Ele cria a conta com o nick atual, autentica na hora e descongela o jogador. Com a exigência ligada (padrão), esse comando é recusado e o jogador precisa usar a forma com Discord ID."
        },
        {
          "title": "Senhas e tentativas",
          "icon": "fas fa-lock",
          "text": "As contas ficam em login/users.json com a chave do nick em minúsculas. A senha é guardada como hash SHA-256 em hexadecimal, sem salt. /login <senha> compara o hash; ao errar, incrementa e salva as tentativas. Depois de maxLoginAttempts falhas, o jogador fica bloqueado até passar attemptResetTime desde a última falha; o aviso mostra minutos e segundos restantes. Acertar zera as tentativas e atualiza o IP salvo."
        },
        {
          "title": "Timeout de login",
          "icon": "fas fa-hourglass-end",
          "text": "Um tick verifica contas registradas que ainda não estão logadas e desconecta quem passou de loginTimeout desde o início do login (atualizado no join). Jogadores sem conta não têm UserData e por isso nunca são kickados por esse timeout: eles podem permanecer congelados indefinidamente até se registrarem."
        },
        {
          "title": "Auto-login",
          "icon": "fas fa-wand-magic-sparkles",
          "text": "Com autoLoginEnabled, o jogador entra sem senha se o IP atual bater com o salvo respeitando autoLoginIpv4Prefix/autoLoginIpv6Prefix (32/128 = exato). Também vale a janela autoLoginSessionTimeout após sair logado, que ignora o IP e protege a conta apenas pelo nick. O IP é atualizado a cada login/auto-login bem-sucedido. IPs indisponíveis só são aceitos no servidor integrado (singleplayer/LAN), nunca no dedicado."
        },
        {
          "title": "Trocar senha e desregistrar",
          "icon": "fas fa-user-pen",
          "text": "/changepassword <senha-atual> <nova-senha> exige a senha atual correta e não aplica regras de complexidade. /unregister <jogador> é OP 2, exige um jogador executando, apaga a conta, remove as linhas do jogador em login/discord_registrations.txt e desconecta o alvo se estiver online. O código prevê auto-desregistro, mas o comando já exige OP 2, então jogadores comuns não conseguem usá-lo nem para si."
        },
        {
          "title": "Config e risco de lockout",
          "icon": "fas fa-triangle-exclamation",
          "text": "login.enabled controla apenas o registro de /login, /register, /changepassword e /unregister. O congelamento, o bloqueio de ações, o auto-login e o timeout continuam ativos mesmo com enabled=false, então desligar o módulo sem outra forma de login deixa os jogadores presos. A integração usa discord.toml separado, e o ConfigRegistry registra os dois arquivos sob a mesma chave login. No servidor de exemplo, loginTimeout está em 60 (padrão do código: 5) e discord.toml aponta para um bot externo."
        }
      ],
      "commands": [
        { "command": "/login <senha>", "description": "Autentica a conta e descongela o jogador.", "access": "Todos os jogadores (requer jogador)" },
        { "command": "/login help", "description": "Mostra a ajuda de login (admin ou membro conforme a permissão).", "access": "Todos os jogadores" },
        { "command": "/register <discordID> <senha>", "description": "Registra a conta após verificar o Discord ID no bot.", "access": "Todos os jogadores (requer jogador)" },
        { "command": "/register <senha>", "description": "Registra sem Discord; só funciona com requireDiscordId=false.", "access": "Todos os jogadores (requer jogador)" },
        { "command": "/changepassword <senha-atual> <nova-senha>", "description": "Troca a senha da conta logada.", "access": "Todos os jogadores (requer jogador)" },
        { "command": "/unregister <jogador>", "description": "Apaga a conta e desconecta o alvo, se online.", "access": "Admin (OP 2, requer jogador)" }
      ],
      "configFile": "config/InfinityNexusEssentials/login.toml e discord.toml",
      "config": [
        { "key": "login.enabled", "default": "true", "description": "Registra os comandos do módulo; não desliga o congelamento." },
        { "key": "login.autoLoginEnabled", "default": "true", "description": "Permite login automático por IP ou pela janela de sessão." },
        { "key": "login.autoLoginIpv4Prefix", "default": "32", "description": "Bits do IPv4 que precisam coincidir (32 = exato)." },
        { "key": "login.autoLoginIpv6Prefix", "default": "128", "description": "Bits do IPv6 que precisam coincidir (128 = exato)." },
        { "key": "login.autoLoginSessionTimeout", "default": "5", "description": "Minutos de reconexão sem senha após sair logado (0 desativa)." },
        { "key": "login.loginTimeout", "default": "5", "description": "Minutos antes de kickar uma conta registrada que não logou." },
        { "key": "login.maxLoginAttempts", "default": "3", "description": "Tentativas de senha errada antes do bloqueio temporário." },
        { "key": "login.attemptResetTime", "default": "10", "description": "Minutos para zerar as tentativas falhas." },
        { "key": "login.requireDiscordId", "default": "true", "description": "Exige Discord ID no registro." },
        { "key": "discord.enabled", "default": "true", "description": "Habilita a verificação via bot Discord." },
        { "key": "discord.serverIp", "default": "localhost", "description": "Host do bot de verificação (não é o Discord oficial)." },
        { "key": "discord.serverPort", "default": "12345", "description": "Porta TCP do bot de verificação." },
        { "key": "discord.connectionTimeout", "default": "5000", "description": "Timeout de conexão com o bot, em ms." },
        { "key": "discord.socketTimeout", "default": "10000", "description": "Timeout de leitura do socket, em ms." }
      ],
      "configCode": `# login.toml
[login]
	#Habilitar o modulo de Login
	enabled = true
	#Login automatico quando o IP atual for igual ao do ultimo login
	#Jogadores que sairem logados tambem podem reconectar dentro da janela de sessao
	#Desative em servidores atras de proxy: o proxy pode fazer todos os jogadores aparecerem com o mesmo IP
	autoLoginEnabled = true
	#Quantidade de bits do IPv4 que precisam coincidir para o login automatico
	#32 = IP exato (recomendado)
	#24 = mesma rede /24 (permite vizinhos do provedor; menos seguro)
	#16 = mesma rede /16 (muito permissivo; nao recomendado)
	#O IP salvo e atualizado a cada login/auto-login bem-sucedido
	# Default: 32
	# Range: 16 ~ 32
	autoLoginIpv4Prefix = 32
	#Quantidade de bits do IPv6 que precisam coincidir para o login automatico
	#128 = IP exato (recomendado)
	#64 = mesma rede /64 (tolera enderecos temporarios de privacidade do IPv6)
	# Default: 128
	# Range: 48 ~ 128
	autoLoginIpv6Prefix = 128
	#Tempo em minutos que o jogador pode reconectar apos sair logado
	#sem precisar digitar a senha, mesmo se o IP mudou (ex.: queda de internet).
	#A janela comeca a contar no momento em que o jogador desconecta.
	#0 desativa esse recurso.
	#Atencao: nesse periodo a conta fica protegida apenas pelo nick, nao pelo IP.
	# Default: 5
	# Range: 0 ~ 1440
	autoLoginSessionTimeout = 5
	#Tempo limite para login em minutos
	# Default: 5
	# Range: 1 ~ 60
	loginTimeout = 5
	#Numero maximo de tentativas de login falhas
	# Default: 3
	# Range: 1 ~ 10
	maxLoginAttempts = 3
	#Tempo para resetar tentativas falhas em minutos
	# Default: 10
	# Range: 1 ~ 1440
	attemptResetTime = 10
	#Exigir Discord ID no registro
	requireDiscordId = true

# discord.toml
[discord]
	#Habilitar a integracao com Discord
	enabled = true
	#IP/host do BOT de verificacao Discord (nao e o Discord oficial)
	#O bot precisa estar acessivel a partir deste servidor Minecraft
	serverIp = "localhost"
	#Porta TCP em que o bot de verificacao escuta
	# Default: 12345
	# Range: 1 ~ 65535
	serverPort = 12345
	#Tempo limite de conexao em milissegundos
	# Default: 5000
	# Range: 1000 ~ 30000
	connectionTimeout = 5000
	#Tempo limite do socket em milissegundos
	# Default: 10000
	# Range: 5000 ~ 60000
	socketTimeout = 10000`,
      "files": [
        { "path": "config/InfinityNexusEssentials/login.toml", "description": "Configuração do login (seção [login])." },
        { "path": "config/InfinityNexusEssentials/discord.toml", "description": "Configuração do bot de verificação (seção [discord])." },
        { "path": "config/InfinityNexusEssentials/login/users.json", "description": "Contas registradas: nick minúsculo → dados, incluindo o hash SHA-256 da senha." },
        { "path": "config/InfinityNexusEssentials/login/discord_registrations.txt", "description": "Linhas uuid:nick:discordId dos registros feitos via Discord." }
      ]
    },
    {
      "key": "permissions",
      "name": "Permissions",
      "category": "Conta e Segurança",
      "icon": "fas fa-user-shield",
      "desc": "Permissões extras por jogador, limites numéricos de homes e leilão, e consulta de nodes extras e de cargos.",
      "summary": [
        "O módulo Permissions centraliza as permissões extras por jogador, que se somam às permissões herdadas dos cargos.",
        "O /permission permite conceder e remover nodes exatos, definir ou somar limites numéricos (home.limit, home.slots, auction.limit) e consultar o que o jogador tem.",
        "Tudo fica em permissions/unified_permissions.json; os outros módulos consultam essas permissões em tempo real, sem evento de entrada."
      ],
      "details": [
        {
          "title": "Armazenamento",
          "icon": "fas fa-database",
          "text": "PermissionManager é um singleton carregado sob demanda na primeira consulta. O arquivo permissions/unified_permissions.json guarda um objeto por jogador com a lista permissions; ela é um LinkedHashSet, então mantém a ordem de inserção e não aceita duplicatas. Todo node é normalizado para minúsculas e sem espaços nas pontas antes de ser gravado ou comparado. O arquivo inteiro é reescrito a cada add, remove ou mudança numérica; se não existir, ele é criado no primeiro carregamento."
        },
        {
          "title": "Nodes exatos e consulta",
          "icon": "fas fa-list-check",
          "text": "/permission set <jogador> <node> concede um node exato; o valor booleano opcional só define se concede ou remove. add tenta adicionar e remove tenta remover o mesmo node, e repetir a operação falha com aviso. check mostra se o node vem de permissão extra, de cargo, de ambos ou de nenhum. list sem argumento mostra apenas jogadores com permissões extras; list <jogador> mostra os nodes extras daquele jogador. Nenhuma listagem inclui nodes herdados de cargos."
        },
        {
          "title": "Limites numéricos",
          "icon": "fas fa-calculator",
          "text": "Os prefixos numéricos reconhecidos são home.limit., home.public.limit., home.slots., home.public.slots. e auction.limit. O sufixo precisa ser um inteiro. set substitui todos os nodes do prefixo por um único valor e remove o limite quando o valor é 0; add soma ao maior valor atual; subtract subtrai (nunca abaixo de 0) e remove o node se chegar a 0; remove apaga qualquer node do prefixo. add e subtract exigem valor maior que zero. Em remove, o prefixo puro (home.limit) também é aceito; em set e add ele falha por não ter valor numérico. Valores negativos são rejeitados em set, add e subtract."
        },
        {
          "title": "Cargos, kits e sugestões",
          "icon": "fas fa-sitemap",
          "text": "PermissionService combina permissão extra e cargo: hasPermission retorna verdadeiro se o node estiver no jogador ou em qualquer cargo efetivo, incluindo cargos pais (com proteção contra ciclos). Kits usam o node kit.<id> em minúsculas. /permission nodes e as sugestões do comando listam os 7 nodes embutidos, 5 exemplos numéricos, todos os nodes de todos os cargos e todos os nodes de kits existentes."
        },
        {
          "title": "Onde as permissões são usadas",
          "icon": "fas fa-diagram-project",
          "text": "home.limit e home.public.limit entram no limite base (vence o maior entre padrão, jogador e cargo) e home.slots / home.public.slots são somados como slots comprados. auction.limit é o máximo entre jogador e cargo; sem node (0) o jogador não anuncia. fly.use libera /fly e o compartilhamento para não-OPs, warp.vip libera warps VIP, teleport.instant remove a espera de teleportes, anunciar.use libera /anunciar para jogadores e spec.inv/spec.enderchest liberam /inv e /enderchest (OP 2 também passa). auction.sell.direct está declarado e aparece nas listas, mas nenhum módulo o consulta no momento."
        },
        {
          "title": "Nomes, offline e duplicidade",
          "icon": "fas fa-user-tag",
          "text": "O nome do jogador é preservado como digitado no comando; só jogadores online têm o nome corrigido para a capitalização real. Como não há normalização de caixa nas chaves nem evento de entrada, o mesmo jogador pode acabar com entradas separadas como Dev e dev, e comandos em jogadores offline podem criar entradas fantasmas. Essas entradas fantasmas não aparecem em /permission list se não tiverem nodes, mas continuam no arquivo quando algo é salvo."
        },
        {
          "title": "Formato legado",
          "icon": "fas fa-code-branch",
          "text": "O código anterior guardava no mesmo arquivo campos como homeLimit, publicHomeLimit, auctionLimit, hasInstantTeleport, hasVipWarpAccess, hasFlyPermission e hasDirectSellPermission. A implementação atual lê apenas o array permissions e ignora esses campos, sem migração. O unified_permissions.json do servidor de exemplo só tem o formato antigo, então essas concessões entram como vazias; a primeira alteração regrava o arquivo e apaga os campos antigos."
        },
        {
          "title": "Configuração e desligamento",
          "icon": "fas fa-toggle-on",
          "text": "permissions.toml tem só permissionsEnabled. O comando /permission é registrado de qualquer forma, mas o requires exige permissionsEnabled e OP 2; com o módulo desligado ele fica inutilizável. Desligar não apaga nem desativa os nodes já gravados: PermissionManager continua carregando o JSON e os outros módulos continuam consultando PermissionService, então permissões extras e limites seguem valendo. A config também não tem efeito sobre cargos, que são consultados separadamente."
        }
      ],
      "commands": [
        { "command": "/permission set <jogador> <permissão> [true|false]", "description": "Concede um node exato ou define/remove um limite numérico; sem o booleano, concede.", "access": "Admin (OP 2)" },
        { "command": "/permission add <jogador> <permissão>", "description": "Soma valor a um limite numérico ou adiciona um node exato.", "access": "Admin (OP 2)" },
        { "command": "/permission subtract <jogador> <permissão>", "description": "Subtrai valor de um limite numérico (mínimo 0) ou remove um node exato.", "access": "Admin (OP 2)" },
        { "command": "/permission remove <jogador> <permissão>", "description": "Remove um node exato ou todos os nodes numéricos do prefixo informado.", "access": "Admin (OP 2)" },
        { "command": "/permission check <jogador> <permissão>", "description": "Mostra se o node vem de permissão extra, de cargo, de ambos ou de nenhum.", "access": "Admin (OP 2)" },
        { "command": "/permission list", "description": "Lista apenas jogadores que têm permissões extras.", "access": "Admin (OP 2)" },
        { "command": "/permission list <jogador>", "description": "Lista as permissões extras do jogador, sem incluir cargos.", "access": "Admin (OP 2)" },
        { "command": "/permission nodes", "description": "Lista nodes embutidos, exemplos numéricos, nodes de cargos e nodes de kits.", "access": "Admin (OP 2)" },
        { "command": "/permission help", "description": "Mostra a página de ajuda de administração.", "access": "Admin (OP 2)" }
      ],
      "configFile": "config/InfinityNexusEssentials/permissions.toml",
      "config": [
        { "key": "Permissions.permissionsEnabled", "default": "true", "description": "Permite usar /permission; não desativa os nodes já gravados." }
      ],
      "configCode": `[Permissions]
	#Ativar ou desativar o modulo de permissoes unificadas
	permissionsEnabled = true`,
      "files": [
        { "path": "config/InfinityNexusEssentials/permissions.toml", "description": "Configuração do módulo (seção [Permissions])." },
        { "path": "config/InfinityNexusEssentials/permissions/unified_permissions.json", "description": "Mapa nick → objeto com a lista permissions de nodes extras." }
      ]
    }
  ],
  "info": [
    { "icon": "fas fa-tag", "label": "Nome", "value": "Infinity Nexus Essentials" },
    { "icon": "fas fa-barcode", "label": "ID", "value": "infinity_nexus_essentials" },
    { "icon": "fas fa-gem", "label": "Categoria", "value": "Utilidades" },
    { "icon": "fas fa-user", "label": "Autor", "value": "Reavik" },
    { "icon": "fas fa-cubes", "label": "Módulos", "value": "31" }
  ]
};
