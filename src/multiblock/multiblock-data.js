// Dados do Infinity Nexus Multiblock. Schema unico: mod, sections (render/groups/entries) e info.
window.MULTIBLOCK_DATA = {
  "mod": {
    "name": "Infinity Nexus Multiblock",
    "id": "infinity_nexus_multiblock",
    "category": "Tecnologia",
    "author": "Reavik",
    "curseId": 1780391
  },
  "sections": [
    {
      "key": "recursos",
      "title": "Recursos",
      "icon": "fas fa-list-check",
      "kind": "features",
      "render": "grid",
      "desc": "Passe o mouse sobre um recurso para ver os detalhes.",
      "groups": [
        {
          "key": "estrutura",
          "title": "Estrutura e Máquinas",
          "code": "MULTIBLOCO",
          "type": "MULTIBLOCO",
          "icon": "fas fa-cubes",
          "desc": "Tudo o que define a estrutura e o comportamento da máquina fica em JSON.",
          "entries": [
            {
              "name": "Patterns data-driven",
              "icon": "fas fa-th",
              "desc": "Estruturas definidas em camadas, com âncora, rotação e matchers por símbolo.",
              "attrs": [
                { "label": "Matchers", "value": "Bloco, tag ou blockstate específico" },
                { "label": "Camadas", "value": "Lista de baixo para cima" },
                { "label": "Orientação", "value": "Canônica para south; rotaciona com o controller" }
              ]
            },
            {
              "name": "Controllers dinâmicos",
              "icon": "fas fa-microchip",
              "desc": "Bloco, item e block entity criados no startup a partir de JSONs empacotados no mod.",
              "attrs": [
                { "label": "Texturas", "value": "Seis faces semânticas com fallback automático" },
                { "label": "Formação", "value": "Validação, rotação e persistência da estrutura" },
                { "label": "Prioridade", "value": "Resolve sobreposição entre multiblocos" }
              ]
            },
            {
              "name": "Slots configuráveis",
              "icon": "fas fa-box-open",
              "desc": "Inventário com roles, filtros, limites e faces de automação por slot.",
              "attrs": [
                { "label": "Roles", "value": "input, output, fuel, upgrade, component, storage e fluid" },
                { "label": "Filtro", "value": "Item ou tag" },
                { "label": "Faces", "value": "Inserir/extrair por direção" }
              ]
            },
            {
              "name": "Energia e fluidos",
              "icon": "fas fa-bolt",
              "desc": "Capabilities data-driven de energia, fluidos e outros recursos via addons.",
              "attrs": [
                { "label": "Energia", "value": "Capacidade, recebimento e extração em FE" },
                { "label": "Tanques", "value": "Capacidade, filtro e porta por símbolo do pattern" },
                { "label": "Extras", "value": "Chemical, mana e essentia com addons" }
              ]
            },
            {
              "name": "GUI data-driven",
              "icon": "fas fa-window-maximize",
              "desc": "Layout customizável com slots posicionáveis, barras e progresso.",
              "attrs": [
                { "label": "Elementos", "value": "Slots, energia, fluidos, progresso, seta e texto" },
                { "label": "Layout padrão", "value": "176x166 quando nenhuma GUI é definida" },
                { "label": "Sincronização", "value": "Layout enviado pelo servidor ao abrir" }
              ]
            },
            {
              "name": "Receitas próprias",
              "icon": "fas fa-recycle",
              "desc": "Receitas data-driven com duração, consumo de energia e progresso persistente.",
              "attrs": [
                { "label": "Entradas", "value": "Itens, fluidos, entidades e energia" },
                { "label": "Saídas", "value": "Item, fluido ou entidade" },
                { "label": "Progresso", "value": "Salvo no NBT e retomado após recarregar" }
              ]
            }
          ]
        },
        {
          "key": "automacao",
          "title": "Automação e Ferramentas",
          "code": "SISTEMA",
          "type": "SISTEMA",
          "icon": "fas fa-gears",
          "desc": "Ferramentas no jogo para montar, visualizar e exportar multiblocos.",
          "entries": [
            {
              "name": "Montagem automática",
              "icon": "fas fa-hammer",
              "desc": "Clique em um controller não formado para montar a estrutura de forma incremental.",
              "attrs": [
                { "label": "Fonte", "value": "Inventário do jogador e containers adjacentes" },
                { "label": "Velocidade", "value": "assembly.blocks_per_tick (padrão 32)" },
                { "label": "Bloqueios", "value": "Posições obstruídas destacadas em vermelho" }
              ]
            },
            {
              "name": "Preview de estrutura",
              "icon": "fas fa-border-all",
              "desc": "Pré-visualização do pattern ao segurar um controller ou mirar em um não formado.",
              "attrs": [
                { "label": "Rotação", "value": "Segue o FACING do controller" },
                { "label": "Células", "value": "Modelo real, substituível ou bloqueado" }
              ]
            },
            {
              "name": "Exportação no criativo",
              "icon": "fas fa-file-export",
              "desc": "Shift + clique direito copia para o clipboard o JSON da estrutura conectada.",
              "attrs": [
                { "label": "Limite", "value": "export.pattern_scan_limit (padrão 256)" },
                { "label": "Formato", "value": "schema_version, id, type=storage e pattern" },
                { "label": "Orientação", "value": "Normalizada para south" }
              ]
            },
            {
              "name": "Recarregamento com /reload",
              "icon": "fas fa-rotate",
              "desc": "Atualiza definições, inventário, GUI e capabilities sem reiniciar o servidor.",
              "attrs": [
                { "label": "Controllers", "value": "Formados são revalidados" },
                { "label": "Limite", "value": "Blocos novos exigem reinício" }
              ]
            }
          ]
        },
        {
          "key": "integracoes",
          "title": "Integrações",
          "code": "ADDON",
          "type": "ADDON",
          "icon": "fas fa-plug",
          "desc": "Compatibilidade com ferramentas de receitas e addons de recursos.",
          "entries": [
            {
              "name": "Builder visual",
              "icon": "fas fa-wand-magic-sparkles",
              "desc": "Interface web para montar pattern, slots, capabilities, GUI, sons e receitas e exportar JSON.",
              "attrs": [
                { "label": "Preview 3D", "value": "Modelo e animações em tempo real" },
                { "label": "Exportação", "value": "JSON pronto para datapack" }
              ]
            },
            {
              "name": "JEI",
              "icon": "fas fa-table-list",
              "desc": "Categoria de estrutura e de receitas por controller, com transferência de ingredientes.",
              "attrs": [
                { "label": "Estrutura", "value": "Painel próprio por controller dinâmico" },
                { "label": "Receitas", "value": "Filtradas pelo recipe_type da máquina" }
              ]
            },
            {
              "name": "Jade",
              "icon": "fas fa-eye",
              "desc": "Overlay mostrando o estado da estrutura e o progresso da montagem.",
              "attrs": [
                { "label": "Estados", "value": "Formed, Unformed e Building" }
              ]
            },
            {
              "name": "Addons de recursos",
              "icon": "fas fa-puzzle-piece",
              "desc": "Suporte a capabilities extras como chemical, mana e essentia através de addons.",
              "attrs": [
                { "label": "Exemplos", "value": "Mekanism, Botania e Thaumaturge" },
                { "label": "Guia", "value": "Wiki oficial do mod" }
              ]
            }
          ]
        }
      ]
    }
  ],
  "info": [
    { "icon": "fas fa-tag", "label": "Nome", "value": "Infinity Nexus Multiblock" },
    { "icon": "fas fa-barcode", "label": "ID", "value": "infinity_nexus_multiblock" },
    { "icon": "fas fa-gem", "label": "Categoria", "value": "Tecnologia" },
    { "icon": "fas fa-user", "label": "Autor", "value": "Reavik" },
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
