// Renderiza a secao de configuracao a partir de um objeto de dados do mod.
// Uso: <section id="config" data-config-source="MINER_DATA"></section>
// O objeto apontado deve ter os campos opcionais: config, configCode, configCommand e configFile.
(function (root) {
  'use strict';

  function make(tag, className) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    return el;
  }

  function configFileLabel(data) {
    if (data.configFile) return data.configFile;
    var id = data.mod && data.mod.id ? data.mod.id : '';
    return id ? 'config/' + id + '-common.toml' : 'config';
  }

  function buildTitle(section, icon, title) {
    var heading = make('div', 'section-title');
    heading.appendChild(make('i', icon));
    heading.appendChild(document.createTextNode(' ' + title.toUpperCase()));
    section.appendChild(heading);
  }

  function buildRows(tbody, rows) {
    (rows || []).forEach(function (entry) {
      var row = make('tr');
      var keyCell = make('td');
      var code = make('code');
      code.textContent = entry.key;
      keyCell.appendChild(code);
      var defaultCell = make('td');
      defaultCell.textContent = entry.default;
      var descCell = make('td');
      descCell.textContent = entry.description;
      row.appendChild(keyCell);
      row.appendChild(defaultCell);
      row.appendChild(descCell);
      tbody.appendChild(row);
    });
  }

  function buildCode(data, card) {
    var codeText = data.configCode || '';
    if (!codeText) return;

    var R = root.NexusRender;
    if (!R || !R.codeBlock) return;

    card.appendChild(R.codeBlock({
      title: 'Config padrão (TOML)',
      code: codeText
    }));
  }

  function renderSection(section, data) {
    var rows = data.config || [];
    if (!rows.length && !data.configCode) return;

    var icon = section.getAttribute('data-config-icon') || 'fas fa-sliders';
    var title = section.getAttribute('data-config-title') || 'Config';

    section.innerHTML = '';
    section.classList.add('config-section');
    buildTitle(section, icon, title);

    var card = make('div', 'wiki-card config-card');

    var intro = make('p');
    intro.appendChild(document.createTextNode('Configurações padrão do arquivo '));
    var fileCode = make('code');
    fileCode.textContent = configFileLabel(data);
    intro.appendChild(fileCode);
    intro.appendChild(document.createTextNode('. '));
    if (data.configCommand) {
      intro.appendChild(document.createTextNode('Use o comando '));
      var commandCode = make('code');
      commandCode.textContent = data.configCommand;
      intro.appendChild(commandCode);
      intro.appendChild(document.createTextNode(' para recarregar os valores em jogo.'));
    } else {
      intro.appendChild(document.createTextNode('Recarregue o mod para aplicar os valores em jogo.'));
    }
    card.appendChild(intro);

    if (rows.length) {
      var table = make('table', 'config-table');
      var thead = make('thead');
      var headRow = make('tr');
      ['Configuração', 'Padrão', 'Descrição'].forEach(function (label) {
        var th = make('th');
        th.textContent = label;
        headRow.appendChild(th);
      });
      thead.appendChild(headRow);
      table.appendChild(thead);
      var tbody = make('tbody');
      buildRows(tbody, rows);
      table.appendChild(tbody);
      card.appendChild(table);
    }

    buildCode(data, card);
    section.appendChild(card);
  }

  function init() {
    var sections = document.querySelectorAll('[data-config-source]');
    for (var i = 0; i < sections.length; i++) {
      var section = sections[i];
      var data = root[section.getAttribute('data-config-source')];
      if (data) renderSection(section, data);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
