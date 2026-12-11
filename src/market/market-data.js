// Dados do mod Infinity Nexus Market. Schema: mod, prints, sections (render/groups/entries), machines, commands, config/code e info.
window.MARKET_DATA = {
  "mod": {
    "name": "Infinity Nexus Market",
    "id": "infinity_nexus_market",
    "category": "Economia",
    "author": "Reavik",
    "curseId": 1342188
  },
  "prints": [
    {
      "src": "../assets/market/prints/market_gui.png",
      "alt": "Interface da Market Machine com itens listados",
      "caption": "Market Machine: navegue pelos itens listados, compre do servidor ou de outros jogadores e gerencie suas vendas."
    },
    {
      "src": "../assets/market/prints/vending_gui.png",
      "alt": "Interface da Vending Machine",
      "caption": "Vending Machine: defina o preço, coloque itens no slot manual ou no slot automático e venda no mercado."
    },
    {
      "src": "../assets/market/prints/buying_gui.png",
      "alt": "Interface da Buying Machine",
      "caption": "Buying Machine: use um Ticket programável para comprar um item automaticamente quando ele estiver à venda."
    },
    {
      "src": "../assets/market/prints/market_items.png",
      "alt": "Itens e filtros exibidos no mercado",
      "caption": "O mercado mostra preço por unidade, quantidade disponível, vendedor e filtros por categoria."
    }
  ],
  "sections": [
    {
      "key": "blocos",
      "title": "Blocos",
      "icon": "fas fa-cubes",
      "kind": "blocks",
      "render": "grid",
      "desc": "As três máquinas do mod. Passe o mouse sobre um card para ver para que serve, como obter e o ID.",
      "groups": [
        {
          "key": "maquinas",
          "title": "Máquinas de Comércio",
          "code": "MÁQUINA",
          "type": "MÁQUINA",
          "icon": "fas fa-store",
          "desc": "Vending vende, Buying compra e Market é o núcleo global onde tudo é listado.",
          "entries": [
            {
              "name": "Vending",
              "id": "infinity_nexus_market:vending_machine",
              "src": "../assets/market/blocks/vending_machine.png",
              "alt": "Vending Machine",
              "type": "3d",
              "sub": "Venda",
              "obtain": "Craftada com pistão grudento, basalto polido, vidro azul, crafter e redstone component.\nAo colocar, a máquina usa o seu nome como vendedor. O slot manual vende sob demanda e o slot automático vende sozinho quando o valor mínimo é atingido.",
              "attrs": [
                { "label": "Slots", "value": "2 (manual + automático)" },
                { "label": "Automação", "value": "Entrada/saída apenas pelo slot automático" },
                { "label": "Server items", "value": "Colocada no criativo, vende como item do servidor" }
              ]
            },
            {
              "name": "Buying",
              "id": "infinity_nexus_market:buying_machine",
              "src": "../assets/market/blocks/buying_machine.png",
              "alt": "Buying Machine",
              "type": "3d",
              "sub": "Compra",
              "obtain": "Craftada com pistão grudento, basalto polido, vidro verde, crafter e redstone component.\nColoque um Ticket no primeiro slot e ative o modo automático. A máquina compra a quantidade e o preço definidos sempre que houver o item no mercado.",
              "attrs": [
                { "label": "Slots", "value": "2 (ticket + saída)" },
                { "label": "Automação", "value": "Retira itens comprados apenas pelo slot de saída" },
                { "label": "Limite de saída", "value": "Até 64 itens por operação no slot de saída" }
              ]
            },
            {
              "name": "Market",
              "id": "infinity_nexus_market:market_machine",
              "src": "../assets/market/blocks/market_machine.png",
              "alt": "Market Machine",
              "type": "3d",
              "sub": "Núcleo",
              "obtain": "Craftada com diamante, end crystal, lápis-lazúli, esmeralda, bastão de relâmpago, basalto polido e redstone component.\nÉ o núcleo do mercado: abre a interface global para comprar itens listados, remover suas vendas e copiar itens para tickets.",
              "attrs": [
                { "label": "Função", "value": "Comprar, gerenciar vendas e criar tickets" },
                { "label": "Modos", "value": "Todos, Meus itens, Itens do servidor e Expirados" },
                { "label": "Acesso", "value": "Não precisa de dono para usar" }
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
      "desc": "Itens especiais do mod. Passe o mouse sobre o card para ver a receita e o uso.",
      "groups": [
        {
          "key": "tickets",
          "title": "Tickets",
          "code": "ITEM",
          "type": "ITEM",
          "icon": "fas fa-ticket",
          "desc": "Tickets guardam os dados de um item para a compra automática na Buying Machine.",
          "entries": [
            {
              "name": "Ticket",
              "id": "infinity_nexus_market:ticket",
              "src": "../assets/market/items/ticket.png",
              "alt": "Ticket",
              "type": "item",
              "sub": "Item programável",
              "obtain": "Craftado: 3 ferro + 1 redstone + 1 ouro (padrão A A A / A B C / A A A).\nNa tela do Market, segure um ticket vazio, selecione um item e clique em \"Copy to Ticket\". Depois coloque o ticket na Buying Machine e ative o modo automático.",
              "attrs": [
                { "label": "Empilhamento", "value": "1" },
                { "label": "Raridade", "value": "Uncommon" },
                { "label": "Resistência ao fogo", "value": "Sim" },
                { "label": "Dados", "value": "Item, quantidade, preço, vendedor e tipo de vendedor" }
              ]
            }
          ]
        }
      ]
    }
  ],
  "machines": [
    {
      "id": "vending",
      "name": "Vending Machine",
      "icon": "fas fa-money-bill-trend-up",
      "src": "../assets/market/blocks/vending_machine.png",
      "alt": "Vending Machine",
      "sub": "Vende itens automaticamente",
      "desc": "A **Vending Machine** coloca itens no mercado usando o seu nome como vendedor. Ela tem dois slots: um para venda manual e outro para venda automática.",
      "how": [
        {
          "title": "Como vender",
          "list": [
            "Coloque os itens que deseja vender no **slot manual** e clique em **Sell**.",
            "Defina o **preço por unidade** no campo de preço (os botões +/- ajustam de 1 em 1; Shift usa 100 e Ctrl usa 1000).",
            "No **slot automático**, ative o modo automático e informe a quantidade mínima e o preço: quando o slot atingir o mínimo, a máquina lista a venda sozinha.",
            "Itens idênticos com o **mesmo preço** têm as quantidades somadas em uma única venda."
          ]
        },
        {
          "title": "Automação",
          "list": [
            "Hopper, cabos e pipes podem **inserir** itens apenas no slot automático.",
            "A automação **não** pode inserir itens no slot manual nem retirar do slot automático.",
            "O slot de saída/retirada não é acessível por automação nesta máquina."
          ]
        },
        {
          "title": "Itens do servidor",
          "list": [
            "Coloque uma Vending Machine no **modo criativo** para marcá-la automaticamente como máquina do servidor.",
            "Os itens vendidos por essa máquina aparecem para todos os jogadores, **nunca expiram e nunca esgotam**.",
            "Use isso para vender itens essenciais, materiais raros ou recompensas que devem estar sempre disponíveis."
          ]
        }
      ],
      "recipe": {
        "file": "vending_machine.json",
        "code": "{\n  \"type\": \"minecraft:crafting_shaped\",\n  \"pattern\": [\"BAB\", \"ECE\", \"BDB\"],\n  \"key\": {\n    \"A\": \"minecraft:sticky_piston\",\n    \"B\": \"minecraft:polished_basalt\",\n    \"C\": \"infinity_nexus_core:redstone_component\",\n    \"D\": \"minecraft:crafter\",\n    \"E\": \"minecraft:blue_stained_glass\"\n  },\n  \"result\": { \"id\": \"infinity_nexus_market:vending_machine\", \"count\": 1 }\n}"
      }
    },
    {
      "id": "buying",
      "name": "Buying Machine",
      "icon": "fas fa-cart-shopping",
      "src": "../assets/market/blocks/buying_machine.png",
      "alt": "Buying Machine",
      "sub": "Compra itens automaticamente",
      "desc": "A **Buying Machine** compra itens do mercado automaticamente usando um **Ticket**. Ela usa o seu nome para pagar e retirar o item do mercado.",
      "how": [
        {
          "title": "Como comprar",
          "list": [
            "Crie um ticket na tela do **Market** segurando um ticket vazio e clicando em **Copy to Ticket**.",
            "Coloque o ticket no **primeiro slot** da Buying Machine.",
            "Defina o **preço** e a **quantidade** nos campos da máquina e ative o modo automático.",
            "O preço e a quantidade definidos na máquina têm prioridade sobre os valores gravados no ticket.",
            "O vendedor pode ser aleatório ou específico, conforme o ticket."
          ]
        },
        {
          "title": "Funcionamento",
          "list": [
            "A máquina só compra se você tiver saldo suficiente; o pagamento é atômico entre comprador e vendedor.",
            "Você não pode comprar o seu próprio item.",
            "Os itens comprados vão para o **slot de saída** (até 64 por vez). A automação pode retirá-los por ali.",
            "Se não houver estoque, saldo ou pagamento recusado, a máquina aguarda alguns segundos antes de tentar de novo."
          ]
        },
        {
          "title": "Diferença entre ticket e máquina",
          "table": {
            "head": ["Campo", "Prioridade"],
            "rows": [
              ["Preço", "Máquina (se diferente de 0); senão, ticket"],
              ["Quantidade", "Máquina (se diferente de 0); senão, ticket"],
              ["Item e vendedor", "Sempre do ticket"]
            ]
          }
        }
      ],
      "recipe": {
        "file": "buying_machine.json",
        "code": "{\n  \"type\": \"minecraft:crafting_shaped\",\n  \"pattern\": [\"BAB\", \"ECE\", \"BDB\"],\n  \"key\": {\n    \"A\": \"minecraft:sticky_piston\",\n    \"B\": \"minecraft:polished_basalt\",\n    \"C\": \"infinity_nexus_core:redstone_component\",\n    \"D\": \"minecraft:crafter\",\n    \"E\": \"minecraft:green_stained_glass\"\n  },\n  \"result\": { \"id\": \"infinity_nexus_market:buying_machine\", \"count\": 1 }\n}"
      }
    },
    {
      "id": "market",
      "name": "Market Machine",
      "icon": "fas fa-store",
      "src": "../assets/market/blocks/market_machine.png",
      "alt": "Market Machine",
      "sub": "Núcleo do mercado global",
      "desc": "A **Market Machine** é o centro de tudo: nela você navega pelo mercado global, compra itens do servidor e de outros jogadores, remove suas vendas e copia itens para tickets.",
      "how": [
        {
          "title": "O que dá para fazer",
          "list": [
            "Comprar itens do **servidor**, quando disponíveis.",
            "Comprar itens de **outros jogadores**.",
            "**Remover** suas vendas e **retirar** itens expirados.",
            "**Copiar** um item para um ticket para usar na Buying Machine.",
            "Alternar entre os modos **Todos**, **Meus itens**, **Itens do servidor** e **Expirados**."
          ]
        },
        {
          "title": "Preços e limites",
          "list": [
            "O preço mostrado no mercado é **por unidade**.",
            "Cada jogador tem um **limite de vendas simultâneas** (padrão: 5, conforme a config).",
            "Itens expirados podem ser retirados com o botão **Withdraw**; a limpeza automática remove vendas antigas.",
            "A inflação dinâmica ajusta o preço base dos itens do servidor com o tempo."
          ]
        },
        {
          "title": "Filtros e busca",
          "list": [
            "Use a busca por nome para encontrar itens rapidamente.",
            "Use **#** na busca para filtrar por vendedor.",
            "Filtre por tipo: armadura, arma, ferramenta, bloco, comida, poção, encantamentos e máquinas.",
            "Ordene por preço ou por quantidade."
          ]
        }
      ],
      "recipe": {
        "file": "market_machine.json",
        "code": "{\n  \"type\": \"minecraft:crafting_shaped\",\n  \"pattern\": [\"ABC\", \"DED\", \"FGF\"],\n  \"key\": {\n    \"A\": \"minecraft:diamond\",\n    \"B\": \"minecraft:end_crystal\",\n    \"C\": \"minecraft:lapis_lazuli\",\n    \"D\": \"infinity_nexus_core:redstone_component\",\n    \"E\": \"minecraft:emerald\",\n    \"F\": \"minecraft:polished_basalt\",\n    \"G\": \"minecraft:lightning_rod\"\n  },\n  \"result\": { \"id\": \"infinity_nexus_market:market_machine\", \"count\": 1 }\n}"
      }
    }
  ],
  "commands": [
    { "command": "/market top", "description": "Mostra o ranking dos 10 jogadores com maior saldo." },
    { "command": "/market balance &lt;jogador&gt;", "description": "Mostra o saldo de um jogador e a posição dele no ranking." },
    { "command": "/market balance &lt;jogador&gt; send &lt;valor&gt;", "description": "Envia moedas do seu saldo para outro jogador." },
    { "command": "/market balance &lt;jogador&gt; request &lt;valor&gt;", "description": "Pede um pagamento a outro jogador (o alvo recebe um botão Pagar)." },
    { "command": "/market balance &lt;jogador&gt; set &lt;valor&gt;", "description": "Define o saldo de um jogador. Requer permissão de operador." },
    { "command": "/market balance &lt;jogador&gt; add &lt;valor&gt;", "description": "Adiciona moedas ao saldo de um jogador. Requer permissão de operador." },
    { "command": "/market balance &lt;jogador&gt; remove &lt;valor&gt;", "description": "Remove moedas do saldo de um jogador. Requer permissão de operador." },
    { "command": "/market salesLimit", "description": "Mostra o seu limite de vendas e quantas você já usou." },
    { "command": "/market salesLimit &lt;jogador&gt;", "description": "Mostra o limite de vendas de outro jogador. Requer operador." },
    { "command": "/market salesLimit &lt;jogador&gt; set &lt;valor&gt;", "description": "Define o limite de vendas de um jogador. Requer operador." },
    { "command": "/market salesLimit &lt;jogador&gt; add &lt;valor&gt;", "description": "Aumenta o limite de vendas de um jogador. Requer operador." },
    { "command": "/market salesLimit &lt;jogador&gt; remove &lt;valor&gt;", "description": "Diminui o limite de vendas de um jogador. Requer operador." },
    { "command": "/market lottery", "description": "Participa do sorteio semanal da loteria." },
    { "command": "/market lottery winners", "description": "Mostra os participantes e os últimos vencedores da loteria." },
    { "command": "/marketAdmin stats", "description": "Exibe estatísticas do banco: vendas de jogadores, itens do servidor e vendas ativas. Requer criativo." },
    { "command": "/marketAdmin reload", "description": "Recarrega o banco de dados do mercado. Requer criativo." },
    { "command": "/marketAdmin clean", "description": "Limpa dados corrompidos do banco. Requer criativo." },
    { "command": "/marketAdmin itemlookup &lt;entry_id&gt;", "description": "Procura uma venda pelo ID de entrada. Requer criativo." },
    { "command": "/marketAdmin getItemByID &lt;entry_id&gt;", "description": "Recebe o item de uma venda pelo ID de entrada. Requer criativo." },
    { "command": "/marketAdmin remove &lt;id_ou_mod&gt;", "description": "Remove itens por ID exato ou por namespace de mod. Apenas console." },
    { "command": "/marketAdmin clearBalances", "description": "Zera o saldo de todos os jogadores. Apenas console." },
    { "command": "/marketAdmin history &lt;jogador&gt; &lt;página&gt;", "description": "Mostra o histórico de vendas de um jogador, paginado. Requer criativo." }
  ],
  "config": [
    { "key": "prefix", "default": "§f[§bMarket§f]: ", "description": "Prefixo das mensagens do mod no chat." },
    { "key": "debug_mode", "default": "false", "description": "Ativa mensagens de depuração no log." },
    { "key": "notify_ball_top", "default": "false", "description": "Envia notificação quando o topo do ranking muda." },
    { "key": "minimum_price_percentage", "default": "0.5", "description": "Preço mínimo em relação ao preço do servidor (0.5 = 50%). Abaixo disso o servidor compra o item." },
    { "key": "lottery_enabled", "default": "true", "description": "Ativa a loteria semanal (sorteio aos domingos, 15:50)." },
    { "key": "top_balance_interval", "default": "15", "description": "Intervalo em minutos para checar o top de saldos. 0 desativa." },
    { "key": "start_player_amount", "default": "5000", "description": "Saldo inicial de um jogador novo." },
    { "key": "storage_type", "default": "sqlite", "description": "Tipo de armazenamento: \"sqlite\" (local) ou \"mysql\" (servidor dedicado)." },
    { "key": "sqlite_path", "default": "config/infinity_nexus_market/market.db", "description": "Caminho do arquivo .db quando storage_type = sqlite." },
    { "key": "db_ip", "default": "127.0.0.1", "description": "IP do servidor MySQL." },
    { "key": "db_port", "default": "3306", "description": "Porta do servidor MySQL." },
    { "key": "db_name", "default": "infinity_nexus_market", "description": "Nome do banco de dados MySQL." },
    { "key": "db_username", "default": "root", "description": "Usuário do banco de dados MySQL." },
    { "key": "db_password", "default": "(vazio)", "description": "Senha do banco de dados MySQL." },
    { "key": "vending_id_blacklist", "default": "[\"minecraft:air\", \"#c:shulker_boxes\"]", "description": "Itens ou tags que não podem ser vendidos pela Vending Machine." },
    { "key": "ticks_per_operation", "default": "30", "description": "Intervalo em ticks entre operações automáticas das máquinas." },
    { "key": "inflation_enabled", "default": "true", "description": "Ativa o sistema de inflação dinâmica do mercado do servidor." },
    { "key": "inflation_notify", "default": "true", "description": "Envia notificações de mudança de preço para os jogadores." },
    { "key": "inflation_interval_min", "default": "30", "description": "Intervalo do ciclo de inflação, em minutos." },
    { "key": "inflation_max_variation", "default": "0.2", "description": "Variação máxima por ciclo (0.2 = 20%)." },
    { "key": "inflation_min_mult", "default": "0.5", "description": "Multiplicador mínimo do preço base (0.5 = 50%)." },
    { "key": "inflation_max_mult", "default": "2.0", "description": "Multiplicador máximo do preço base (2.0 = 200%)." },
    { "key": "inflation_notify_percent", "default": "0.05", "description": "Variação mínima para gerar notificação (0.05 = 5%)." },
    { "key": "inflation_max_notifications", "default": "5", "description": "Máximo de itens notificados por ciclo." },
    { "key": "inflation_avg_sales", "default": "10", "description": "Média de vendas usada como referência para ajustar o preço." },
    { "key": "inflation_timeout", "default": "10", "description": "Tempo em minutos para o ciclo de atualização da inflação." },
    { "key": "cleanup_enabled", "default": "true", "description": "Ativa a limpeza automática de vendas expiradas." },
    { "key": "cleanup_interval_hours", "default": "24", "description": "Intervalo da limpeza automática, em horas." },
    { "key": "cleanup_expire_days", "default": "7", "description": "Dias para considerar uma venda expirada." },
    { "key": "default_player_max_sales", "default": "5", "description": "Limite de vendas padrão para um jogador novo." }
  ],
  "configFile": "config/infinity_nexus_market-server.toml",
  "configCode": "prefix = \"§f[§bMarket§f]: \"\ndebug_mode = false\nnotify_ball_top = false\nminimum_price_percentage = 0.5\nlottery_enabled = true\ntop_balance_interval = 15\nstart_player_amount = 5000\nstorage_type = \"sqlite\"\nsqlite_path = \"config/infinity_nexus_market/market.db\"\ndb_ip = \"127.0.0.1\"\ndb_port = 3306\ndb_name = \"infinity_nexus_market\"\ndb_username = \"root\"\ndb_password = \"\"\nvending_id_blacklist = [\"minecraft:air\", \"#c:shulker_boxes\"]\nticks_per_operation = 30\ninflation_enabled = true\ninflation_notify = true\ninflation_interval_min = 30\ninflation_max_variation = 0.2\ninflation_min_mult = 0.5\ninflation_max_mult = 2.0\ninflation_notify_percent = 0.05\ninflation_max_notifications = 5\ninflation_avg_sales = 10\ninflation_timeout = 10\ncleanup_enabled = true\ncleanup_interval_hours = 24\ncleanup_expire_days = 7\ndefault_player_max_sales = 5",
  "info": [
    { "icon": "fas fa-tag", "label": "Nome", "value": "Infinity Nexus Market" },
    { "icon": "fas fa-barcode", "label": "ID", "value": "infinity_nexus_market" },
    { "icon": "fas fa-coins", "label": "Categoria", "value": "Economia" },
    { "icon": "fas fa-user", "label": "Autor", "value": "Reavik" },
    {
      "icon": "fas fa-cubes",
      "label": "Dependências",
      "items": [
        { "name": "Infinity Nexus Core", "required": true },
        { "name": "JEI", "required": false },
        { "name": "Jade", "required": false }
      ]
    },
    { "icon": "fas fa-database", "label": "Banco de dados", "value": "SQLite (padrão) ou MySQL" },
    { "icon": "fas fa-cubes-stacked", "label": "Blocos", "count": "blocos" },
    { "icon": "fas fa-gem", "label": "Itens", "count": "itens" },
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
