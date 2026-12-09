// Renderiza a pagina do Infinity Nexus Core a partir de core-data.js.
(function (root) {
  'use strict';

  var ASSET_BASE = '../assets/core/';

  function make(tag, className) {
    return R.make(tag, className);
  }

  function appendInline(parent, text) {
    String(text == null ? '' : text).split(/(\*\*[^*]+\*\*|`[^`]+`)/g).forEach(function (part) {
      if (!part) return;
      if (part.length >= 4 && part.slice(0, 2) === '**' && part.slice(-2) === '**') {
        var strong = make('strong');
        strong.textContent = part.slice(2, -2);
        parent.appendChild(strong);
      } else if (part.length >= 2 && part.charAt(0) === '`' && part.charAt(part.length - 1) === '`') {
        var code = make('code');
        code.textContent = part.slice(1, -1);
        parent.appendChild(code);
      } else {
        parent.appendChild(document.createTextNode(part));
      }
    });
  }

  function buildTable(headers, rows) {
    var wrap = make('div', 'table-wrap');
    var table = make('table', 'core-table');
    var thead = make('thead');
    var headRow = make('tr');

    headers.forEach(function (label) {
      var th = make('th');
      appendInline(th, label);
      headRow.appendChild(th);
    });

    thead.appendChild(headRow);
    table.appendChild(thead);

    var tbody = make('tbody');
    rows.forEach(function (cells) {
      var row = make('tr');
      cells.forEach(function (cell) {
        var td = make('td');
        appendInline(td, cell);
        row.appendChild(td);
      });
      tbody.appendChild(row);
    });

    table.appendChild(tbody);
    wrap.appendChild(table);
    return wrap;
  }

  function buildEntry(entry, group, section) {
    var card = make('div', 'entry');
    card.setAttribute('data-more', R.entryDetails(entry));
    card.setAttribute('data-more-title', entry.detailsTitle || 'Detalhes');

    var icon = make('div', 'entry-icon');
    var key = R.entryKeyFromId(entry.id);

    if (section.kind === 'blocks') {
      icon.appendChild(make('i', entry.icon || 'fas fa-cube'));
    } else {
      icon.appendChild(R.buildItemRender({
        src: ASSET_BASE + 'items/' + key + '.png',
        alt: entry.name,
        animate: false
      }));
    }
    card.appendChild(icon);

    var name = make('span', 'entry-name');
    name.textContent = entry.name;
    card.appendChild(name);

    var sub = make('span', 'entry-sub');
    sub.textContent = entry.sub || group.code || group.type || '';
    card.appendChild(sub);

    return card;
  }

  function renderBlocks(data) {
    var mount = document.getElementById('block-table');
    if (!mount) return;

    mount.appendChild(buildTable(
      ['Bloco', 'Base visual', 'Comportamento'],
      (data.blocks || []).map(function (block) {
        return ['`' + block.name + '`', block.base, block.desc];
      })
    ));
  }

  function renderDataComponents(data) {
    var mount = document.getElementById('data-component-table');
    if (!mount) return;

    mount.appendChild(buildTable(
      ['Componente', 'Tipo e padrão', 'Uso'],
      (data.dataComponents || []).map(function (component) {
        return [component.name, component.type, component.desc];
      })
    ));
  }

  function renderTags(data) {
    var mount = document.getElementById('tag-table');
    if (!mount) return;

    mount.appendChild(buildTable(
      ['Tag', 'Tiers aceitos', 'Conteúdo'],
      (data.tags || []).map(function (tag) {
        return [tag.name, tag.tiers, tag.desc];
      })
    ));
  }

  function renderApi(data) {
    var mount = document.getElementById('api-groups');
    if (!mount) return;

    (data.api || []).forEach(function (group) {
      var card = make('article', 'wiki-card core-api-card');

      var heading = make('h3');
      heading.appendChild(make('i', group.icon || 'fas fa-code'));
      heading.appendChild(document.createTextNode(' ' + group.title));
      card.appendChild(heading);

      if (group.desc) {
        var desc = make('p');
        appendInline(desc, group.desc);
        card.appendChild(desc);
      }

      card.appendChild(buildTable(
        ['Classe / API', 'Pacote', 'Responsabilidade'],
        group.rows || []
      ));
      mount.appendChild(card);
    });
  }

  function renderIntegration(data) {
    var mount = document.getElementById('integration-content');
    if (!mount) return;

    var integration = data.integracao || {};
    if (integration.intro || (integration.steps && integration.steps.length)) {
      var flow = make('article', 'wiki-card');
      var flowTitle = make('h3');
      flowTitle.appendChild(make('i', 'fas fa-diagram-project'));
      flowTitle.appendChild(document.createTextNode(' Fluxo de integração'));
      flow.appendChild(flowTitle);

      if (integration.intro) {
        var intro = make('p');
        appendInline(intro, integration.intro);
        flow.appendChild(intro);
      }

      if (integration.steps && integration.steps.length) {
        var list = make('ol');
        integration.steps.forEach(function (step) {
          var item = make('li');
          appendInline(item, step);
          list.appendChild(item);
        });
        flow.appendChild(list);
      }

      mount.appendChild(flow);
    }

    if (integration.snippets && integration.snippets.length) {
      var examples = make('article', 'wiki-card');
      var examplesTitle = make('h3');
      examplesTitle.appendChild(make('i', 'fas fa-code'));
      examplesTitle.appendChild(document.createTextNode(' Exemplos de código'));
      examples.appendChild(examplesTitle);

      integration.snippets.forEach(function (snippet) {
        examples.appendChild(R.codeBlock({
          title: snippet.title,
          code: snippet.code,
          className: 'core-code'
        }));
      });
      mount.appendChild(examples);
    }

    if (integration.notes && integration.notes.length) {
      var notes = make('article', 'wiki-card');
      var notesTitle = make('h3');
      notesTitle.appendChild(make('i', 'fas fa-circle-info'));
      notesTitle.appendChild(document.createTextNode(' Observações'));
      notes.appendChild(notesTitle);

      var notesList = make('ul');
      integration.notes.forEach(function (note) {
        var item = make('li');
        appendInline(item, note);
        notesList.appendChild(item);
      });
      notes.appendChild(notesList);
      mount.appendChild(notes);
    }
  }

  function init() {
    R.renderSections(data, { buildEntry: buildEntry });
    renderBlocks(data);
    renderDataComponents(data);
    renderApi(data);
    renderIntegration(data);
    renderTags(data);
    R.renderInfo(data);
  }

  if (typeof document === 'undefined') return;

  var R = root.NexusRender;
  if (!R) {
    console.error('[CoreRender] NexusRender nao encontrado.');
    return;
  }

  var data = root.CORE_DATA || { sections: [], info: [] };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
