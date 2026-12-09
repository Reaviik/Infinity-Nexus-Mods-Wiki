// Dados do Steve's Carts ReTracked. Schema unico: mod, sections (render/groups/entries) e info.
window.STEVECARTS_DATA = {
  "mod": {
    "name": "Steve's Carts ReTracked",
    "id": "stevescarts",
    "category": "Tecnologia",
    "author": "Reavik",
    "curseId": 1857541
  },
  "sections": [
    {
      "key": "modulos",
      "title": "Módulos",
      "icon": "fas fa-puzzle-piece",
      "kind": "items",
      "render": "grid",
      "desc": "Passe o mouse sobre um módulo para ver a descrição, todos os atributos e o ID. Módulos são itens com a chave de tradução module.stevescarts.*.",
      "groups": [
        {
          "key": "carcacas",
          "title": "Carcaças",
          "code": "HULL",
          "type": "HULL",
          "icon": "fas fa-car-side",
          "desc": "A base do carrinho. Define a capacidade modular, quantos motores e addons cabem e a complexidade máxima por módulo.",
          "entries": [
            {
              "name": "Carcaça de Madeira",
              "id": "stevescarts:wooden_hull",
              "desc": "Carcaça inicial, leve e barata.",
              "attrs": [
                {
                  "label": "Capacidade modular",
                  "value": "50 pontos"
                },
                {
                  "label": "Motores",
                  "value": "1"
                },
                {
                  "label": "Addons",
                  "value": "0"
                },
                {
                  "label": "Complexidade máx. por módulo",
                  "value": "15"
                },
                {
                  "label": "Consumo em movimento",
                  "value": "0/tick"
                }
              ]
            },
            {
              "name": "Carcaça Padrão",
              "id": "stevescarts:standard_hull",
              "desc": "Carcaça equilibrada para carrinhos de uso geral.",
              "attrs": [
                {
                  "label": "Capacidade modular",
                  "value": "200 pontos"
                },
                {
                  "label": "Motores",
                  "value": "3"
                },
                {
                  "label": "Addons",
                  "value": "6"
                },
                {
                  "label": "Complexidade máx. por módulo",
                  "value": "50"
                },
                {
                  "label": "Consumo em movimento",
                  "value": "1/tick"
                }
              ]
            },
            {
              "name": "Carcaça Reforçada",
              "id": "stevescarts:reinforced_hull",
              "desc": "Carcaça grande para montagens pesadas.",
              "attrs": [
                {
                  "label": "Capacidade modular",
                  "value": "500 pontos"
                },
                {
                  "label": "Motores",
                  "value": "5"
                },
                {
                  "label": "Addons",
                  "value": "12"
                },
                {
                  "label": "Complexidade máx. por módulo",
                  "value": "150"
                },
                {
                  "label": "Consumo em movimento",
                  "value": "3/tick"
                }
              ]
            },
            {
              "name": "Porco Mecânico",
              "id": "stevescarts:mechanical_pig",
              "desc": "Carcaça temática com boa capacidade e consumo baixo.",
              "attrs": [
                {
                  "label": "Capacidade modular",
                  "value": "150 pontos"
                },
                {
                  "label": "Motores",
                  "value": "2"
                },
                {
                  "label": "Addons",
                  "value": "4"
                },
                {
                  "label": "Complexidade máx. por módulo",
                  "value": "50"
                },
                {
                  "label": "Consumo em movimento",
                  "value": "1/tick"
                }
              ]
            },
            {
              "name": "Carruagem de abóbora",
              "id": "stevescarts:pumpkin_chariot",
              "desc": "Carcaça sazonal pequena.",
              "attrs": [
                {
                  "label": "Capacidade modular",
                  "value": "40 pontos"
                },
                {
                  "label": "Motores",
                  "value": "1"
                },
                {
                  "label": "Addons",
                  "value": "0"
                },
                {
                  "label": "Complexidade máx. por módulo",
                  "value": "15"
                },
                {
                  "label": "Consumo em movimento",
                  "value": "0/tick"
                }
              ]
            },
            {
              "name": "Carcaça Criativa",
              "id": "stevescarts:creative_hull",
              "desc": "Carcaça de testes com capacidade máxima.",
              "attrs": [
                {
                  "label": "Capacidade modular",
                  "value": "10.000 pontos"
                },
                {
                  "label": "Motores",
                  "value": "5"
                },
                {
                  "label": "Addons",
                  "value": "12"
                },
                {
                  "label": "Complexidade máx. por módulo",
                  "value": "150"
                },
                {
                  "label": "Consumo em movimento",
                  "value": "0/tick"
                }
              ]
            },
            {
              "name": "Carcaça Galgadoriana",
              "id": "stevescarts:galgadorian_hull",
              "desc": "Carcaça de alto nível, rápida e com muita capacidade.",
              "attrs": [
                {
                  "label": "Capacidade modular",
                  "value": "1.000 pontos"
                },
                {
                  "label": "Motores",
                  "value": "5"
                },
                {
                  "label": "Addons",
                  "value": "12"
                },
                {
                  "label": "Complexidade máx. por módulo",
                  "value": "150"
                },
                {
                  "label": "Consumo em movimento",
                  "value": "9/tick"
                }
              ]
            }
          ]
        },
        {
          "key": "motores",
          "title": "Motores",
          "code": "ENGINE",
          "type": "ENGINE",
          "icon": "fas fa-bolt",
          "desc": "Fornecem energia ao carrinho. São montados na parte de trás, no topo ou nas laterais, conforme o modelo.",
          "entries": [
            {
              "name": "Motor pequeno a carvão",
              "id": "stevescarts:tiny_coal_engine",
              "desc": "Motor compacto que queima qualquer combustível de fornalha.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "1"
                },
                {
                  "label": "Lado",
                  "value": "trás"
                },
                {
                  "label": "Slots",
                  "value": "1"
                },
                {
                  "label": "Multiplicador de combustível",
                  "value": "0,5×"
                }
              ]
            },
            {
              "name": "Motor a carvão",
              "id": "stevescarts:coal_engine",
              "desc": "Motor maior, com mais slots e melhor rendimento.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "15"
                },
                {
                  "label": "Lado",
                  "value": "trás"
                },
                {
                  "label": "Slots",
                  "value": "3"
                },
                {
                  "label": "Multiplicador de combustível",
                  "value": "2,25×"
                }
              ]
            },
            {
              "name": "Motor Solar",
              "id": "stevescarts:solar_engine",
              "desc": "Gera energia sob céu limpo e luz solar plena.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "12"
                },
                {
                  "label": "Lados",
                  "value": "centro/topo"
                },
                {
                  "label": "Capacidade",
                  "value": "100.000"
                },
                {
                  "label": "Geração",
                  "value": "2/tick (50% de chance)"
                }
              ]
            },
            {
              "name": "Motor Solar Avançado",
              "id": "stevescarts:advanced_solar_engine",
              "desc": "Painel solar de alta capacidade.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "20"
                },
                {
                  "label": "Lados",
                  "value": "centro/topo"
                },
                {
                  "label": "Capacidade",
                  "value": "800.000"
                },
                {
                  "label": "Geração",
                  "value": "5/tick (50% de chance)"
                }
              ]
            },
            {
              "name": "Motor Solar Compacto",
              "id": "stevescarts:compact_solar_engine",
              "desc": "Painel solar montado nas laterais.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "32"
                },
                {
                  "label": "Lados",
                  "value": "laterais"
                },
                {
                  "label": "Capacidade",
                  "value": "25.000"
                },
                {
                  "label": "Geração",
                  "value": "5/tick (50% de chance)"
                }
              ]
            },
            {
              "name": "Motor Criativo",
              "id": "stevescarts:creative_engine",
              "desc": "Fornece energia infinita.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "1"
                },
                {
                  "label": "Energia",
                  "value": "infinita (exibe 9.001.000)"
                }
              ]
            },
            {
              "name": "Motor Térmico",
              "id": "stevescarts:thermal_engine",
              "desc": "Queima lava de um tanque.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "28"
                },
                {
                  "label": "Tanques",
                  "value": "1"
                },
                {
                  "label": "Rendimento",
                  "value": "25 de combustível por mB de lava"
                }
              ]
            },
            {
              "name": "Motor Térmico Avançado",
              "id": "stevescarts:advanced_thermal_engine",
              "desc": "Queima lava e exige água como refrigerante.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "58"
                },
                {
                  "label": "Tanques",
                  "value": "2 (lava + água)"
                },
                {
                  "label": "Rendimento",
                  "value": "60 por mB de lava"
                },
                {
                  "label": "Refrigerante",
                  "value": "90 por mB de água"
                }
              ]
            }
          ]
        },
        {
          "key": "ferramentas",
          "title": "Ferramentas",
          "code": "TOOL",
          "type": "TOOL",
          "icon": "fas fa-screwdriver-wrench",
          "desc": "Montadas na frente para minerar, cortar madeira, colher plantações e derrubar árvores.",
          "entries": [
            {
              "name": "Broca Básica",
              "id": "stevescarts:basic_drill",
              "desc": "Broca de entrada para escavação.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "10"
                },
                {
                  "label": "Lado",
                  "value": "frente"
                },
                {
                  "label": "Durabilidade",
                  "value": "300.000"
                },
                {
                  "label": "Área",
                  "value": "1x1 (1 no topo, 0 nas laterais)"
                },
                {
                  "label": "Tempo",
                  "value": "×8"
                },
                {
                  "label": "Reparo",
                  "value": "diamante"
                }
              ]
            },
            {
              "name": "Broca de Ferro",
              "id": "stevescarts:iron_drill",
              "desc": "Broca barata, porém lenta.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "3"
                },
                {
                  "label": "Lado",
                  "value": "frente"
                },
                {
                  "label": "Durabilidade",
                  "value": "50.000"
                },
                {
                  "label": "Área",
                  "value": "3x3 (3 no topo, 1 nas laterais)"
                },
                {
                  "label": "Tempo",
                  "value": "×40"
                },
                {
                  "label": "Reparo",
                  "value": "ferro"
                }
              ]
            },
            {
              "name": "Broca Reforçada",
              "id": "stevescarts:hardened_drill",
              "desc": "Broca rápida e resistente.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "45"
                },
                {
                  "label": "Lado",
                  "value": "frente"
                },
                {
                  "label": "Durabilidade",
                  "value": "1.000.000"
                },
                {
                  "label": "Área",
                  "value": "5x5 (5 no topo, 2 nas laterais)"
                },
                {
                  "label": "Tempo",
                  "value": "×4"
                },
                {
                  "label": "Reparo",
                  "value": "material endurecido"
                }
              ]
            },
            {
              "name": "Broca Galgadoriana",
              "id": "stevescarts:galgadorian_drill",
              "desc": "Broca definitiva, sem durabilidade.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "150"
                },
                {
                  "label": "Lado",
                  "value": "frente"
                },
                {
                  "label": "Durabilidade",
                  "value": "inquebrável"
                },
                {
                  "label": "Área",
                  "value": "7x7 (7 no topo, 3 nas laterais)"
                },
                {
                  "label": "Tempo",
                  "value": "×0"
                }
              ]
            },
            {
              "name": "Cortador de Madeira Básico",
              "id": "stevescarts:basic_wood_cutter",
              "desc": "Derruba árvores à frente.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "34"
                },
                {
                  "label": "Lado",
                  "value": "frente"
                },
                {
                  "label": "Durabilidade",
                  "value": "320.000"
                },
                {
                  "label": "Área",
                  "value": "3x3 (1 por lado)"
                },
                {
                  "label": "Drop",
                  "value": "80%"
                },
                {
                  "label": "Reparo",
                  "value": "diamante"
                }
              ]
            },
            {
              "name": "Cortador de Madeira Reforçado",
              "id": "stevescarts:hardened_wood_cutter",
              "desc": "Versão mais durável e com drop garantido.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "65"
                },
                {
                  "label": "Lado",
                  "value": "frente"
                },
                {
                  "label": "Durabilidade",
                  "value": "640.000"
                },
                {
                  "label": "Área",
                  "value": "5x5 (2 por lado)"
                },
                {
                  "label": "Drop",
                  "value": "100%"
                },
                {
                  "label": "Reparo",
                  "value": "material endurecido"
                }
              ]
            },
            {
              "name": "Cortador Galgadoriano de Madeira",
              "id": "stevescarts:galgadorian_wood_cutter",
              "desc": "Cortador inquebrável com bônus de drop.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "120"
                },
                {
                  "label": "Lado",
                  "value": "frente"
                },
                {
                  "label": "Durabilidade",
                  "value": "inquebrável"
                },
                {
                  "label": "Área",
                  "value": "7x7 (3 por lado)"
                },
                {
                  "label": "Drop",
                  "value": "125%"
                }
              ]
            },
            {
              "name": "Colheitadeira Básica",
              "id": "stevescarts:basic_farmer",
              "desc": "Planta e colhe em um raio pequeno.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "36"
                },
                {
                  "label": "Lado",
                  "value": "frente"
                },
                {
                  "label": "Durabilidade",
                  "value": "300.000"
                },
                {
                  "label": "Área",
                  "value": "3x3 (1 por lado)"
                },
                {
                  "label": "Reparo",
                  "value": "diamante"
                }
              ]
            },
            {
              "name": "Colheitadeira Galgadoriana",
              "id": "stevescarts:galgadorian_farmer",
              "desc": "Colheitadeira inquebrável com alcance maior.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "55"
                },
                {
                  "label": "Lado",
                  "value": "frente"
                },
                {
                  "label": "Durabilidade",
                  "value": "inquebrável"
                },
                {
                  "label": "Área",
                  "value": "5x5 (2 por lado)"
                }
              ]
            }
          ]
        },
        {
          "key": "anexos",
          "title": "Anexos",
          "code": "ATTACHMENT",
          "type": "ATTACHMENT",
          "icon": "fas fa-paperclip",
          "desc": "Funções extras como assentos, atiradores, colocadores de trilhos, regadores e construtores de ponte.",
          "entries": [
            {
              "name": "Assento",
              "id": "stevescarts:seat",
              "desc": "Permite levar um passageiro e serve de base para o fliperama, freio e controle avançado.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "3"
                },
                {
                  "label": "Lados",
                  "value": "centro/topo"
                }
              ]
            },
            {
              "name": "Queima de Fogos",
              "id": "stevescarts:firework_display",
              "desc": "Lança um fogo de artifício do inventário ao passar por um trilho ativador.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "45"
                },
                {
                  "label": "Slots",
                  "value": "15"
                },
                {
                  "label": "Cooldown",
                  "value": "20 ticks"
                }
              ]
            },
            {
              "name": "Colocador de Tochas",
              "id": "stevescarts:torch_placer",
              "desc": "Coloca tochas em blocos adjacentes escuros.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "14"
                },
                {
                  "label": "Lados",
                  "value": "laterais"
                },
                {
                  "label": "Slots",
                  "value": "3"
                },
                {
                  "label": "Limiar de luz",
                  "value": "0-15 (padrão 7)"
                },
                {
                  "label": "Parada",
                  "value": "3 ticks"
                }
              ]
            },
            {
              "name": "Colocador de Trilhos",
              "id": "stevescarts:railer",
              "desc": "Coloca trilhos à frente do carrinho.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "3"
                },
                {
                  "label": "Lado",
                  "value": "topo"
                },
                {
                  "label": "Slots",
                  "value": "3"
                },
                {
                  "label": "Parada",
                  "value": "12 ticks"
                }
              ]
            },
            {
              "name": "Colocador Grande de Trilhos",
              "id": "stevescarts:large_railer",
              "desc": "Coloca trilhos em duas fileiras.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "9"
                },
                {
                  "label": "Lado",
                  "value": "topo"
                },
                {
                  "label": "Slots",
                  "value": "6"
                },
                {
                  "label": "Parada",
                  "value": "12 ticks"
                }
              ]
            },
            {
              "name": "Construtor de Pontes",
              "id": "stevescarts:bridge_builder",
              "desc": "Constrói piso/ponte à frente usando blocos do inventário.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "12"
                },
                {
                  "label": "Lado",
                  "value": "frente"
                },
                {
                  "label": "Slots",
                  "value": "3"
                },
                {
                  "label": "Parada",
                  "value": "22 ticks"
                }
              ]
            },
            {
              "name": "Regador",
              "id": "stevescarts:hydrator",
              "desc": "Umedece terra arada usando água de um tanque; o raio acompanha a colheitadeira.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "6"
                },
                {
                  "label": "Requer",
                  "value": "1 tanque"
                },
                {
                  "label": "Alcance",
                  "value": "raio do farmer (3x3 por padrão; 5x5 no galgadoriano)"
                }
              ]
            },
            {
              "name": "Removedor de Trilhos",
              "id": "stevescarts:track_remover",
              "desc": "Remove trilhos atrás/abaixo do carrinho.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "8"
                },
                {
                  "label": "Lados",
                  "value": "topo/trás"
                },
                {
                  "label": "Atraso",
                  "value": "12 ticks"
                }
              ]
            },
            {
              "name": "Atirador",
              "id": "stevescarts:shooter",
              "desc": "Atira projéteis para frente enquanto o carrinho se move.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "15"
                },
                {
                  "label": "Lado",
                  "value": "topo"
                },
                {
                  "label": "Slots",
                  "value": "6"
                },
                {
                  "label": "Intervalos",
                  "value": "22 opções, de 1 a 650 ticks (padrão 13)"
                }
              ]
            },
            {
              "name": "Atirador Avançado",
              "id": "stevescarts:advanced_shooter",
              "desc": "Mira automaticamente em alvos detectados.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "50"
                },
                {
                  "label": "Lado",
                  "value": "topo"
                },
                {
                  "label": "Slots",
                  "value": "6"
                },
                {
                  "label": "Alcance",
                  "value": "16 blocos"
                },
                {
                  "label": "Cooldown",
                  "value": "15 ticks"
                },
                {
                  "label": "Requer",
                  "value": "1 detector de entidade"
                }
              ]
            },
            {
              "name": "Atirador Lateral",
              "id": "stevescarts:side_shooter",
              "desc": "Atirador avançado montado nas laterais.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "35"
                },
                {
                  "label": "Lados",
                  "value": "laterais"
                },
                {
                  "label": "Slots",
                  "value": "6"
                },
                {
                  "label": "Alcance",
                  "value": "16 blocos"
                },
                {
                  "label": "Cooldown",
                  "value": "15 ticks"
                },
                {
                  "label": "Requer",
                  "value": "1 detector de entidade"
                }
              ]
            }
          ]
        },
        {
          "key": "armazenamento",
          "title": "Armazenamento",
          "code": "STORAGE",
          "type": "STORAGE",
          "icon": "fas fa-box-archive",
          "desc": "Baús e tanques que guardam itens e fluidos durante o trajeto.",
          "entries": [
            {
              "name": "Baú Frontal",
              "id": "stevescarts:front_chest",
              "desc": "Baú montado na frente do carrinho.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "5"
                },
                {
                  "label": "Lado",
                  "value": "frente"
                },
                {
                  "label": "Slots",
                  "value": "12 (4×3)"
                }
              ]
            },
            {
              "name": "Baú Superior",
              "id": "stevescarts:top_chest",
              "desc": "Baú montado no topo do carrinho.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "5"
                },
                {
                  "label": "Lado",
                  "value": "topo"
                },
                {
                  "label": "Slots",
                  "value": "18 (6×3)"
                }
              ]
            },
            {
              "name": "Baús Laterais",
              "id": "stevescarts:side_chests",
              "desc": "Um inventário compartilhado renderizado nos dois lados.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "3"
                },
                {
                  "label": "Lados",
                  "value": "laterais"
                },
                {
                  "label": "Slots",
                  "value": "15 (5×3)"
                }
              ]
            },
            {
              "name": "Baú Extrator",
              "id": "stevescarts:extracting_chests",
              "desc": "Baú grande com gaveta deslizante ao abrir.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "75"
                },
                {
                  "label": "Lados",
                  "value": "laterais/centro"
                },
                {
                  "label": "Slots",
                  "value": "72 (18×4)"
                }
              ]
            },
            {
              "name": "Tanque Superior",
              "id": "stevescarts:top_tank",
              "desc": "Tanque no topo; aceita qualquer fluido.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "22"
                },
                {
                  "label": "Lado",
                  "value": "topo"
                },
                {
                  "label": "Capacidade",
                  "value": "14.000 mB"
                }
              ]
            },
            {
              "name": "Tanque frontal",
              "id": "stevescarts:front_tank",
              "desc": "Tanque montado na frente.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "15"
                },
                {
                  "label": "Lado",
                  "value": "frente"
                },
                {
                  "label": "Capacidade",
                  "value": "8.000 mB"
                }
              ]
            },
            {
              "name": "Tanques Laterais",
              "id": "stevescarts:side_tanks",
              "desc": "Um tanque compartilhado renderizado nos dois lados.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "10"
                },
                {
                  "label": "Lados",
                  "value": "laterais"
                },
                {
                  "label": "Capacidade",
                  "value": "8.000 mB"
                }
              ]
            },
            {
              "name": "Tanque aberto",
              "id": "stevescarts:open_tank",
              "desc": "Coleta água da chuva; em biomas frios coleta menos.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "22"
                },
                {
                  "label": "Lado",
                  "value": "topo"
                },
                {
                  "label": "Capacidade",
                  "value": "7.000 mB"
                },
                {
                  "label": "Chuva",
                  "value": "5 mB/20 ticks (2 mB em biomas frios)"
                }
              ]
            },
            {
              "name": "Tanque Avançado",
              "id": "stevescarts:advanced_tank",
              "desc": "Tanque grande que também pode ficar no centro.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "54"
                },
                {
                  "label": "Lados",
                  "value": "centro/topo"
                },
                {
                  "label": "Capacidade",
                  "value": "32.000 mB"
                }
              ]
            },
            {
              "name": "Tanque Criativo",
              "id": "stevescarts:creative_tank",
              "desc": "Tanque de testes com modos normal, cheio, vazio e metade.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "1"
                },
                {
                  "label": "Capacidade",
                  "value": "2.000.000.000 mB"
                }
              ]
            },
            {
              "name": "Armazenamento Interno",
              "id": "stevescarts:internal_storage",
              "desc": "Inventário interno invisível; pode ser instalado mais de uma vez.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "25"
                },
                {
                  "label": "Slots",
                  "value": "9 (3×3)"
                }
              ]
            },
            {
              "name": "Tanque Interno",
              "id": "stevescarts:internal_tank",
              "desc": "Tanque interno invisível; pode ser instalado mais de uma vez.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "37"
                },
                {
                  "label": "Capacidade",
                  "value": "4.000 mB"
                }
              ]
            },
            {
              "name": "Armazenagem de Presentes",
              "id": "stevescarts:gift_storage",
              "desc": "Gera presentes uma única vez ao ser montada.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "12"
                },
                {
                  "label": "Lados",
                  "value": "laterais"
                },
                {
                  "label": "Slots",
                  "value": "36 (9×4)"
                },
                {
                  "label": "Valor gerado",
                  "value": "50-749"
                }
              ]
            },
            {
              "name": "Cesta de Ovos",
              "id": "stevescarts:egg_basket",
              "desc": "Gera ovos de Páscoa uma única vez ao ser montada.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "14"
                },
                {
                  "label": "Lado",
                  "value": "topo"
                },
                {
                  "label": "Slots",
                  "value": "24 (6×4)"
                }
              ]
            }
          ]
        },
        {
          "key": "addons",
          "title": "Addons",
          "code": "ADDON",
          "type": "ADDON",
          "icon": "fas fa-puzzle-piece",
          "desc": "Melhorias e utilitários que alteram o comportamento do carrinho.",
          "entries": [
            {
              "name": "Porta Dinamite",
              "id": "stevescarts:dynamite_carrier",
              "desc": "Detona uma carga após um pavio configurável.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "3"
                },
                {
                  "label": "Lado",
                  "value": "topo"
                },
                {
                  "label": "Slot",
                  "value": "1 (até o máximo configurado)"
                },
                {
                  "label": "Pavio",
                  "value": "2-150 ticks (padrão 70)"
                },
                {
                  "label": "Explosão",
                  "value": "8 + 2 por dinamite"
                }
              ]
            },
            {
              "name": "Jaula",
              "id": "stevescarts:cage",
              "desc": "Captura criaturas próximas; não captura jogadores nem chefes.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "7"
                },
                {
                  "label": "Lados",
                  "value": "topo/centro"
                },
                {
                  "label": "Busca automática",
                  "value": "2 blocos"
                },
                {
                  "label": "Busca manual",
                  "value": "5 blocos"
                },
                {
                  "label": "Cooldown",
                  "value": "20 ticks"
                }
              ]
            },
            {
              "name": "Arranjador de Notas",
              "id": "stevescarts:note_sequencer",
              "desc": "Toca uma sequência de notas enquanto o carrinho anda.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "30"
                },
                {
                  "label": "Lados",
                  "value": "laterais"
                },
                {
                  "label": "Trilhas",
                  "value": "15"
                },
                {
                  "label": "Notas",
                  "value": "0-4095"
                },
                {
                  "label": "Velocidades",
                  "value": "7"
                }
              ]
            },
            {
              "name": "Fliperama do Steve",
              "id": "stevescarts:steves_arcade",
              "desc": "Minigame jogável no assento, com Tetris, Invaders e Sweeper (3 mapas).",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "10"
                },
                {
                  "label": "Requer",
                  "value": "assento"
                }
              ]
            },
            {
              "name": "Servidor de Bolo",
              "id": "stevescarts:cake_server",
              "desc": "Serve fatias de bolo para passageiros.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "10"
                },
                {
                  "label": "Lado",
                  "value": "topo"
                },
                {
                  "label": "Slot",
                  "value": "1 bolo"
                },
                {
                  "label": "Buffer",
                  "value": "66 fatias"
                }
              ]
            },
            {
              "name": "Servidor de Bolo Gostosuras ou Travessura",
              "id": "stevescarts:trick_or_treat_cake_server",
              "desc": "Versão de Halloween que serve bolo e absorve dinamite.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "15"
                },
                {
                  "label": "Lado",
                  "value": "topo"
                },
                {
                  "label": "Dinamite",
                  "value": "até 25"
                },
                {
                  "label": "Uso",
                  "value": "clique direito com dinamite explode o carrinho"
                }
              ]
            },
            {
              "name": "Detector de Entidades: Animais",
              "id": "stevescarts:entity_detector_animal",
              "desc": "Filtro de alvo para atiradores avançados/laterais.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "1"
                },
                {
                  "label": "Requer",
                  "value": "atirador avançado ou lateral"
                }
              ]
            },
            {
              "name": "Detector de Entidades: Jogador",
              "id": "stevescarts:entity_detector_player",
              "desc": "Filtro de alvo para jogadores.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "7"
                },
                {
                  "label": "Requer",
                  "value": "atirador avançado ou lateral"
                }
              ]
            },
            {
              "name": "Detector de Entidades: Aldeão",
              "id": "stevescarts:entity_detector_villager",
              "desc": "Filtro de alvo para aldeões.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "1"
                },
                {
                  "label": "Requer",
                  "value": "atirador avançado ou lateral"
                }
              ]
            },
            {
              "name": "Detector de Entidades: Monstro",
              "id": "stevescarts:entity_detector_monster",
              "desc": "Filtro de alvo para monstros.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "1"
                },
                {
                  "label": "Requer",
                  "value": "atirador avançado ou lateral"
                }
              ]
            },
            {
              "name": "Detector de Entidades: Morcego",
              "id": "stevescarts:entity_detector_bat",
              "desc": "Filtro de alvo para morcegos.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "1"
                },
                {
                  "label": "Requer",
                  "value": "atirador avançado ou lateral"
                }
              ]
            },
            {
              "name": "Projétil: Poção",
              "id": "stevescarts:projectile_potion",
              "desc": "Faz o atirador disparar poções.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "10"
                },
                {
                  "label": "Requer",
                  "value": "atirador"
                }
              ]
            },
            {
              "name": "Projétil: Bola de Fogo",
              "id": "stevescarts:projectile_fire_charge",
              "desc": "Faz o atirador disparar cargas de fogo.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "10"
                },
                {
                  "label": "Requer",
                  "value": "atirador"
                }
              ]
            },
            {
              "name": "Projétil: Ovo",
              "id": "stevescarts:projectile_egg",
              "desc": "Faz o atirador disparar ovos.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "10"
                },
                {
                  "label": "Requer",
                  "value": "atirador"
                }
              ]
            },
            {
              "name": "Projétil: Bola de Neve",
              "id": "stevescarts:projectile_snowball",
              "desc": "Faz o atirador disparar bolas de neve.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "10"
                },
                {
                  "label": "Requer",
                  "value": "atirador"
                }
              ]
            },
            {
              "name": "Projétil: Bolo",
              "id": "stevescarts:projectile_cake",
              "desc": "Faz o atirador disparar bolos.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "10"
                },
                {
                  "label": "Requer",
                  "value": "atirador"
                }
              ]
            },
            {
              "name": "Freio de Mão",
              "id": "stevescarts:brake",
              "desc": "Trava as rodas enquanto ativo e permite inverter o sentido.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "12"
                },
                {
                  "label": "Lado",
                  "value": "direita"
                },
                {
                  "label": "Requer",
                  "value": "assento"
                }
              ]
            },
            {
              "name": "Sistema Avançado de Controle",
              "id": "stevescarts:advanced_control_system",
              "desc": "Direção manual com WASD, velocidades e odômetro.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "38"
                },
                {
                  "label": "Lado",
                  "value": "direita"
                },
                {
                  "label": "Requer",
                  "value": "assento"
                },
                {
                  "label": "Velocidade",
                  "value": "0-6"
                }
              ]
            },
            {
              "name": "Núcleo de Invisibilidade",
              "id": "stevescarts:invisibility_core",
              "desc": "Deixa o carrinho invisível enquanto houver combustível.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "21"
                },
                {
                  "label": "Consumo",
                  "value": "3/tick"
                }
              ]
            },
            {
              "name": "Colorizador",
              "id": "stevescarts:colorizer",
              "desc": "Define a cor RGB do carrinho.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "15"
                },
                {
                  "label": "Canais",
                  "value": "0-255"
                },
                {
                  "label": "Incompatível",
                  "value": "randomizador de cores"
                }
              ]
            },
            {
              "name": "Randomizador de cores",
              "id": "stevescarts:color_randomizer",
              "desc": "Troca a cor do carrinho ao passar por trilho ativador.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "20"
                },
                {
                  "label": "Cooldown",
                  "value": "5 ticks"
                },
                {
                  "label": "Incompatível",
                  "value": "colorizador"
                }
              ]
            },
            {
              "name": "Fertilizador",
              "id": "stevescarts:fertilizer",
              "desc": "Fertiliza plantações no raio da colheitadeira.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "10"
                },
                {
                  "label": "Capacidade",
                  "value": "768"
                },
                {
                  "label": "Consumo",
                  "value": "bone meal/fertilizante"
                }
              ]
            },
            {
              "name": "Incinerador",
              "id": "stevescarts:incinerator",
              "desc": "Queima itens iguais aos filtros usando lava.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "23"
                },
                {
                  "label": "Filtros",
                  "value": "4"
                },
                {
                  "label": "Consumo",
                  "value": "3 mB de lava por item"
                },
                {
                  "label": "Requer",
                  "value": "ferramenta e tanque"
                }
              ]
            },
            {
              "name": "Incinerador Criativo",
              "id": "stevescarts:creative_incinerator",
              "desc": "Destrói qualquer item instantaneamente.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "1"
                },
                {
                  "label": "Requer",
                  "value": "ferramenta"
                }
              ]
            },
            {
              "name": "Suprimentos Criativo",
              "id": "stevescarts:creative_supplies",
              "desc": "Impede o consumo de blocos/itens colocados pelo carrinho.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "1"
                }
              ]
            },
            {
              "name": "Derretedor",
              "id": "stevescarts:melter",
              "desc": "Derrete neve numa área ao redor.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "10"
                },
                {
                  "label": "Área",
                  "value": "15×15×3"
                },
                {
                  "label": "Intervalo",
                  "value": "70 ticks"
                },
                {
                  "label": "Requer",
                  "value": "combustível"
                },
                {
                  "label": "Incompatível",
                  "value": "derretedor extremo"
                }
              ]
            },
            {
              "name": "Derretedor Extremo",
              "id": "stevescarts:extreme_melter",
              "desc": "Derrete neve e transforma gelo em água.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "19"
                },
                {
                  "label": "Área",
                  "value": "15×15×3"
                },
                {
                  "label": "Intervalo",
                  "value": "70 ticks"
                },
                {
                  "label": "Incompatível",
                  "value": "derretedor"
                }
              ]
            },
            {
              "name": "Congelador",
              "id": "stevescarts:freezer",
              "desc": "Gera camadas de neve numa área ao redor.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "24"
                },
                {
                  "label": "Área",
                  "value": "15×15×3"
                },
                {
                  "label": "Intervalo",
                  "value": "70 ticks"
                },
                {
                  "label": "Incompatível",
                  "value": "derretedor ou derretedor extremo"
                }
              ]
            },
            {
              "name": "Produtor de Verrugas do Nether",
              "id": "stevescarts:crop_nether_wart",
              "desc": "Planta e colhe verrugas do Nether.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "20"
                },
                {
                  "label": "Requer",
                  "value": "colheitadeira"
                }
              ]
            },
            {
              "name": "Extrator de Minério",
              "id": "stevescarts:ore_extractor",
              "desc": "Procura minérios conectados e direciona a broca.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "80"
                },
                {
                  "label": "Busca",
                  "value": "até 200 blocos"
                },
                {
                  "label": "Requer",
                  "value": "broca"
                }
              ]
            },
            {
              "name": "Cortador de Grama",
              "id": "stevescarts:lawn_mower",
              "desc": "Corta flores e tosquia entidades próximas.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "38"
                },
                {
                  "label": "Lados",
                  "value": "laterais"
                },
                {
                  "label": "Área",
                  "value": "15×15×3"
                },
                {
                  "label": "Intervalo",
                  "value": "70 ticks"
                }
              ]
            },
            {
              "name": "Máquina de Limpeza",
              "id": "stevescarts:cleaning_machine",
              "desc": "Atrai itens e recolhe itens/flechas para os baús.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "23"
                },
                {
                  "label": "Lado",
                  "value": "centro"
                },
                {
                  "label": "Atração",
                  "value": "3 blocos"
                },
                {
                  "label": "Coleta",
                  "value": "1 bloco"
                }
              ]
            },
            {
              "name": "Carregador de Chunk",
              "id": "stevescarts:chunk_loader",
              "desc": "Mantém os chunks ao redor carregados enquanto ativo.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "84"
                },
                {
                  "label": "Área",
                  "value": "3×3 chunks"
                },
                {
                  "label": "Consumo",
                  "value": "5/tick"
                }
              ]
            },
            {
              "name": "Broca Inteligente",
              "id": "stevescarts:drill_intelligence",
              "desc": "Grade 9×11 para escolher quais blocos a broca pode minerar.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "21"
                },
                {
                  "label": "Requer",
                  "value": "broca"
                }
              ]
            },
            {
              "name": "Observador de Energia",
              "id": "stevescarts:power_observer",
              "desc": "Monitora motores e dispara sinais por área.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "12"
                },
                {
                  "label": "Áreas",
                  "value": "4"
                },
                {
                  "label": "Motores por área",
                  "value": "16"
                },
                {
                  "label": "Limiar",
                  "value": "0-999"
                },
                {
                  "label": "Requer",
                  "value": "motor"
                }
              ]
            },
            {
              "name": "Ordenhadeira",
              "id": "stevescarts:milker",
              "desc": "Ordenha a vaca presa na gaiola.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "26"
                },
                {
                  "label": "Produção",
                  "value": "75 mB de leite por segundo"
                },
                {
                  "label": "Requer",
                  "value": "gaiola"
                }
              ]
            },
            {
              "name": "Banco de Experiência",
              "id": "stevescarts:experience_bank",
              "desc": "Armazena e entrega experiência.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "36"
                },
                {
                  "label": "Capacidade",
                  "value": "1.500 XP"
                },
                {
                  "label": "Saque",
                  "value": "50 por vez"
                }
              ]
            },
            {
              "name": "Forjador",
              "id": "stevescarts:crafter",
              "desc": "Fabrica receitas 3×3 e envia o resultado direto para os baús.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "22"
                },
                {
                  "label": "Grade",
                  "value": "3×3"
                }
              ]
            },
            {
              "name": "Forjador avançado",
              "id": "stevescarts:advanced_crafter",
              "desc": "Forjador com buffer de saída e controle de produção.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "42"
                },
                {
                  "label": "Grade",
                  "value": "3×3"
                },
                {
                  "label": "Saída",
                  "value": "3 slots"
                },
                {
                  "label": "Modos",
                  "value": "infinito, limite (1-999) e desativado"
                }
              ]
            },
            {
              "name": "Forno de Fundição",
              "id": "stevescarts:smelter",
              "desc": "Funde um item por vez e envia o resultado aos baús.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "22"
                },
                {
                  "label": "Entrada",
                  "value": "1"
                },
                {
                  "label": "Ciclo",
                  "value": "40 ticks"
                },
                {
                  "label": "Buffer",
                  "value": "10"
                }
              ]
            },
            {
              "name": "Forno de Fundição Avançada",
              "id": "stevescarts:advanced_smelter",
              "desc": "Funde com buffer de entrada e saída.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "42"
                },
                {
                  "label": "Entrada",
                  "value": "2"
                },
                {
                  "label": "Saída",
                  "value": "1"
                },
                {
                  "label": "Ciclo",
                  "value": "40 ticks"
                }
              ]
            },
            {
              "name": "Controlador de Altura",
              "id": "stevescarts:height_controller",
              "desc": "Define a altura-alvo da broca e mostra referências de minérios.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "20"
                },
                {
                  "label": "Y alvo",
                  "value": "0-255"
                }
              ]
            },
            {
              "name": "Fornecedor de Informações",
              "id": "stevescarts:information_provider",
              "desc": "Exibe seis indicadores do carrinho.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "12"
                },
                {
                  "label": "Indicadores",
                  "value": "nome, distância, posição, combustível, armazenamento e durabilidade"
                }
              ]
            },
            {
              "name": "Extensor da Área de Plantação",
              "id": "stevescarts:planter_range_extender",
              "desc": "Aumenta o alcance de plantio do cortador de madeira; o alcance efetivo é o maior entre o tier do cortador e o extensor.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "20"
                },
                {
                  "label": "Alcance",
                  "value": "1-7"
                },
                {
                  "label": "Requer",
                  "value": "cortador de madeira"
                }
              ]
            },
            {
              "name": "Encantador",
              "id": "stevescarts:enchanter",
              "desc": "Aplica encantamentos a ferramentas e atiradores usando livros.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "72"
                },
                {
                  "label": "Slots",
                  "value": "3 livros"
                },
                {
                  "label": "Requer",
                  "value": "ferramenta ou atirador"
                },
                {
                  "label": "Encantamentos",
                  "value": "fortuna, eficiência, inquebrável, durabilidade, poder, impacto, chama, infinidade e tiro"
                }
              ]
            },
            {
              "name": "Sensor de Líquidos",
              "id": "stevescarts:liquid_sensors",
              "desc": "Detecta fluidos/blocos caindo à frente e aciona a limpeza.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "27"
                },
                {
                  "label": "Requer",
                  "value": "broca"
                }
              ]
            },
            {
              "name": "Limpador de Líquidos",
              "id": "stevescarts:liquid_cleaner",
              "desc": "Drena fontes de fluido ao redor para os tanques.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "30"
                },
                {
                  "label": "Lado",
                  "value": "centro"
                },
                {
                  "label": "Limite",
                  "value": "100 blocos"
                },
                {
                  "label": "Raio",
                  "value": "~14 blocos"
                },
                {
                  "label": "Requer",
                  "value": "sensor de líquidos e tanque"
                }
              ]
            },
            {
              "name": "Escudo Divino",
              "id": "stevescarts:divine_shield",
              "desc": "Torna o carrinho imune a dano e apaga fogo enquanto ativo.",
              "attrs": [
                {
                  "label": "Complexidade",
                  "value": "60"
                },
                {
                  "label": "Consumo",
                  "value": "20/tick"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "key": "maquinas",
      "title": "Máquinas",
      "icon": "fas fa-industry",
      "kind": "machines",
      "render": "machines",
      "desc": "Blocos de automação: montador de carrinhos e gerenciadores de itens e fluidos.",
      "entries": [
        {
          "name": "Montador de Carrinho",
          "id": "stevescarts:cart_assembler",
          "desc": "Monta carrinhos a partir de módulos e combustível.",
          "sub": "Montador • 31 slots",
          "attrs": [
            {
              "label": "Slots",
              "value": "31 (1 carcaça, 5 motores, 1 ferramenta, 6 anexos, 4 armazenamentos, 12 addons, 1 saída e 1 combustível)"
            },
            {
              "label": "Combustível",
              "value": "4.000 base (+5.000 baterias, +15.000 cristais)"
            },
            {
              "label": "Tanque térmico",
              "value": "12.000 mB"
            },
            {
              "label": "Face superior",
              "value": "só insere módulos/combustível"
            },
            {
              "label": "Faces laterais/inferior",
              "value": "inserem módulos/combustível e extraem apenas a saída"
            },
            {
              "label": "Face nula",
              "value": "inventário completo"
            }
          ]
        },
        {
          "name": "Gerenciador de Carga",
          "id": "stevescarts:cargo_manager",
          "desc": "Transfere itens entre o carrinho e quatro grupos coloridos.",
          "sub": "Itens • 4 grupos",
          "attrs": [
            {
              "label": "Slots",
              "value": "60 (4 grupos de 15)"
            },
            {
              "label": "Lados",
              "value": "6"
            },
            {
              "label": "Modos",
              "value": "desativado, importar, exportar"
            },
            {
              "label": "Quantidades",
              "value": "1/3/8/16/32/64 itens ou 1/2/3/5 pilhas"
            },
            {
              "label": "Ciclo",
              "value": "24 ticks"
            },
            {
              "label": "Retenção",
              "value": "até 40 ticks"
            }
          ]
        },
        {
          "name": "Gerenciador de fluidos",
          "id": "stevescarts:fluid_manager",
          "desc": "Transfere fluidos entre o carrinho e quatro tanques.",
          "sub": "Fluidos • 4 tanques",
          "attrs": [
            {
              "label": "Tanques",
              "value": "4 × 32.000 mB"
            },
            {
              "label": "Slots de contêiner",
              "value": "12 (entrada/saída por tanque)"
            },
            {
              "label": "Lados",
              "value": "6"
            },
            {
              "label": "Modos",
              "value": "desativado, importar, exportar"
            },
            {
              "label": "Baldes",
              "value": "troca a cada 5 ticks"
            }
          ]
        },
        {
          "name": "Distribuidor Externo",
          "id": "stevescarts:external_distributor",
          "desc": "Roteia itens/fluidos de um manager para os seis lados.",
          "sub": "Roteamento • 6 lados",
          "attrs": [
            {
              "label": "Configurações",
              "value": "22 (11 de item e 11 de fluido)"
            },
            {
              "label": "Lados",
              "value": "6"
            },
            {
              "label": "Requer",
              "value": "manager de carga/fluido acima ou abaixo"
            }
          ]
        },
        {
          "name": "Alterador de Módulos",
          "id": "stevescarts:module_toggler",
          "desc": "Liga/desliga módulos quando o carrinho passa.",
          "sub": "Controle • 7 opções",
          "attrs": [
            {
              "label": "Opções",
              "value": "7 (broca, escudo, invisibilidade, carregador de chunk, gaiola automática, gaiola manual e removedor de trilhos)"
            },
            {
              "label": "Estados",
              "value": "desativado, ativar, desativar, alternar e variantes por lado laranja/azul"
            }
          ]
        }
      ]
    },
    {
      "key": "blocos",
      "title": "Blocos",
      "icon": "fas fa-cube",
      "kind": "blocks",
      "render": "grid",
      "groups": [
        {
          "key": "detectores-e-trilhos",
          "title": "Detectores e trilhos",
          "code": "",
          "type": "Detector",
          "icon": "fas fa-train",
          "desc": "Blocos e trilhos que controlam o carrinho com base em condições e redstone.",
          "entries": [
            {
              "name": "Detector Manager",
              "id": "stevescarts:detector_manager",
              "desc": "Avalia condições e emite redstone/notifica managers adjacentes, sem parar o carrinho.",
              "attrs": [
                {
                  "label": "Condições",
                  "value": "modo legado (sempre, redstone, carga, passageiro) ou árvore com AND/OR/NOT/XOR, redirecionamentos e saídas de redstone"
                }
              ]
            },
            {
              "name": "Unidade Detectora",
              "id": "stevescarts:detector_unit",
              "desc": "Para o carrinho enquanto a condição for verdadeira.",
              "attrs": [
                {
                  "label": "Condições",
                  "value": "árvore configurável"
                }
              ]
            },
            {
              "name": "Detector Station",
              "id": "stevescarts:detector_station",
              "desc": "Segura o carrinho e o libera quando a condição é atendida.",
              "attrs": [
                {
                  "label": "Condições",
                  "value": "árvore configurável"
                }
              ]
            },
            {
              "name": "Detector Junction",
              "id": "stevescarts:detector_junction",
              "desc": "Alterna o trilho de junção acima quando a condição é atendida.",
              "attrs": [
                {
                  "label": "Condições",
                  "value": "árvore configurável · **Não para** o carrinho"
                }
              ]
            },
            {
              "name": "Unidade Detectora com Redstone",
              "id": "stevescarts:detector_redstone_unit",
              "desc": "Emite redstone e para o carrinho quando a condição é verdadeira.",
              "attrs": [
                {
                  "label": "Condições",
                  "value": "árvore configurável"
                }
              ]
            },
            {
              "name": "Cruzamento de Trilhos",
              "id": "stevescarts:junction_rail",
              "desc": "Trilho cuja direção é escolhida pelo carrinho modular ao passar.",
              "attrs": []
            },
            {
              "name": "Trilho Detector Avançado",
              "id": "stevescarts:advanced_detector_rail",
              "desc": "Trilho que abre a interface do detector logo abaixo ao ser clicado.",
              "attrs": []
            }
          ]
        },
        {
          "key": "blocos-de-metal",
          "title": "Blocos de metal",
          "code": "",
          "type": "Bloco",
          "icon": "fas fa-cube",
          "desc": "Blocos de armazenamento e decoração feitos de metais do mod.",
          "entries": [
            {
              "name": "Bloco de Metal Reforçado",
              "id": "stevescarts:reinforced_metal_block",
              "desc": "Bloco de armazenamento/decorativo de metal reforçado; pode ser convertido de volta em 9 metais.",
              "attrs": []
            },
            {
              "name": "Bloco Galgadoriano",
              "id": "stevescarts:galgadorian_block",
              "desc": "Bloco de armazenamento/decorativo de metal galgadoriano; pode ser convertido de volta em 9 metais.",
              "attrs": []
            },
            {
              "name": "Bloco Galgadoriano Aprimorado",
              "id": "stevescarts:enhanced_galgadorian_block",
              "desc": "Bloco de armazenamento/decorativo de metal galgadoriano aprimorado; pode ser convertido de volta em 9 metais.",
              "attrs": []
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
      "groups": [
        {
          "key": "blocos-de-upgrade",
          "title": "Blocos de upgrade",
          "code": "",
          "type": "Upgrade",
          "icon": "fas fa-arrow-up",
          "desc": "Upgrades instalados no montador para acelerar, baratear ou automatizar a montagem.",
          "entries": [
            {
              "name": "Upgrade: Baterias",
              "id": "stevescarts:batteries_upgrade",
              "desc": "Aumenta a capacidade do montador e recarrega combustível.",
              "attrs": [
                {
                  "label": "Capacidade",
                  "value": "+5.000"
                },
                {
                  "label": "Recarga",
                  "value": "40 a cada 60 ticks (~0,67/tick)"
                }
              ]
            },
            {
              "name": "Upgrade: Cristais de Energia",
              "id": "stevescarts:power_crystal_upgrade",
              "desc": "Aumenta muito a capacidade e a recarga.",
              "attrs": [
                {
                  "label": "Capacidade",
                  "value": "+15.000"
                },
                {
                  "label": "Recarga",
                  "value": "150 a cada 60 ticks (2,5/tick)"
                }
              ]
            },
            {
              "name": "Upgrade: Conhecimento dos módulos",
              "id": "stevescarts:module_knowledge_upgrade",
              "desc": "Acelera a montagem com base na quantidade de módulos.",
              "attrs": [
                {
                  "label": "Tempo",
                  "value": "-750 por módulo, -5.000 base"
                },
                {
                  "label": "Eficiência",
                  "value": "-0,01"
                }
              ]
            },
            {
              "name": "Upgrade: Espionagem industrial",
              "id": "stevescarts:industrial_espionage_upgrade",
              "desc": "Aceleração forte de montagem.",
              "attrs": [
                {
                  "label": "Tempo",
                  "value": "-2.500 por módulo, -14.000 base"
                },
                {
                  "label": "Eficiência",
                  "value": "-0,01"
                }
              ]
            },
            {
              "name": "Upgrade: Montador experiente",
              "id": "stevescarts:experienced_assembler_upgrade",
              "desc": "Melhora a eficiência às custas de combustível.",
              "attrs": [
                {
                  "label": "Custo",
                  "value": "+0,3"
                },
                {
                  "label": "Eficiência",
                  "value": "+0,1"
                }
              ]
            },
            {
              "name": "Upgrade: Nova Era",
              "id": "stevescarts:new_era_upgrade",
              "desc": "Montagem muito mais eficiente, com custo alto.",
              "attrs": [
                {
                  "label": "Custo",
                  "value": "+30"
                },
                {
                  "label": "Eficiência",
                  "value": "+1,0"
                }
              ]
            },
            {
              "name": "Upgrade: Ecologicamente correto",
              "id": "stevescarts:co2_friendly_upgrade",
              "desc": "Reduz o custo de combustível.",
              "attrs": [
                {
                  "label": "Custo",
                  "value": "-0,15"
                }
              ]
            },
            {
              "name": "Upgrade: Motor genérico",
              "id": "stevescarts:generic_engine_upgrade",
              "desc": "Permite usar qualquer combustível de fornalha no montador.",
              "attrs": [
                {
                  "label": "Custo",
                  "value": "+0,05"
                }
              ]
            },
            {
              "name": "Upgrade: Módulo de entrada",
              "id": "stevescarts:module_input_upgrade",
              "desc": "Puxa módulos de contêineres adjacentes para o montador.",
              "attrs": [
                {
                  "label": "Inventário",
                  "value": "21 slots (7×3)"
                }
              ]
            },
            {
              "name": "Atualização: Insumo de Produção",
              "id": "stevescarts:production_input_upgrade",
              "desc": "Usa um carrinho-modelo como blueprint e só aceita os módulos faltantes.",
              "attrs": [
                {
                  "label": "Slot",
                  "value": "1 blueprint"
                }
              ]
            },
            {
              "name": "Upgrade: Ejetor de Carrinho",
              "id": "stevescarts:cart_deployer_upgrade",
              "desc": "Ejeta o carrinho montado sobre um trilho a dois blocos de distância.",
              "attrs": []
            },
            {
              "name": "Upgrade: Modificador de Carrinho",
              "id": "stevescarts:cart_modifier_upgrade",
              "desc": "Permite desmontar carrinhos montados de volta em módulos.",
              "attrs": [
                {
                  "label": "Inventário",
                  "value": "31 slots"
                }
              ]
            },
            {
              "name": "Upgrade: Guindaste de Carrinho",
              "id": "stevescarts:cart_crane_upgrade",
              "desc": "Recicla um carrinho que passe ao lado, desde que o modificador esteja presente.",
              "attrs": []
            },
            {
              "name": "Upgrade: Controle por Redstone",
              "id": "stevescarts:redstone_control_upgrade",
              "desc": "Inicia a montagem quando o montador recebe sinal de redstone.",
              "attrs": []
            },
            {
              "name": "Upgrade: Modo Criativo",
              "id": "stevescarts:creative_mode_upgrade",
              "desc": "Montagem instantânea e sem custo de combustível.",
              "attrs": [
                {
                  "label": "Custo",
                  "value": "-1"
                },
                {
                  "label": "Eficiência",
                  "value": "+10.000"
                }
              ]
            },
            {
              "name": "Upgrade: Demolidor Rápido",
              "id": "stevescarts:quick_demolisher_upgrade",
              "desc": "Acelera a reciclagem de módulos.",
              "attrs": [
                {
                  "label": "Tempo",
                  "value": "-8.000 por módulo reciclado"
                }
              ]
            },
            {
              "name": "Upgrade: Entropia",
              "id": "stevescarts:entropy_upgrade",
              "desc": "Acelera a reciclagem, mas atrasa a montagem.",
              "attrs": [
                {
                  "label": "Tempo",
                  "value": "+3.000 por módulo, -32.000 por módulo reciclado"
                }
              ]
            },
            {
              "name": "Upgrade: Conexão com o Gerenciador",
              "id": "stevescarts:manager_bridge_upgrade",
              "desc": "Conecta o carrinho ejetado a um manager próximo.",
              "attrs": [
                {
                  "label": "Tempo",
                  "value": "+200"
                }
              ]
            },
            {
              "name": "Upgrade: Motor Térmico",
              "id": "stevescarts:thermal_engine_upgrade",
              "desc": "Adiciona um tanque de lava ao montador e converte lava em combustível.",
              "attrs": [
                {
                  "label": "Tanque",
                  "value": "12.000 mB"
                },
                {
                  "label": "Conversão",
                  "value": "×3, até 200/tick"
                },
                {
                  "label": "Custo",
                  "value": "+0,05"
                }
              ]
            },
            {
              "name": "Upgrade: Painel Solar",
              "id": "stevescarts:solar_panel_upgrade",
              "desc": "Recarrega o montador sob luz solar direta.",
              "attrs": [
                {
                  "label": "Acima do montador",
                  "value": "400 a cada 60 ticks"
                },
                {
                  "label": "Mesmo nível",
                  "value": "240 a cada 60 ticks"
                },
                {
                  "label": "Abaixo",
                  "value": "0"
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
      "groups": [
        {
          "key": "componentes",
          "title": "Componentes",
          "code": "",
          "type": "Componente",
          "icon": "fas fa-gears",
          "desc": "Itens usados como componentes de crafting e fundição.",
          "entries": [
            {
              "name": "Roda de Madeira",
              "id": "stevescarts:wooden_wheels",
              "desc": "Roda básica de madeira para carrinhos.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Roda de Ferro",
              "id": "stevescarts:iron_wheels",
              "desc": "Roda reforçada de ferro para carrinhos.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Pigmento Vermelho",
              "id": "stevescarts:red_pigment",
              "desc": "Pigmento vermelho; componente de crafting.",
              "attrs": []
            },
            {
              "name": "Pigmento Verde",
              "id": "stevescarts:green_pigment",
              "desc": "Pigmento verde; componente de crafting.",
              "attrs": []
            },
            {
              "name": "Pigmento Azul",
              "id": "stevescarts:blue_pigment",
              "desc": "Pigmento azul; componente de crafting.",
              "attrs": []
            },
            {
              "name": "Vidro O Mágico",
              "id": "stevescarts:glass_o_magic",
              "desc": "Vidro encantado usado em componentes de interface.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Dinamite",
              "id": "stevescarts:dynamite",
              "desc": "Carga explosiva usada pelo porta-dinamite e pelo bolo de Halloween.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "munição/componente"
                }
              ]
            },
            {
              "name": "Circuito Simples",
              "id": "stevescarts:simple_pcb",
              "desc": "Placa de circuito básica para máquinas, detectores e upgrades.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Interface Gráfica",
              "id": "stevescarts:graphical_interface",
              "desc": "Interface gráfica usada em componentes eletrônicos.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Alavanca Bruta",
              "id": "stevescarts:raw_handle",
              "desc": "Cabo bruto de ferro; assado vira cabo refinado.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "fundição"
                }
              ]
            },
            {
              "name": "Alavanca Refinada",
              "id": "stevescarts:refined_handle",
              "desc": "Cabo de ferramenta refinado; base para o cabo de velocidade.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Alavanca de Velocidade",
              "id": "stevescarts:speed_handle",
              "desc": "Cabo de velocidade para módulos de controle.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Volante",
              "id": "stevescarts:wheel",
              "desc": "Roda de ferro usada em componentes de carrinho.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Lâmina de Serra",
              "id": "stevescarts:saw_blade",
              "desc": "Lâmina de serra de diamante para cortadores de madeira.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Circuito Avançado",
              "id": "stevescarts:advanced_pcb",
              "desc": "Circuito avançado para upgrades e máquinas.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Núcleo Cortador de Madeira",
              "id": "stevescarts:wood_cutting_core",
              "desc": "Núcleo de corte para cortadores de madeira.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Endurecedor Puro",
              "id": "stevescarts:raw_hardener",
              "desc": "Endurecedor bruto; refinado na fornalha.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "fundição"
                }
              ]
            },
            {
              "name": "Endurecedor Refinado",
              "id": "stevescarts:refined_hardener",
              "desc": "Endurecedor refinado usado em malha e metal estabilizado.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Malha Endurecida",
              "id": "stevescarts:hardened_mesh",
              "desc": "Malha endurecida usada em metal estabilizado.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Metal Estabilizado",
              "id": "stevescarts:stabilized_metal",
              "desc": "Metal estabilizado; base do metal reforçado e do Galgador.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Metal Reforçado",
              "id": "stevescarts:reinforced_metal",
              "desc": "Liga reforçada usada em upgrades, blocos e rodas.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Rodas Reforçadas",
              "id": "stevescarts:reinforced_wheels",
              "desc": "Rodas de metal reforçado para carrinhos.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Tubo",
              "id": "stevescarts:pipe",
              "desc": "Tubo usado em componentes de tiro e fluidos.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Central de Tiro",
              "id": "stevescarts:shooting_station",
              "desc": "Estação de tiro usada em componentes de armamento.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Escaneador de Entidade",
              "id": "stevescarts:entity_scanner",
              "desc": "Escaneador de entidades para detectores.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Analisador de Entidades",
              "id": "stevescarts:entity_analyzer",
              "desc": "Analisador de entidades para detectores.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Disco vazio",
              "id": "stevescarts:empty_disk",
              "desc": "Disco vazio para armazenar dados de detectores.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Tritocha",
              "id": "stevescarts:tri_torch",
              "desc": "Tocha tripla decorativa/componente de iluminação.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Chapa de Baú",
              "id": "stevescarts:chest_pane",
              "desc": "Chapa de baú de madeira; base para baús maiores.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Chapa Grande de Baú",
              "id": "stevescarts:large_chest_pane",
              "desc": "Chapa maior para baús.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Chapa Enorme de Baú",
              "id": "stevescarts:huge_chest_pane",
              "desc": "Chapa enorme para baús.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Cadeado de Baú",
              "id": "stevescarts:chest_lock",
              "desc": "Cadeado para baús e painéis.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Chapa de Ferro",
              "id": "stevescarts:iron_pane",
              "desc": "Chapa de ferro para baús; base para painéis dinâmicos.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Chapa Grande de Ferro",
              "id": "stevescarts:large_iron_pane",
              "desc": "Chapa grande de ferro para o gerenciador de carga.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Chapa Enorme de Ferro",
              "id": "stevescarts:huge_iron_pane",
              "desc": "Chapa enorme de ferro para o gerenciador de carga.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Painel Dinâmico",
              "id": "stevescarts:dynamic_pane",
              "desc": "Painel dinâmico usado em baús e no gerenciador de carga.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Painel Dinâmico Grande",
              "id": "stevescarts:large_dynamic_pane",
              "desc": "Painel dinâmico grande para o gerenciador de carga.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Painel Dinâmico Enorme",
              "id": "stevescarts:huge_dynamic_pane",
              "desc": "Painel dinâmico enorme para o gerenciador de carga.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Ventilador de Limpeza",
              "id": "stevescarts:cleaning_fan",
              "desc": "Ventilador para o sistema de limpeza.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Núcleo de Limpeza",
              "id": "stevescarts:cleaning_core",
              "desc": "Núcleo do sistema de limpeza.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Tubo de Limpeza",
              "id": "stevescarts:cleaning_tube",
              "desc": "Tubo do sistema de limpeza.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Fusível",
              "id": "stevescarts:fuse",
              "desc": "Fusível usado para fabricar dinamite.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Painel solar",
              "id": "stevescarts:solar_panel",
              "desc": "Painel solar usado no upgrade solar e no painel avançado.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Olho de Galgador",
              "id": "stevescarts:eye_of_galgador",
              "desc": "Olho de Galgador usado em upgrades e no Pedaço de Galgador.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Pedaço de Galgador",
              "id": "stevescarts:lump_of_galgador",
              "desc": "Pedaço de Galgador; fundido em metal galgadoriano.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "fundição"
                }
              ]
            },
            {
              "name": "Metal Galgadoriano",
              "id": "stevescarts:galgadorian_metal",
              "desc": "Metal galgadoriano para blocos, rodas e serras.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Pedaço Grande de Galgador",
              "id": "stevescarts:large_lump_of_galgador",
              "desc": "Pedaço grande de Galgador; base do metal aprimorado.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Metal Galgadoriano Aprimorado",
              "id": "stevescarts:enhanced_galgadorian_metal",
              "desc": "Metal galgadoriano aprimorado para o bloco aprimorado.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Presente Roubado",
              "id": "stevescarts:stolen_present",
              "desc": "Presente colecionável de evento.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "item de evento"
                }
              ]
            },
            {
              "name": "Papel de presente verde",
              "id": "stevescarts:green_wrapping_paper",
              "desc": "Papel de presente colecionável de evento.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "item de evento"
                }
              ]
            },
            {
              "name": "Papel de presente vermelho",
              "id": "stevescarts:red_wrapping_paper",
              "desc": "Papel de presente colecionável de evento.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "item de evento"
                }
              ]
            },
            {
              "name": "Gorro quentinho",
              "id": "stevescarts:warm_hat",
              "desc": "Gorro colecionável de evento.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "item de evento"
                }
              ]
            },
            {
              "name": "Laço de presente vermelho",
              "id": "stevescarts:red_gift_ribbon",
              "desc": "Laço colecionável de evento.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "item de evento"
                }
              ]
            },
            {
              "name": "Laço de presente amarelo",
              "id": "stevescarts:yellow_gift_ribbon",
              "desc": "Laço colecionável de evento.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "item de evento"
                }
              ]
            },
            {
              "name": "Meia",
              "id": "stevescarts:sock",
              "desc": "Meia colecionável de evento.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "item de evento"
                }
              ]
            },
            {
              "name": "Meia Cheia",
              "id": "stevescarts:stuffed_sock",
              "desc": "Meia cheia colecionável de evento.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "item de evento"
                }
              ]
            },
            {
              "name": "Painel Solar Avançado",
              "id": "stevescarts:advanced_solar_panel",
              "desc": "Painel solar avançado usado no upgrade de painel solar.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Upgrade em Branco",
              "id": "stevescarts:blank_upgrade",
              "desc": "Base para todos os upgrades.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Válvula do tanque",
              "id": "stevescarts:tank_valve",
              "desc": "Válvula para componentes de tanque.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Painel do tanque",
              "id": "stevescarts:tank_pane",
              "desc": "Painel de vidro para tanques.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Painel de tanque grande",
              "id": "stevescarts:large_tank_pane",
              "desc": "Painel grande de vidro para tanques.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Painel enorme do tanque",
              "id": "stevescarts:huge_tank_pane",
              "desc": "Painel enorme de vidro para tanques.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Núcleo de limpeza fluida",
              "id": "stevescarts:fluid_cleaning_core",
              "desc": "Núcleo do sistema de limpeza de fluidos.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Tubo de limpeza de fluidos",
              "id": "stevescarts:fluid_cleaning_tube",
              "desc": "Tubo do sistema de limpeza de fluidos.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Ovo de Páscoa Explosivo",
              "id": "stevescarts:explosive_easter_egg",
              "desc": "Ovo comestível que causa uma pequena explosão.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "comida/evento"
                },
                {
                  "label": "Efeito",
                  "value": "explosão 0,1 e 2 de fome"
                }
              ]
            },
            {
              "name": "Ovo de Páscoa Flamejante",
              "id": "stevescarts:burning_easter_egg",
              "desc": "Ovo comestível que incendeia e dá respiração aquática.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "comida/evento"
                },
                {
                  "label": "Efeito",
                  "value": "100 ticks de fogo e respiração aquática por 30 s"
                }
              ]
            },
            {
              "name": "Ovo de Páscoa Brilhante",
              "id": "stevescarts:glistering_easter_egg",
              "desc": "Ovo comestível que regenera vida.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "comida/evento"
                },
                {
                  "label": "Efeito",
                  "value": "regeneração III por 2,5 s"
                }
              ]
            },
            {
              "name": "Ovo de Páscoa de Chocolate",
              "id": "stevescarts:chocolate_easter_egg",
              "desc": "Ovo comestível que dá velocidade.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "comida/evento"
                },
                {
                  "label": "Efeito",
                  "value": "velocidade V por 15 s"
                }
              ]
            },
            {
              "name": "Ovo de Páscoa Pintado",
              "id": "stevescarts:painted_easter_egg",
              "desc": "Ovo arremessável de Páscoa.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "arremesso/evento"
                }
              ]
            },
            {
              "name": "Cesta",
              "id": "stevescarts:basket",
              "desc": "Cesta de Páscoa decorativa/colecionável.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "item de evento"
                }
              ]
            },
            {
              "name": "Tora de Carvalho",
              "id": "stevescarts:oak_log",
              "desc": "Tora obtida pelo cortador de madeira.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "fabrica tábuas de carvalho"
                }
              ]
            },
            {
              "name": "Galho de Carvalho",
              "id": "stevescarts:oak_twig",
              "desc": "Galho obtido pelo cortador de madeira.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "fabrica gravetos"
                }
              ]
            },
            {
              "name": "Tora de Pinheiro",
              "id": "stevescarts:spruce_log",
              "desc": "Tora obtida pelo cortador de madeira.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "fabrica tábuas de pinheiro"
                }
              ]
            },
            {
              "name": "Galho de Pinheiro",
              "id": "stevescarts:spruce_twig",
              "desc": "Galho obtido pelo cortador de madeira.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "fabrica gravetos"
                }
              ]
            },
            {
              "name": "Tora de Bétula",
              "id": "stevescarts:birch_log",
              "desc": "Tora obtida pelo cortador de madeira.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "fabrica tábuas de bétula"
                }
              ]
            },
            {
              "name": "Galho de Bétula",
              "id": "stevescarts:birch_twig",
              "desc": "Galho obtido pelo cortador de madeira.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "fabrica gravetos"
                }
              ]
            },
            {
              "name": "Tora de Madeira da Selva",
              "id": "stevescarts:jungle_log",
              "desc": "Tora obtida pelo cortador de madeira.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "fabrica tábuas da selva"
                }
              ]
            },
            {
              "name": "Galho de Madeira da Selva",
              "id": "stevescarts:jungle_twig",
              "desc": "Galho obtido pelo cortador de madeira.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "fabrica gravetos"
                }
              ]
            },
            {
              "name": "Lâmina de Serra Endurecida",
              "id": "stevescarts:hardened_saw_blade",
              "desc": "Lâmina de serra de metal reforçado.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Lâmina de Serra Galgadoriana",
              "id": "stevescarts:galgadorian_saw_blade",
              "desc": "Lâmina de serra de metal galgadoriano.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Rodas Galgadorianas",
              "id": "stevescarts:galgadorian_wheels",
              "desc": "Rodas de metal galgadoriano para carrinhos.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Lâmina de Ferro",
              "id": "stevescarts:iron_blade",
              "desc": "Lâmina de ferro usada no braço de lâminas.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            },
            {
              "name": "Braço de Lâminas",
              "id": "stevescarts:blade_arm",
              "desc": "Braço com lâminas para o cortador de grama.",
              "attrs": [
                {
                  "label": "Uso",
                  "value": "componente de crafting"
                }
              ]
            }
          ]
        },
        {
          "key": "carrinho",
          "title": "Carrinho",
          "code": "",
          "type": "Item",
          "icon": "fas fa-cart-shopping",
          "desc": "O carrinho modular montado pelo montador.",
          "entries": [
            {
              "name": "Carrinho Modular",
              "id": "stevescarts:cart",
              "desc": "Carrinho montado pelo montador, contendo todos os módulos instalados.",
              "attrs": [
                {
                  "label": "Empilhamento",
                  "value": "1"
                }
              ]
            }
          ]
        }
      ]
    }
  ],
  "config": [
    {
      "key": "disable_cart_assembler_time",
      "default": "false",
      "description": "Desativa o tempo de montagem no Montador de Carrinho; ainda exige combustível."
    },
    {
      "key": "maximum_number_of_dynamites",
      "default": "50",
      "description": "Quantidade máxima de dinamite que um carrinho transportador pode levar (0–50)."
    },
    {
      "key": "use_arcade_sounds",
      "default": "true",
      "description": "Ativa os sons do fliperama (arcade)."
    },
    {
      "key": "use_tetris_mob_sounds",
      "default": "true",
      "description": "Usa sons de mobs no minigame de Tetris do fliperama."
    },
    {
      "key": "max_drill_width",
      "default": "4",
      "description": "Largura máxima que as brocas mineram além do carrinho; diâmetro = largura × 2 + 1 (1–4)."
    },
    {
      "key": "disabled_modules",
      "default": "[\"stevescarts:projectile_fire_charge\"]",
      "description": "IDs de módulos desativados no carregamento; ficam ocultos de receitas, aba criativa, paleta de detectores e presentes. Exige reiniciar."
    },
    {
      "key": "enable_easter",
      "default": "true",
      "description": "Permite que o evento de Páscoa ocorra no período."
    },
    {
      "key": "enable_halloween",
      "default": "true",
      "description": "Permite que o evento de Halloween ocorra no período."
    },
    {
      "key": "enable_christmas",
      "default": "true",
      "description": "Permite que o evento de Natal ocorra no período."
    },
    {
      "key": "persistent_easter",
      "default": "false",
      "description": "Faz o evento de Páscoa ficar ativo todos os dias."
    },
    {
      "key": "persistent_halloween",
      "default": "false",
      "description": "Faz o evento de Halloween ficar ativo todos os dias."
    },
    {
      "key": "persistent_christmas",
      "default": "false",
      "description": "Faz o evento de Natal ficar ativo todos os dias."
    },
    {
      "key": "iron_tier_repair_items",
      "default": "[\"minecraft:iron_ingot\"]",
      "description": "Itens ou #tags que reparam ferramentas de tier de ferro."
    },
    {
      "key": "diamond_tier_repair_items",
      "default": "[\"#c:gems/diamond\"]",
      "description": "Itens ou #tags que reparam ferramentas de tier de diamante."
    },
    {
      "key": "hardened_tier_repair_items",
      "default": "[\"stevescarts:reinforced_metal\"]",
      "description": "Itens ou #tags que reparam ferramentas de tier reforçado."
    }
  ],
  "configFile": "config/stevescarts-common.toml",
  "configCode": `[settings]
# Desativa o tempo de montagem no Montador de Carrinho; ainda exige combustível
disable_cart_assembler_time = false

# Quantidade máxima de dinamite que um carrinho transportador pode levar (0–50)
maximum_number_of_dynamites = 50

# Ativa os sons do fliperama (arcade)
use_arcade_sounds = true

# Usa sons de mobs no minigame de Tetris do fliperama
use_tetris_mob_sounds = true

# Largura máxima que as brocas mineram além do carrinho; diâmetro = largura * 2 + 1 (1–4)
max_drill_width = 4

# IDs de módulos desativados no carregamento (ocultos de receitas, aba criativa, paleta de detectores e presentes)
disabled_modules = ["stevescarts:projectile_fire_charge"]

[events]
# Permite que o evento de Páscoa ocorra no período
enable_easter = true

# Permite que o evento de Halloween ocorra no período
enable_halloween = true

# Permite que o evento de Natal ocorra no período
enable_christmas = true

# Faz o evento de Páscoa ficar ativo todos os dias
persistent_easter = false

# Faz o evento de Halloween ficar ativo todos os dias
persistent_halloween = false

# Faz o evento de Natal ficar ativo todos os dias
persistent_christmas = false

[repair]
# Itens ou #tags que reparam ferramentas de tier de ferro
iron_tier_repair_items = ["minecraft:iron_ingot"]

# Itens ou #tags que reparam ferramentas de tier de diamante
diamond_tier_repair_items = ["#c:gems/diamond"]

# Itens ou #tags que reparam ferramentas de tier reforçado
hardened_tier_repair_items = ["stevescarts:reinforced_metal"]`,
  "info": [
    { "icon": "fas fa-tag", "label": "Nome", "value": "Steve's Carts ReTracked" },
    { "icon": "fas fa-barcode", "label": "ID", "value": "stevescarts" },
    { "icon": "fas fa-gem", "label": "Categoria", "value": "Tecnologia" },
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
