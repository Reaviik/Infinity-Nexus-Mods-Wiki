// Dados do Piled Ingots. Schema unico: mod, sections (render/groups/entries) e info.
window.PILEDINGOTS_DATA = {
  "mod": {
    "name": "Piled Ingots",
    "id": "piled_ingots",
    "category": "Armazenamento",
    "author": "Reavik",
    "curseId": 1771560
  },
  "sections": [
    {
      "key": "blocos",
      "title": "Blocos",
      "icon": "fas fa-cubes",
      "kind": "blocks",
      "render": "grid",
      "desc": "Passe o mouse sobre o bloco para ver a descrição, os atributos e o ID.",
      "groups": [
        {
          "key": "pilhas",
          "title": "Pilhas de Lingotes",
          "code": "BLOCO",
          "type": "BLOCO",
          "icon": "fas fa-cubes",
          "desc": "Armazenamento decorativo no mundo que guarda até 64 lingotes, agrupados em camadas de 8.",
          "entries": [
            {
              "name": "Ingot Pile",
              "id": "piled_ingots:ingot_pile",
              "desc": "Pilha de lingotes no estilo TFC. Aceita qualquer item da tag c:ingots e guarda o tipo e a ordem de cada lingote.",
              "attrs": [
                {
                  "label": "Capacidade",
                  "value": "64 lingotes"
                },
                {
                  "label": "Lingotes por camada",
                  "value": "8"
                },
                {
                  "label": "Dureza / Resistência",
                  "value": "2.5 / 6.0"
                },
                {
                  "label": "Som",
                  "value": "Metal"
                },
                {
                  "label": "Suporte",
                  "value": "Precisa de um bloco sólido ou de outra pilha abaixo"
                },
                {
                  "label": "Drops",
                  "value": "Devolve todos os lingotes guardados"
                }
              ]
            }
          ]
        }
      ]
    }
  ],
  "info": [
    { "icon": "fas fa-tag", "label": "Nome", "value": "Piled Ingots" },
    { "icon": "fas fa-barcode", "label": "ID", "value": "piled_ingots" },
    { "icon": "fas fa-gem", "label": "Categoria", "value": "Armazenamento" },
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
