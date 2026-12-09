// Dados do mod Infinity Nexus Ruin. Schema: mod, lore, sections (render/groups/entries), machines, config, commands e info.
window.RUIN_DATA = {
  "mod": {
    "name": "Infinity Nexus Ruin",
    "id": "infinity_nexus_ruin",
    "category": "Aventura",
    "author": "Reavik",
    "curseId": 1861124
  },
  "prints": [
    {
      "src": "../assets/ruin/prints/2026-12-07_11.00.14.png",
      "alt": "Visão geral da sala inicial da ruína com estruturas de cobre",
      "caption": "Sala inicial da ruína: corredores de cobre, vitrais, iluminação e estações de trabalho."
    },
    {
      "src": "../assets/ruin/prints/2026-12-07_10.41.51.png",
      "alt": "Sala inicial com o Brush Merchant e o Ruin Trader",
      "caption": "Os comerciantes da sala inicial: Brush Merchant (esquerda) e Ruin Trader (direita)."
    },
    {
      "src": "../assets/ruin/prints/2026-12-07_10.42.25.png",
      "alt": "Menu de trocas do Ruin Trader mostrando Chaves da Ruína por moedas",
      "caption": "Ruin Trader: chaves da ruína de vários tiers compradas com Ruin Coins."
    },
    {
      "src": "../assets/ruin/prints/2026-12-07_10.42.42.png",
      "alt": "Menu de trocas do Brush Merchant com escovas",
      "caption": "Brush Merchant: escovas, incluindo a Efficient Brush (5x1), para escavação arqueológica."
    },
    {
      "src": "../assets/ruin/prints/2026-12-07_10.43.00.png",
      "alt": "Menu de habilidades com compra de ponto de habilidade",
      "caption": "Menu de Skills: compre pontos de habilidade com Ruin Coins."
    },
    {
      "src": "../assets/ruin/prints/2026-11-29_20.31.55.png",
      "alt": "Parede de deepslate reforçada com bloco suspeito",
      "caption": "Paredes da ruína com blocos suspeitos de areia e cascalho para escavar."
    },
    {
      "src": "../assets/ruin/prints/2026-12-07_10.43.26.png",
      "alt": "Porta da ruína trancada exigindo uma Chave da Ruína",
      "caption": "Porta da ruína trancada: clique com a Chave da Ruína para abrir a passagem."
    },
    {
      "src": "../assets/ruin/prints/2026-12-07_10.43.38.png",
      "alt": "Corredor da ruína com mobs",
      "caption": "Corredores são guardados por mobs que precisam ser derrotados antes de avançar."
    },
    {
      "src": "../assets/ruin/prints/2026-12-07_10.46.50.png",
      "alt": "Estátua de golem de cobre na sala inicial",
      "caption": "Estátua de Copper Golem de cobre encerado na sala inicial."
    },
    {
      "src": "../assets/ruin/prints/2026-12-07_10.59.34.png",
      "alt": "Golem de cobre companheiro despertado seguindo o jogador",
      "caption": "O golem de cobre companheiro desperta e passa a seguir o jogador."
    },
    {
      "src": "../assets/ruin/prints/2026-12-07_10.59.49.png",
      "alt": "Respawn Anchor na sala da ruína com o golem companheiro",
      "caption": "Respawn Anchor usado como ponto de retorno dentro da ruína."
    },
    {
      "src": "../assets/ruin/prints/2026-12-07_11.00.01.png",
      "alt": "Sala ampla da ruína com pilares de cobre e iluminação",
      "caption": "Salas maiores combinam pilares de cobre, lanternas e estações de trabalho."
    }
  ],
  "lore": {
    "title": "Lore",
    "icon": "fas fa-book",
    "desc": "A história da Ruína é contada em seis capítulos e cinco registros recuperados do reino dos golens. Comece pela Era da Expansão e siga até o surgimento do Mercador das Chaves.",
    "groups": [
      {
        "title": "Capítulos",
        "icon": "fas fa-scroll",
        "desc": "A ascensão e o colapso da civilização de cobre.",
        "entries": [
          {
            "title": "Capítulo I · A Era da Expansão",
            "meta": "Os Trabalhadores de Cobre",
            "text": "Muito antes das civilizações atuais, existiu um reino construído nas profundezas da terra. Seus habitantes eram golens de cobre: criaturas artificiais dotadas de inteligência, propósito e uma capacidade extraordinária de transformar o ambiente ao seu redor.\n\nO cobre formava seus corpos. No centro de cada um repousava um núcleo de ametista, responsável por manter suas funções e sustentar sua consciência. A ametista não era apenas uma fonte de energia: era o coração de cada golem. Sua qualidade e capacidade determinavam quanto poder ele podia armazenar e utilizar.\n\nMovidos pela necessidade de encontrar os materiais que mantinham sua sociedade viva, os golens abriram túneis cada vez mais extensos. Construíram ferrovias subterrâneas, estações de mineração, oficinas e enormes complexos industriais. O reino crescia a cada nova descoberta de cobre e ametista.\n\nCom o tempo, escavar deixou de ser apenas uma tarefa: tornou-se a base de toda a sua civilização.\n\nTrilhos conectavam regiões distantes, carrinhos transportavam minérios e máquinas mantinham a expansão mesmo quando nenhum golem estava por perto.\n\nO segredo da cera\n\nHavia, porém, uma fraqueza que ameaçava todos eles. Seus corpos de cobre oxidavam com o passar do tempo, prejudicando movimentos e mecanismos. A manutenção constante era indispensável.\n\nApós muitas experiências, descobriram que a cera produzida pelas abelhas podia proteger o cobre da oxidação. Uma fina camada aplicada ao corpo preservava suas superfícies e prolongava sua vida útil. A descoberta mudou a sociedade: os golens passaram a criar abelhas em apiários próprios e a produzir cera em escala.\n\nAs abelhas tornaram-se parte essencial do reino. A cera era tão importante para a preservação dos habitantes quanto o cobre era para sua construção e a ametista para sua existência."
          },
          {
            "title": "Capítulo II · A Era dos Cristais",
            "meta": "O Coração de uma Civilização",
            "text": "Os golens descobriram que a ametista podia fazer muito mais do que alimentar seus próprios corpos. Quando trabalhada e conectada por mecanismos especiais, ela era capaz de armazenar e transmitir energia por grandes distâncias.\n\nAssim nasceu uma rede que ligava as principais instalações do reino. A energia dos cristais passou a movimentar máquinas de escavação, alimentar fundições, iluminar túneis, operar sistemas de transporte e manter estações onde os golens podiam recarregar seus núcleos.\n\nAs instalações cresceram em complexidade.\n\nAlgumas máquinas trabalhavam sem interrupção, outras coordenavam o transporte de recursos entre setores inteiros. A ametista tornou-se o centro de toda a infraestrutura: cada nova descoberta permitia construir mais, alcançar regiões mais profundas e ampliar a rede.\n\nO reino prosperava. Seus habitantes acreditavam ter encontrado uma forma de manter sua civilização ativa por eras."
          },
          {
            "title": "Capítulo III · A Descoberta",
            "meta": "Algo nas Profundezas",
            "text": "Durante uma escavação de rotina, uma equipe encontrou algo que não se parecia com qualquer minério ou formação natural conhecida. Os primeiros registros descrevem uma presença estranha, difícil de medir e impossível de classificar.\n\nOs golens não sabiam o que haviam encontrado. Não conheciam sua origem, não compreendiam sua natureza e não tinham motivos para imaginar que aquela descoberta colocaria todo o reino em perigo. A princípio, trataram o achado como mais um mistério a ser estudado.\n\nEntão começaram os incidentes. Máquinas desligavam sem explicação.\n\nTrilhos perdiam energia. Núcleos apresentavam consumo anormal. Equipes inteiras deixavam de responder aos chamados. Em pouco tempo, setores completos ficaram silenciosos.\n\nA força desconhecida avançava pelos túneis como uma fome sem fim. Onde chegava, a energia desaparecia. Os golens tentaram interromper seu avanço, mas descobriram que seus próprios sistemas podiam ser usados contra eles. Quanto mais dependiam da rede para reagir, mais vulneráveis se tornavam."
          },
          {
            "title": "Capítulo IV · O Último Alerta",
            "meta": "O Protocolo de Isolamento",
            "text": "Quando a ameaça alcançou as instalações centrais, os administradores do reino autorizaram o protocolo de emergência máxima.\n\nO maior sinal de alerta já construído pelos golens foi acionado, e seu som percorreu os túneis, estações e cidades subterrâneas.\n\nA ordem era clara: todas as portas de contenção deveriam ser fechadas. As conexões entre os setores seriam interrompidas, as ferrovias parariam e as regiões ameaçadas seriam isoladas do restante do reino.\n\nOs golens acreditavam que, separando as áreas atingidas, impediriam a propagação daquela força. Não perceberam, porém, que os sistemas de contenção ainda dependiam da mesma rede energética que alimentava suas instalações.\n\nAo executar o protocolo, ativaram simultaneamente mecanismos conectados por toda a infraestrutura. A força desconhecida encontrou acesso à energia armazenada e começou a extraí-la através da própria tecnologia dos golens.\n\nUma descarga percorreu a rede. O curto-circuito se espalhou de instalação em instalação. Geradores falharam, sistemas de distribuição foram danificados e as estações de recarga pararam.\n\nEm um único evento, o reino perdeu a capacidade de sustentar seus habitantes."
          },
          {
            "title": "Capítulo V · O Silêncio",
            "meta": "Quando os Núcleos se Apagaram",
            "text": "Sem energia para recarregar seus corações, os golens começaram a enfraquecer. Alguns permaneceram ativos por dias; outros, por semanas.\n\nTentaram conservar o pouco que restava em seus núcleos, mas não havia mais uma rede funcional para restaurá-los.\n\nA cera ainda protegia seus corpos, mas não podia devolver a energia perdida. Com o passar do tempo, as camadas protetoras se desgastaram. O cobre voltou a oxidar, os movimentos ficaram lentos e os mecanismos internos deixaram de responder.\n\nUm a um, os golens pararam. Máquinas ficaram abandonadas no meio de suas tarefas. Carrinhos permaneceram nos trilhos. Apiários foram deixados para trás.\n\nAs luzes das instalações se apagaram, e o reino que antes vibrava com o som de suas máquinas mergulhou no silêncio.\n\nAs portas de contenção permaneceram fechadas. Os registros foram esquecidos. E a força que havia provocado o colapso deixou para trás uma pergunta que nenhum golem conseguiu responder: ela ainda estava lá?"
          },
          {
            "title": "Capítulo VI · A Era dos Exploradores",
            "meta": "O Mercador das Chaves",
            "text": "Muitas eras se passaram. As instalações dos golens foram soterradas, esquecidas e confundidas com ruínas de uma civilização que ninguém conseguia identificar. Seus túneis continuaram escondidos, e as portas de contenção resistiram ao tempo.\n\nAté que um aldeão encontrou, por acaso, uma antiga instalação de transporte. Entre mecanismos ainda parcialmente funcionais, descobriu um dispositivo capaz de abrir passagem para um lugar que não constava em nenhum mapa conhecido: a dimensão onde repousava o reino dos golens.\n\nO aldeão conseguiu atravessar e encontrou as primeiras chaves antigas. Logo percebeu que elas eram reconhecidas pelos sistemas de segurança das ruínas e permitiam abrir acessos que, de outra forma, permaneceriam fechados.\n\nMas ele não conseguia explorar livremente aquele lugar. O transporte era instável, os acessos eram limitados e algumas áreas exigiam chaves específicas. Em vez de arriscar permanecer naquele mundo, decidiu negociar o que havia encontrado.\n\nAssim surgiu o Mercador das Chaves. Ele vende acessos aos aventureiros, que podem entrar nas ruínas e recuperar os vestígios de uma civilização perdida. O aldeão nunca conta tudo o que sabe sobre sua descoberta — e talvez nem ele compreenda inteiramente o lugar ao qual encontrou uma passagem."
          }
        ]
      },
      {
        "title": "Registros Recuperados",
        "icon": "fas fa-bookmark",
        "desc": "Anotações encontradas nas ruínas, em ordem cronológica.",
        "entries": [
          {
            "title": "Registro 014 · Era da Expansão",
            "meta": "Relato recuperado",
            "text": "“A nova linha ferroviária foi concluída. Conseguimos conectar a mina oriental à refinaria central. A produção de ametista aumentou. O conselho aprovou a expansão de mais três setores.”"
          },
          {
            "title": "Registro 087 · Pesquisa de Conservação",
            "meta": "Relato recuperado",
            "text": "“A aplicação de cera demonstrou resultados extraordinários. Nenhum sinal significativo de oxidação foi detectado nos corpos tratados. As abelhas serão transferidas para instalações maiores.”"
          },
          {
            "title": "Registro 231 · Expedição Profunda",
            "meta": "Relato recuperado",
            "text": "“Encontramos algo. Não consta em nenhum mapa geológico. Os sensores não conseguem determinar sua composição. A equipe solicitou autorização para continuar a escavação.”"
          },
          {
            "title": "Registro 249 · Emergência",
            "meta": "Relato recuperado",
            "text": "“A unidade 17 parou de responder. A unidade 21 apresenta consumo anormal de energia. Acreditamos que seja uma falha na rede. Solicito isolamento imediato dos setores inferiores.”"
          },
          {
            "title": "Registro 250 · Último Alerta",
            "meta": "Relato recuperado",
            "text": "“PROTOCOLO DE ISOLAMENTO TOTAL AUTORIZADO. TODAS AS PORTAS DEVEM SER FECHADAS. NÃO TENTEM RESTABELECER A CONEXÃO COM A REDE CENTRAL. A ANOMALIA ESTÁ UTILIZANDO NOSSOS PRÓPRIOS NÚCLEOS.”"
          }
        ]
      }
    ],
    "note": "Os textos reproduzem os livros encontrados nas ruínas. A seção fica recolhida por padrão para não interromper a leitura das mecânicas."
  },
  "sections": [
    {
      "key": "blocos",
      "title": "Blocos",
      "icon": "fas fa-cube",
      "kind": "blocks",
      "render": "grid",
      "desc": "Blocos usados na ruína. Passe o mouse sobre um card para ver como obter e para que serve.",
      "groups": [
        {
          "key": "portal",
          "title": "Portal",
          "icon": "fas fa-door-open",
          "desc": "O marcador de portal padrão é um composter coberto por carpete.",
          "entries": [
            {
              "name": "Composter",
              "src": "../assets/ruin/blocks/composter.png",
              "alt": "Composter usado como marcador do portal",
              "type": "image",
              "sub": "Marcador do portal",
              "obtain": "Coloque um composter e cubra com um carpete. Fique em cima por 5 segundos para entrar ou sair da ruína.\nO bloco é configurável em portalMarkerBlock (padrão minecraft:composter)."
            }
          ]
        },
        {
          "key": "portas",
          "title": "Portas e Âncoras",
          "icon": "fas fa-door-closed",
          "desc": "Blocos que formam o vão da porta e alinham as salas. A porta abre com uma Chave da Ruína.",
          "entries": [
            {
              "name": "Dispenser",
              "src": "../assets/ruin/blocks/dispenser.png",
              "alt": "Dispenser usado como porta da ruína",
              "type": "image",
              "sub": "Porta",
              "obtain": "Ejetor no vão de cada porta. Clique com o botão direito segurando uma Chave da Ruína para abrir a sala.\nAo abrir, as barreiras, o ejetor e a lodestone são removidos num raio de 4 blocos (9x9x9).\nSe não houver espaço para a próxima sala, o ejetor é selado com bedrock."
            },
            {
              "name": "Lodestone",
              "src": "../assets/ruin/blocks/lodestone.png",
              "alt": "Lodestone usada como âncora de porta",
              "type": "image",
              "sub": "Âncora",
              "obtain": "Bloco de ancoragem colocado atrás do ejetor, no lado interno da sala.\nÉ detectado automaticamente nos templates .nbt e usado para alinhar as salas porta com porta."
            },
            {
              "name": "Bedrock",
              "src": "../assets/ruin/blocks/bedrock.png",
              "alt": "Bedrock selando uma porta sem espaço",
              "type": "image",
              "sub": "Porta selada",
              "obtain": "Quando não existe sala que caiba no espaço livre, o ejetor é substituído por bedrock.\nA porta fica selada permanentemente (configurável apenas por código)."
            }
          ]
        },
        {
          "key": "escavacao",
          "title": "Escavação",
          "icon": "fas fa-brush",
          "desc": "Areia e cascalho preenchem as salas; parte vira bloco suspeito, que rende loot ao ser escovado.",
          "entries": [
            {
              "name": "Areia",
              "src": "../assets/ruin/blocks/sand.png",
              "alt": "Areia",
              "type": "image",
              "sub": "Quebrável",
              "obtain": "Pode ser quebrada com a mão vazia dentro da ruína.\nChance de 5% de dropar 1 Moeda da Ruína (config coinChance e coinAmount).\nTambém pode virar areia suspeita ao gerar a sala."
            },
            {
              "name": "Cascalho",
              "src": "../assets/ruin/blocks/gravel.png",
              "alt": "Cascalho",
              "type": "image",
              "sub": "Quebrável",
              "obtain": "Pode ser quebrado com a mão vazia dentro da ruína.\nChance de 5% de dropar 1 Moeda da Ruína (config coinChance e coinAmount).\nTambém pode virar cascalho suspeito ao gerar a sala."
            },
            {
              "name": "Areia Suspeita",
              "src": "../assets/ruin/blocks/suspicious_sand.png",
              "alt": "Areia suspeita",
              "type": "image",
              "sub": "Escovar",
              "obtain": "Use um pincel para escavar. A moeda vem da tabela ruin_archaeology_t<tier> da sala e disputa o mesmo sorteio com uma das seis tabelas vanilla de arqueologia quando vanillaSuspiciousLoot está ligado; packs podem alterar ou remover esse loot.\n25% dos blocos de areia/cascalho das salas viram suspeitos (config suspiciousChance).\nAreia suspeita não pode ser quebrada: escove em vez de quebrar."
            },
            {
              "name": "Cascalho Suspeito",
              "src": "../assets/ruin/blocks/suspicious_gravel.png",
              "alt": "Cascalho suspeito",
              "type": "image",
              "sub": "Escovar",
              "obtain": "Use um pincel para escavar. A moeda vem da tabela ruin_archaeology_t<tier> da sala e disputa o mesmo sorteio com uma das seis tabelas vanilla de arqueologia quando vanillaSuspiciousLoot está ligado; packs podem alterar ou remover esse loot.\n25% dos blocos de areia/cascalho das salas viram suspeitos (config suspiciousChance)."
            }
          ]
        },
        {
          "key": "estacao",
          "title": "Estação Inicial",
          "icon": "fas fa-store",
          "desc": "Blocos-âncora usados na sala inicial para comerciantes, habilidades e ranking.",
          "entries": [
            {
              "name": "Barril",
              "src": "../assets/ruin/blocks/barrel.png",
              "alt": "Barril âncora do Comerciante da Ruína",
              "type": "image",
              "sub": "Comerciante da Ruína",
              "obtain": "Âncora onde surge o Comerciante da Ruína na sala inicial.\nVende Chaves da Ruína tier 1-10 por tier x 5 moedas (config keyPrice)."
            },
            {
              "name": "Bloco de Cobre Encerado",
              "src": "../assets/ruin/blocks/waxed_copper_block.png",
              "alt": "Bloco de cobre encerado âncora do Comerciante de Pincéis",
              "type": "image",
              "sub": "Comerciante de Pincéis",
              "obtain": "Âncora do Comerciante de Pincéis na sala inicial.\nVende pincéis eficientes 2x (10 moedas), 3x (25) e 5x (50), e usos de recall do golem (20 moedas)."
            },
            {
              "name": "Lectern",
              "src": "../assets/ruin/blocks/lectern.png",
              "alt": "Lectern que abre a GUI de habilidades",
              "type": "image",
              "sub": "Mesa de Habilidades",
              "obtain": "Clique com o botão direito para abrir a GUI de habilidades.\nGerencia os pontos e os níveis de Escavador, Arqueólogo, Moedas e Combate.\nBloco configurável em skillGuiBlock.",
              "render": "image"
            },
            {
              "name": "Bloco de Ametista",
              "src": "../assets/ruin/blocks/amethyst_block.png",
              "alt": "Bloco de ametista do ranking e do recall",
              "type": "image",
              "sub": "Ranking / Recall",
              "obtain": "Âncora do painel Perito (ranking) na sala inicial.\nTambém é o bloco de recall do golem: coloque uma alavanca perto dele (padrão, config golemRecallPadBlock)."
            },
            {
              "name": "Spawner",
              "src": "../assets/ruin/blocks/spawner.png",
              "alt": "Spawner marcador de mobs da ruína",
              "type": "image",
              "sub": "Marcador de mobs",
              "obtain": "Obtido com /ruin mobspawner.\nColocado num template .nbt, marca onde os mobs da sala devem nascer.\nAo gerar a sala, os mobs são configurados pelo tier e devem ser derrotados antes de abrir as portas."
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
      "desc": "Itens, recompensas e tokens da ruína. Passe o mouse sobre um card para ver os detalhes.",
      "groups": [
        {
          "key": "chaves",
          "title": "Chaves",
          "icon": "fas fa-key",
          "desc": "Abrem as portas das salas e definem o tier da próxima sala.",
          "entries": [
            {
              "name": "Chave da Ruína",
              "src": "../assets/ruin/items/ruin_key.png",
              "alt": "Chave da Ruína",
              "type": "item",
              "sub": "Tiers 1-10",
              "subClass": "rarity-epico",
              "obtain": "Item: tripwire hook com custom_data infinity_nexus_ruin_key_tier.\nComprada do Comerciante da Ruína ou com /ruin key <tier> [tamanho].\nClique com o botão direito num ejetor de porta para abrir a sala; a chave é consumida.\nQualquer chave válida abre qualquer porta: o tier define o sorteio da sala e a chance de ponto (5% a 50%)."
            }
          ]
        },
        {
          "key": "moedas",
          "title": "Moedas",
          "icon": "fas fa-coins",
          "desc": "Moeda da Ruína, usada em todas as compras da estação inicial.",
          "entries": [
            {
              "name": "Moeda da Ruína",
              "src": "../assets/ruin/items/magma_cream.png",
              "alt": "Moeda da Ruína",
              "type": "item",
              "sub": "Moeda",
              "subClass": "rarity-comum",
              "obtain": "Item: magma cream com custom_data infinity_nexus_ruin_coin.\nDropa ao quebrar areia/cascalho (5%). Ao escovar, disputa um único sorteio com as seis tabelas vanilla de arqueologia (se vanillaSuspiciousLoot estiver ligado): peso 6 a 8 para a moeda contra peso 1 de cada tabela vanilla; sem o loot vanilla, a moeda é garantida. Vem 1 a 3 no tier 1; 4 a 6 no tier 10.\nUsada para comprar chaves, pincéis, pontos de habilidade e usos de recall do golem."
            }
          ]
        },
        {
          "key": "pinceis",
          "title": "Pincéis",
          "icon": "fas fa-brush",
          "desc": "Ferramentas para escavar blocos suspeitos.",
          "entries": [
            {
              "name": "Pincel",
              "src": "../assets/ruin/items/brush.png",
              "alt": "Pincel",
              "type": "item",
              "sub": "Escavação",
              "obtain": "Pincel vanilla.\nUse em areia ou cascalho suspeito para disputar a moeda do tier com o loot vanilla no mesmo sorteio, quando ligado."
            },
            {
              "name": "Pincel Eficiente",
              "src": "../assets/ruin/items/brush.png",
              "alt": "Pincel eficiente",
              "type": "item",
              "sub": "2x / 4x / 6x / 8x / 10x",
              "subClass": "rarity-raro",
              "obtain": "Pincel com eficiência especial, vendido pelo Comerciante de Pincéis.\nAcelera a escovação dos blocos suspeitos.\nOfertas padrão: 2x por 10, 4x por 25, 6x por 50, 8x por 75 e 10x por 100 moedas."
            }
          ]
        },
        {
          "key": "loot",
          "title": "Loot",
          "icon": "fas fa-box-open",
          "desc": "A escovação faz um único sorteio: a Moeda da Ruína do tier e o loot vanilla dividem o mesmo roll. Com vanillaSuspiciousLoot ligado (padrão), a moeda tem peso 6 a 8 contra peso 1 de cada uma das seis tabelas vanilla e não é garantida; desligado, ela é garantida. Packs e datapacks podem alterar as tabelas de tier e o loot vanilla.",
          "entries": [
            {
              "name": "Moeda da Ruína",
              "src": "../assets/ruin/items/magma_cream.png",
              "alt": "Moeda da Ruína",
              "type": "item",
              "sub": "Sorteio",
              "subClass": "rarity-comum",
              "obtain": "Sai do mesmo sorteio da tabela do tier ao escovar um bloco suspeito (1 a 3 no tier 1; 4 a 6 no tier 10).\nCom vanillaSuspiciousLoot ligado, o peso é 6 a 8 contra 1 de cada uma das seis tabelas vanilla e a moeda não é garantida; desligado, ela é garantida. O loot vanilla pode ser modificado conforme o pack."
            }
          ]
        },
        {
          "key": "golem",
          "title": "Golem de Cobre",
          "icon": "fas fa-robot",
          "desc": "Itens e usos relacionados ao companheiro de cobre.",
          "entries": [
            {
              "name": "Golem de Cobre",
              "src": "../assets/ruin/entities/golem.png",
              "alt": "Golem de cobre companheiro",
              "type": "item",
              "sub": "Companheiro",
              "subClass": "rarity-raro",
              "obtain": "Reviva qualquer estátua de golem de cobre com um fragmento de ametista (fora da sala inicial).\nSegue o dono, coleta itens próximos e entrega no pé do jogador.\nBateria inicial de 6000 ticks (300s); recarregue com ametista. Quando a bateria acaba, ele oxida e congela.\nSobe de nível ao entregar itens e ao ouvir memórias, aumentando velocidade, raio de coleta e slots de carga."
            },
            {
              "name": "Fragmento de Ametista",
              "src": "../assets/ruin/items/amethyst_shard.png",
              "alt": "Fragmento de ametista",
              "type": "item",
              "sub": "Recarga do golem",
              "subClass": "rarity-raro",
              "obtain": "Recarrega o Golem de Cobre em +6000 ticks (300 segundos).\nTambém revive qualquer estátua de golem de cobre."
            },
            {
              "name": "Uso de Recall",
              "src": "../assets/ruin/items/amethyst_shard.png",
              "alt": "Uso de recall do golem",
              "type": "item",
              "sub": "20 moedas por uso",
              "subClass": "rarity-incomum",
              "obtain": "Comprado do Comerciante de Pincéis por 20 moedas (1 uso por compra).\nNão é um item: o uso fica salvo no personagem e é consumido ao acionar a alavanca de recall perto de um bloco de ametista, chamando o golem."
            }
          ]
        }
      ]
    }
  ],
  "machines": [
    {
      "id": "portal",
      "icon": "fas fa-door-open",
      "src": "../assets/ruin/blocks/composter.png",
      "alt": "Portal da Ruína",
      "name": "Portal da Ruína",
      "sub": "Entrada e saída"
    },
    {
      "id": "door",
      "icon": "fas fa-door-closed",
      "src": "../assets/ruin/blocks/dispenser.png",
      "alt": "Porta da Ruína",
      "name": "Porta da Ruína",
      "sub": "Chave + mobs"
    },
    {
      "id": "golem",
      "icon": "fas fa-robot",
      "src": "../assets/ruin/entities/golem.png",
      "alt": "Golem de Cobre",
      "name": "Golem de Cobre",
      "sub": "Companheiro"
    },
    {
      "id": "skill",
      "icon": "fas fa-graduation-cap",
      "src": "../assets/ruin/blocks/lectern.png",
      "alt": "Mesa de Habilidades",
      "name": "Mesa de Habilidades",
      "sub": "Pontos e níveis"
    }
  ],
  "config": [
    {
      "key": "portalMarkerBlock",
      "default": "minecraft:composter",
      "description": "Bloco que, coberto por carpete, faz o jogador entrar ou sair da ruína."
    },
    {
      "key": "unlockRadius",
      "default": "4",
      "description": "Raio do cubo limpo ao redor do ejetor ao abrir uma porta (4 = 9x9x9)."
    },
    {
      "key": "doorClearBlocks",
      "default": "5 blocos (lista completa no TOML abaixo)",
      "description": "IDs de blocos removidos ao abrir uma porta, além do próprio ejetor."
    },
    {
      "key": "protectionEnabled",
      "default": "true",
      "description": "Ativa a proteção de interações e construção na dimensão da ruína."
    },
    {
      "key": "protectionAllowedItems",
      "default": "[\"minecraft:brush\"]",
      "description": "Itens permitidos para interagir e quebrar os blocos de allowBreakableBlocks."
    },
    {
      "key": "interactableBlocks",
      "default": "23 blocos (lista completa no TOML abaixo)",
      "description": "Blocos que o jogador pode clicar/interagir na dimensão da ruína."
    },
    {
      "key": "allowBreakableBlocks",
      "default": "[\"minecraft:sand\", \"minecraft:gravel\"]",
      "description": "Blocos que podem ser quebrados com a mão vazia ou com itens permitidos."
    },
    {
      "key": "suspiciousChance",
      "default": "0.25",
      "description": "Chance (0–1) de areia/cascalho virar bloco suspeito ao gerar a sala."
    },
    {
      "key": "coinChance",
      "default": "0.05",
      "description": "Chance (0–1) de dropar uma moeda ao quebrar areia/cascalho com a mão vazia."
    },
    {
      "key": "coinAmount",
      "default": "1",
      "description": "Quantidade de moedas por rolagem bem-sucedida."
    },
    {
      "key": "keyPrice",
      "default": "5",
      "description": "Preço em moedas por tier de chave (tier N custa N × keyPrice)."
    },
    {
      "key": "shopEnabled",
      "default": "true",
      "description": "Ativa o comerciante de chaves."
    },
    {
      "key": "keyVillagerBlock",
      "default": "minecraft:barrel",
      "description": "Bloco-âncora onde o comerciante de chaves é gerado."
    },
    {
      "key": "excavatorEnabled",
      "default": "true",
      "description": "Ativa a habilidade Escavador e seu villager."
    },
    {
      "key": "excavatorMaxLevel",
      "default": "5",
      "description": "Nível máximo da habilidade Escavador."
    },
    {
      "key": "excavatorChancePerLevel",
      "default": "0.1",
      "description": "Chance (0–1) por nível de Escavador de quebrar areia/cascalho extra na mesma sala."
    },
    {
      "key": "excavatorBlocksPerLevel",
      "default": "1",
      "description": "Blocos extras quebrados por nível de Escavador quando a chance acerta."
    },
    {
      "key": "archaeologistEnabled",
      "default": "true",
      "description": "Ativa a habilidade Arqueólogo e seu villager."
    },
    {
      "key": "archaeologistMaxLevel",
      "default": "5",
      "description": "Nível máximo da habilidade Arqueólogo."
    },
    {
      "key": "archaeologistChancePerLevel",
      "default": "0.1",
      "description": "Chance (0–1) por nível de Arqueólogo de escovar blocos suspeitos extras na mesma sala."
    },
    {
      "key": "archaeologistBlocksPerLevel",
      "default": "1",
      "description": "Blocos suspeitos extras escovados por nível de Arqueólogo quando a chance acerta."
    },
    {
      "key": "coinsEnabled",
      "default": "true",
      "description": "Ativa a habilidade Moedas e seu villager."
    },
    {
      "key": "coinsMaxLevel",
      "default": "5",
      "description": "Nível máximo da habilidade Moedas."
    },
    {
      "key": "coinsChancePerLevel",
      "default": "0.1",
      "description": "Chance (0–1) por nível de Moedas de duplicar a Moeda da Ruína encontrada em bloco suspeito."
    },
    {
      "key": "coinsMaxChance",
      "default": "0.5",
      "description": "Limite absoluto (0–1) da chance de duplicação de Moedas."
    },
    {
      "key": "combatEnabled",
      "default": "true",
      "description": "Ativa a habilidade Combate, que conta abates e pode dropar chaves."
    },
    {
      "key": "combatMaxLevel",
      "default": "5",
      "description": "Nível máximo da habilidade Combate."
    },
    {
      "key": "combatKeyChanceMin",
      "default": "0.0005",
      "description": "Chance (0–1) de dropar chave no nível 1 de Combate."
    },
    {
      "key": "combatKeyChanceMax",
      "default": "0.03",
      "description": "Chance (0–1) de dropar chave no nível máximo de Combate."
    },
    {
      "key": "peritoEnabled",
      "default": "true",
      "description": "Ativa o painel de ranking Perito."
    },
    {
      "key": "peritoRankingBlock",
      "default": "minecraft:amethyst_block",
      "description": "Bloco-âncora do painel de ranking Perito."
    },
    {
      "key": "peritoRankingSize",
      "default": "20",
      "description": "Número de jogadores exibidos no ranking Perito."
    },
    {
      "key": "peritoMaxLevel",
      "default": "5",
      "description": "Nível máximo de Perito (níveis vêm dos blocos suspeitos escovados)."
    },
    {
      "key": "peritoBrushesPerLevel",
      "default": "20",
      "description": "Blocos suspeitos escovados necessários para ganhar um nível de Perito."
    },
    {
      "key": "peritoChancePerLevel",
      "default": "0.1",
      "description": "Chance (0–1) por nível de Perito de melhorar a moeda do tier ao escovar."
    },
    {
      "key": "peritoMaxChance",
      "default": "0.5",
      "description": "Limite absoluto (0–1) da chance de melhoria da moeda do Perito."
    },
    {
      "key": "peritoLootTierMultiplier",
      "default": "2",
      "description": "Multiplicador do tier da moeda aplicado pela melhoria do Perito (2 = dobro do tier da sala)."
    },
    {
      "key": "brushMerchantEnabled",
      "default": "true",
      "description": "Ativa o comerciante de pincéis."
    },
    {
      "key": "brushMerchantBlock",
      "default": "minecraft:waxed_copper_block",
      "description": "Bloco-âncora do comerciante de pincéis (precisa existir na sala inicial)."
    },
    {
      "key": "brushOffers",
      "default": "[\"2:10\", \"4:25\", \"6:50\", \"8:75\", \"10:100\"]",
      "description": "Ofertas do comerciante de pincéis no formato \"eficiência:preço\"."
    },
    {
      "key": "roomBaseOriginBlocks",
      "default": "[\"polished_blackstone\", \"stone\", \"polished_andesite\"]",
      "description": "Lista ordenada de blocos da paleta base da sala, substituída por tier."
    },
    {
      "key": "roomBaseTierBlocks",
      "default": "9 tiers (lista completa no TOML abaixo)",
      "description": "Paleta de substituição por tier, começando no tier 2 (índice 0 = tier 2)."
    },
    {
      "key": "vanillaSuspiciousLoot",
      "default": "true",
      "description": "Liga o loot vanilla ao mesmo sorteio dos blocos suspeitos; a moeda deixa de ser garantida (peso 6 a 8 contra 1 de cada uma das seis tabelas vanilla). Desligado, as tabelas de tier ficam apenas com Moedas da Ruína. Packs podem alterar as tabelas vanilla."
    },
    {
      "key": "lootTierMax",
      "default": "10",
      "description": "Maior tier de moedas disponível (tabelas ruin_archaeology_tN)."
    },
    {
      "key": "pointMinChance",
      "default": "0.05",
      "description": "Chance (0–1) de ganhar ponto de habilidade numa porta tier 1."
    },
    {
      "key": "pointMaxChance",
      "default": "0.5",
      "description": "Chance (0–1) de ganhar ponto de habilidade na porta de maior tier."
    },
    {
      "key": "pointPerDoor",
      "default": "1",
      "description": "Pontos de habilidade concedidos quando a rolagem da porta acerta."
    },
    {
      "key": "skillLevelCost",
      "default": "5",
      "description": "Custo base em pontos por nível de habilidade (nível N custa N × skillLevelCost)."
    },
    {
      "key": "autoLevelEnabled",
      "default": "false",
      "description": "Gasta pontos automaticamente em todas as habilidades habilitadas."
    },
    {
      "key": "skillGuiBlock",
      "default": "minecraft:lectern",
      "description": "Bloco da sala inicial que abre a GUI de habilidades ao clicar."
    },
    {
      "key": "pointOffers",
      "default": "[\"1:5\", \"5:20\", \"10:35\"]",
      "description": "Pacotes de pontos da GUI de habilidades no formato \"pontos:preço\"."
    },
    {
      "key": "mobSpawnEnabled",
      "default": "true",
      "description": "Ativa o spawn de mobs em spawners marcados ao gerar uma sala."
    },
    {
      "key": "mobClearToOpen",
      "default": "true",
      "description": "Exige matar todos os mobs da sala antes de abrir qualquer porta."
    },
    {
      "key": "mobSpawnChance",
      "default": "1.0",
      "description": "Chance (0–1) de um spawner marcado gerar seu grupo de mobs."
    },
    {
      "key": "mobMaxPerRoom",
      "default": "16",
      "description": "Número máximo de mobs gerados por sala."
    },
    {
      "key": "mobNameFormat",
      "default": "%prefix% %name% %suffix%",
      "description": "Formato do nome dos mobs gerados; placeholders: %prefix%, %name%, %suffix%."
    },
    {
      "key": "golemEnabled",
      "default": "true",
      "description": "Ativa o companheiro Golem de Cobre."
    },
    {
      "key": "golemBatteryPerShardTicks",
      "default": "6000",
      "description": "Ticks de bateria restaurados por item de carga (20 ticks = 1 segundo)."
    },
    {
      "key": "golemBatteryMaxTicks",
      "default": "24000",
      "description": "Bateria máxima do Golem de Cobre em ticks."
    },
    {
      "key": "golemBatteryStartTicks",
      "default": "6000",
      "description": "Bateria inicial do Golem de Cobre em ticks."
    },
    {
      "key": "golemChargeItems",
      "default": "[\"minecraft:amethyst_shard\"]",
      "description": "Itens que recarregam o Golem de Cobre."
    },
    {
      "key": "golemMaxLevel",
      "default": "100",
      "description": "Nível máximo do Golem de Cobre."
    },
    {
      "key": "golemFollowRange",
      "default": "48",
      "description": "Distância de seguimento do Golem de Cobre."
    },
    {
      "key": "golemPickupRadius",
      "default": "8",
      "description": "Raio base de coleta de itens do Golem de Cobre."
    },
    {
      "key": "golemPickupRadiusPerLevel",
      "default": "1",
      "description": "Raio extra de coleta a cada 10 níveis do golem."
    },
    {
      "key": "golemPickupRadiusMax",
      "default": "16",
      "description": "Raio máximo de coleta."
    },
    {
      "key": "golemDeliverRadius",
      "default": "3",
      "description": "Distância em que o golem entrega os itens aos pés do dono."
    },
    {
      "key": "golemCarrySlotsBase",
      "default": "1",
      "description": "Número base de stacks carregados."
    },
    {
      "key": "golemCarrySlotsPerLevel",
      "default": "1",
      "description": "Stacks extras carregados a cada 10 níveis do golem."
    },
    {
      "key": "golemCarrySlotsMax",
      "default": "10",
      "description": "Número máximo de stacks carregados."
    },
    {
      "key": "golemSpeedBase",
      "default": "0.1",
      "description": "Velocidade base do golem (0.1 = velocidade de caminhada do jogador)."
    },
    {
      "key": "golemSpeedPerLevel",
      "default": "0.0015",
      "description": "Velocidade adicionada por nível do golem."
    },
    {
      "key": "golemSpeedMax",
      "default": "1.0",
      "description": "Velocidade máxima do golem."
    },
    {
      "key": "golemNameFormat",
      "default": "%s's Copper Golem L%d",
      "description": "Formato do nome do golem; placeholders: %s = dono, %d = nível."
    },
    {
      "key": "golemRecallPadBlock",
      "default": "minecraft:amethyst_block",
      "description": "Bloco onde o golem recall aparece."
    },
    {
      "key": "golemRecallButtonBlock",
      "default": "minecraft:lever",
      "description": "Bloco usado como botão/alavanca de recall perto do pad."
    },
    {
      "key": "golemRecallButtonRadius",
      "default": "6",
      "description": "Distância máxima entre o botão de recall e o pad."
    },
    {
      "key": "golemRecallOwnerOnly",
      "default": "true",
      "description": "Somente o dono do golem pode usar o botão de recall."
    },
    {
      "key": "golemSummonPrice",
      "default": "20",
      "description": "Preço em Moedas da Ruína de um uso de summon/recall."
    },
    {
      "key": "golemSummonUsesPerPurchase",
      "default": "1",
      "description": "Usos de summon/recall concedidos por compra no comerciante de pincéis."
    }
  ],
  "configCode": `# Bloco que, quando coberto por carpete, o jogador usa para entrar ou sair da ruína
portalMarkerBlock = "minecraft:composter"

# Raio do cubo limpo ao redor de um ejetor quando uma porta é aberta (4 = 9x9x9)
unlockRadius = 4

# IDs de blocos removidos ao abrir uma porta (dentro do raio, além do ejetor)
doorClearBlocks = ["minecraft:lodestone", "minecraft:anvil", "minecraft:chipped_anvil", "minecraft:damaged_anvil", "minecraft:dispenser"]

# Ativa a proteção de interações na ruína
protectionEnabled = true

# IDs de itens permitidos para interagir na ruína e quebrar os blocos de allowBreakableBlocks
protectionAllowedItems = ["minecraft:brush"]

# IDs de blocos com que o jogador pode clicar/interagir na dimensão da ruína
interactableBlocks = ["minecraft:barrel", "minecraft:chest", "minecraft:trapped_chest", "minecraft:ender_chest", "minecraft:blast_furnace", "minecraft:furnace", "minecraft:smoker", "minecraft:crafting_table", "minecraft:smithing_table", "minecraft:cartography_table", "minecraft:grindstone", "minecraft:loom", "minecraft:stonecutter", "minecraft:anvil", "minecraft:chipped_anvil", "minecraft:damaged_anvil", "minecraft:hopper", "minecraft:cauldron", "minecraft:beehive", "minecraft:bee_nest", "minecraft:lectern", "minecraft:decorated_pot", "minecraft:spruce_shelf"]

# IDs de blocos que podem ser quebrados na ruína com a mão vazia ou com itens de protectionAllowedItems
allowBreakableBlocks = ["minecraft:sand", "minecraft:gravel"]

# Chance (0..1) de um bloco de areia/cascalho virar suspeito ao gerar a sala
suspiciousChance = 0.25

# Chance (0..1) de quebrar areia/cascalho com a mão vazia dropar uma moeda
coinChance = 0.05

# Quantidade de moedas dropadas por rolagem bem-sucedida
coinAmount = 1

# Moedas por tier de chave na loja inicial (tier N custa N * keyPrice)
keyPrice = 5

# Ativa o villager comerciante de chaves
shopEnabled = true

# Bloco usado como âncora do comerciante de chaves
keyVillagerBlock = "minecraft:barrel"

# Ativa a habilidade Escavador e seu villager
excavatorEnabled = true

# Nível máximo da habilidade Escavador
excavatorMaxLevel = 5

# Chance (0..1) por nível de Escavador de quebrar areia/cascalho extra na mesma sala
excavatorChancePerLevel = 0.1

# Blocos extras de areia/cascalho quebrados por nível de Escavador quando a chance acerta
excavatorBlocksPerLevel = 1

# Ativa a habilidade Arqueólogo e seu villager
archaeologistEnabled = true

# Nível máximo da habilidade Arqueólogo
archaeologistMaxLevel = 5

# Chance (0..1) por nível de Arqueólogo de escovar blocos suspeitos extras na mesma sala
archaeologistChancePerLevel = 0.1

# Blocos suspeitos extras escovados por nível de Arqueólogo quando a chance acerta
archaeologistBlocksPerLevel = 1

# Ativa a habilidade Moedas e seu villager
coinsEnabled = true

# Nível máximo da habilidade Moedas
coinsMaxLevel = 5

# Chance (0..1) por nível de Moedas de duplicar a Moeda da Ruína encontrada em bloco suspeito
coinsChancePerLevel = 0.1

# Limite absoluto (0..1) da chance de duplicação de Moedas
coinsMaxChance = 0.5

# Ativa a habilidade Combate, que conta abates de mobs e pode dropar chaves
combatEnabled = true

# Nível máximo da habilidade Combate
combatMaxLevel = 5

# Chance (0..1) de dropar chave no nível 1 de Combate
combatKeyChanceMin = 0.0005

# Chance (0..1) de dropar chave no nível máximo de Combate
combatKeyChanceMax = 0.03

# Ativa o painel de ranking Perito
peritoEnabled = true

# Bloco usado como âncora do painel de ranking Perito
peritoRankingBlock = "minecraft:amethyst_block"

# Número de jogadores exibidos no ranking Perito
peritoRankingSize = 20

# Nível máximo de Perito (níveis vêm dos blocos suspeitos escovados)
peritoMaxLevel = 5

# Blocos suspeitos que o jogador precisa escovar para ganhar um nível de Perito
peritoBrushesPerLevel = 20

# Chance (0..1) por nível de Perito de melhorar a moeda do tier ao escovar
peritoChancePerLevel = 0.1

# Limite absoluto (0..1) da chance de melhoria da moeda do Perito
peritoMaxChance = 0.5

# Multiplicador do tier da moeda aplicado pela melhoria do Perito (2 = dobro do tier da sala)
peritoLootTierMultiplier = 2

# Ativa o comerciante de pincéis
brushMerchantEnabled = true

# Bloco usado como âncora do comerciante de pincéis
# Precisa existir na sala inicial (padrão: bloco de cobre encerado)
brushMerchantBlock = "minecraft:waxed_copper_block"

# Ofertas do comerciante de pincéis no formato "eficiência:preço" (ex.: "2:10")
brushOffers = ["2:10", "4:25", "6:50", "8:75", "10:100"]

# Lista ordenada de IDs de blocos tratados como paleta base da sala e substituídos por tier
roomBaseOriginBlocks = ["minecraft:polished_blackstone", "minecraft:stone", "minecraft:polished_andesite"]

# Paleta de substituição por tier, começando no tier 2 (índice 0 = tier 2)
# O tier 1 é a base e sempre mantém os blocos originais
# Cada tier é uma lista de IDs de blocos na ordem de roomBaseOriginBlocks
# Exemplo: [["minecraft:smooth_stone","minecraft:cobblestone"], ["minecraft:quartz_block","minecraft:andesite"]]
# O formato antigo de string separada por vírgulas ainda é aceito
# Tiers sem entrada mantêm os blocos originais
roomBaseTierBlocks = [["minecraft:polished_diorite", "minecraft:polished_deepslate", "minecraft:diorite"], ["minecraft:polished_granite", "minecraft:polished_tuff", "minecraft:granite"], ["minecraft:stone_bricks", "minecraft:mossy_stone_bricks", "minecraft:stone"], ["minecraft:smooth_stone", "minecraft:dripstone_block", "minecraft:coarse_dirt"], ["minecraft:mud", "minecraft:mud_bricks", "minecraft:packed_mud"], ["minecraft:deepslate_tiles", "minecraft:sculk", "minecraft:crying_obsidian"], ["minecraft:nether_bricks", "minecraft:red_nether_bricks", "minecraft:crimson_nylium"], ["minecraft:purpur_block", "minecraft:end_stone_bricks", "minecraft:end_stone"], ["minecraft:bone_block", "minecraft:smooth_quartz", "minecraft:chiseled_quartz_block"]]

# Inclui o loot vanilla no mesmo sorteio dos blocos suspeitos
# A moeda deixa de ser garantida (peso 6 a 8 contra 1 de cada tabela vanilla)
vanillaSuspiciousLoot = true

# Maior tier de moedas disponível (ruin_archaeology_tN)
lootTierMax = 10

# Chance (0..1) de ganhar um ponto de habilidade numa porta de tier 1
pointMinChance = 0.05

# Chance (0..1) de ganhar um ponto de habilidade na porta de maior tier
pointMaxChance = 0.5

# Pontos de habilidade concedidos quando a rolagem da porta acerta
pointPerDoor = 1

# Custo base em pontos por nível de habilidade (nível N custa N * skillLevelCost)
skillLevelCost = 5

# Gasta pontos automaticamente para subir todas as habilidades habilitadas
# Desative para deixar o jogador escolher a habilidade na GUI
autoLevelEnabled = false

# Bloco da sala inicial que abre a GUI de habilidades ao clicar
# Precisa existir na sala inicial (padrão: lectern)
skillGuiBlock = "minecraft:lectern"

# Pacotes de pontos da GUI de habilidades no formato "pontos:preço" em Moedas da Ruína (ex.: "1:5")
pointOffers = ["1:5", "5:20", "10:35"]

# Ativa o spawn de mobs em spawners marcados quando uma sala é gerada
mobSpawnEnabled = true

# Exige matar todos os mobs gerados na sala antes de abrir qualquer porta
mobClearToOpen = true

# Chance (0..1) de um spawner marcado gerar seu grupo de mobs
mobSpawnChance = 1.0

# Número máximo de mobs gerados por sala
mobMaxPerRoom = 16

# Formato do nome dos mobs gerados; placeholders: %prefix%, %name%, %suffix%
mobNameFormat = "%prefix% %name% %suffix%"

# Ativa o companheiro Golem de Cobre
golemEnabled = true

# Ticks de bateria restaurados por item de carga (20 ticks = 1 segundo)
golemBatteryPerShardTicks = 6000

# Bateria máxima do Golem de Cobre em ticks
golemBatteryMaxTicks = 24000

# Bateria inicial do Golem de Cobre em ticks
golemBatteryStartTicks = 6000

# IDs de itens que podem recarregar o Golem de Cobre
golemChargeItems = ["minecraft:amethyst_shard"]

# Nível máximo do Golem de Cobre
golemMaxLevel = 100

# Distância de seguimento do Golem de Cobre
golemFollowRange = 48

# Raio base em blocos usado pelo golem para pegar itens
golemPickupRadius = 8

# Raio extra de coleta a cada 10 níveis do golem
golemPickupRadiusPerLevel = 1

# Raio máximo de coleta
golemPickupRadiusMax = 16

# Distância em que o golem entrega os itens carregados aos pés do dono
golemDeliverRadius = 3

# Número base de stacks de itens carregados
golemCarrySlotsBase = 1

# Stacks extras carregados a cada 10 níveis do golem
golemCarrySlotsPerLevel = 1

# Número máximo de stacks carregados
golemCarrySlotsMax = 10

# Velocidade base do golem (0.1 = velocidade de caminhada do jogador)
golemSpeedBase = 0.1

# Velocidade adicionada por nível do golem
golemSpeedPerLevel = 0.0015

# Velocidade máxima do golem (0.1 = caminhada do jogador, 1.0 = dez vezes mais rápido)
golemSpeedMax = 1.0

# Formato do nome do golem; placeholders: %s = nome do dono, %d = nível
golemNameFormat = "%s's Copper Golem L%d"

# Bloco onde o golem chamado por recall aparece em cima
golemRecallPadBlock = "minecraft:amethyst_block"

# Bloco usado como botão/alavanca de recall perto do pad
golemRecallButtonBlock = "minecraft:lever"

# Distância máxima entre o botão de recall e o pad
golemRecallButtonRadius = 6

# Somente o dono do golem pode usar o botão de recall
golemRecallOwnerOnly = true

# Preço em Moedas da Ruína de um uso de summon/recall do golem
golemSummonPrice = 20

# Usos de summon/recall concedidos por compra no comerciante de pincéis
golemSummonUsesPerPurchase = 1`,
  "configCommand": "/ruin reload",
  "commands": [
    {
      "command": "<code>/ruin points [jogador]</code>",
      "description": "Mostra os pontos de habilidade."
    },
    {
      "command": "<code>/ruin skills [jogador]</code>",
      "description": "Mostra os níveis de habilidade e os pontos."
    },
    {
      "command": "<code>/ruin loots</code>",
      "description": "Abre o navegador de loots da ruína."
    },
    {
      "command": "<code>/ruin addpoints &lt;quantidade&gt; [jogador]</code>",
      "description": "Adiciona pontos de habilidade [OP]."
    },
    {
      "command": "<code>/ruin key &lt;tier&gt; [tamanho] [jogador]</code>",
      "description": "Dá Chaves da Ruína (tiers 1-10) [OP]."
    },
    {
      "command": "<code>/ruin mobspawner [jogador]</code>",
      "description": "Dá um spawner marcador de mobs da ruína [OP]."
    },
    {
      "command": "<code>/ruin enter [jogador]</code>",
      "description": "Entra na dimensão da ruína e garante a sala inicial [OP]."
    },
    {
      "command": "<code>/ruin reload</code>",
      "description": "Recarrega salas, mobs, loots e lore [OP]."
    }
  ],
  "info": [
    {
      "icon": "fas fa-tag",
      "label": "Nome",
      "value": "Infinity Nexus Ruin"
    },
    {
      "icon": "fas fa-barcode",
      "label": "ID",
      "value": "infinity_nexus_ruin"
    },
    {
      "icon": "fas fa-compass",
      "label": "Categoria",
      "value": "Aventura"
    },
    {
      "icon": "fas fa-user",
      "label": "Autor",
      "value": "Reavik"
    },
    {
      "icon": "fas fa-code-branch",
      "label": "Versão",
      "value": "1.0.0-26.1.2"
    },
    {
      "icon": "fas fa-server",
      "label": "Versões no CurseForge",
      "badge": "versions",
      "badgeAlt": "Versões disponíveis do mod"
    },
    {
      "icon": "fas fa-download",
      "label": "Downloads",
      "badge": "downloads",
      "badgeAlt": "Total de downloads do mod"
    },
  ]
};
