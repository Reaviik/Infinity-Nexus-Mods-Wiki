// Renderiza a pagina do Infinity Nexus Essentials.
// O sidebar lista os modulos; ao selecionar, a unica categoria (#modulo)
// e preenchida com os dados do modulo escolhido.
(function (root) {
  'use strict';

  if (typeof document === 'undefined') return;

  var R = root.NexusRender;
  if (!R) {
    console.error('[EssentialsRender] NexusRender nao encontrado.');
    return;
  }

  var data = root.ESSENTIALS_DATA || { modules: [], info: [] };
  var modules = {};

  (data.modules || []).forEach(function (module) {
    modules[module.key] = module;
  });

  function moduleLinks() {
    return document.querySelectorAll('.sidebar [data-module]');
  }

  function sortedModules() {
    return (data.modules || []).slice().sort(function (a, b) {
      return String(a.name || a.key || '').localeCompare(
        String(b.name || b.key || ''), 'pt-BR', { sensitivity: 'base' });
    });
  }

  function sortModuleLinks() {
    var list = document.getElementById('module-list');
    if (!list) return;

    var items = Array.prototype.slice.call(list.querySelectorAll('[data-module]'));
    if (!items.length) return;

    items.sort(function (a, b) {
      var moduleA = modules[a.getAttribute('data-module')] || {};
      var moduleB = modules[b.getAttribute('data-module')] || {};
      return String(moduleA.name || moduleA.key || '').localeCompare(
        String(moduleB.name || moduleB.key || ''), 'pt-BR', { sensitivity: 'base' });
    });

    var infoLink = list.querySelector('a[href="#info"]');
    var reference = infoLink ? infoLink.parentElement : null;

    items.forEach(function (link) {
      var item = link.parentElement;
      if (!item) return;
      if (reference) {
        list.insertBefore(item, reference);
      } else {
        list.appendChild(item);
      }
    });
  }

  function setActive(key) {
    Array.prototype.forEach.call(moduleLinks(), function (link) {
      var active = link.getAttribute('data-module') === key;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function paragraph(text) {
    var p = R.make('p');
    p.textContent = text;
    return p;
  }

  function bulletList(items) {
    var ul = R.make('ul');
    (items || []).forEach(function (item) {
      var li = R.make('li');
      li.textContent = item;
      ul.appendChild(li);
    });
    return ul;
  }

  function cellContent(cell) {
    if (cell && typeof cell === 'object') {
      if (cell.code != null) {
        var code = R.make('code');
        code.textContent = String(cell.code);
        return code;
      }
      if (cell.text != null) {
        return document.createTextNode(String(cell.text));
      }
    }
    return document.createTextNode(cell == null ? '' : String(cell));
  }

  function buildTable(headers, rows, className) {
    var table = R.make('table', className || '');
    var thead = R.make('thead');
    var headRow = R.make('tr');
    headers.forEach(function (label) {
      var th = R.make('th');
      th.textContent = label;
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    table.appendChild(thead);

    var tbody = R.make('tbody');
    (rows || []).forEach(function (cells) {
      var row = R.make('tr');
      cells.forEach(function (cell) {
        var td = R.make('td');
        td.appendChild(cellContent(cell));
        row.appendChild(td);
      });
      tbody.appendChild(row);
    });
    table.appendChild(tbody);
    return table;
  }

  function buildGroup(icon, title, build, id) {
    var wrap = R.make('div', 'group-block');
    if (id) wrap.id = id;
    var heading = R.make('h3', 'group-title');
    heading.appendChild(R.make('i', icon));
    heading.appendChild(document.createTextNode(' ' + title));
    wrap.appendChild(heading);

    var card = R.make('div', 'wiki-card');
    build(card);
    wrap.appendChild(card);
    return wrap;
  }

  function buildDetails(module, container) {
    (module.details || []).forEach(function (block, index) {
      container.appendChild(buildGroup(block.icon || 'fas fa-circle-info', block.title || 'Detalhes',
        function (card) {
          if (block.text) card.appendChild(paragraph(block.text));
          if (block.list && block.list.length) card.appendChild(bulletList(block.list));
        }, module.key + '-detalhe-' + index));
    });
  }

  function buildCommands(module, container) {
    if (!module.commands || !module.commands.length) return;
    container.appendChild(buildGroup('fas fa-terminal', 'COMANDOS', function (card) {
      card.appendChild(buildTable(['Comando', 'Descrição', 'Acesso'], module.commands.map(function (entry) {
        return [{ code: entry.command }, entry.description, entry.access || 'Jogador'];
      })));
    }, module.key + '-comandos'));
  }

  function buildPermissions(module, container) {
    if (!module.permissions || !module.permissions.length) return;
    container.appendChild(buildGroup('fas fa-key', 'PERMISSÕES', function (card) {
      card.appendChild(buildTable(['Permissão', 'Descrição'], module.permissions.map(function (entry) {
        return [{ code: entry.node }, entry.description];
      })));
    }, module.key + '-permissoes'));
  }

  function buildConfig(module, container) {
    if (!module.configFile && !(module.config && module.config.length) && !module.configCode) return;
    container.appendChild(buildGroup('fas fa-sliders', 'CONFIGURAÇÃO', function (card) {
      if (module.configFile) {
        var fileLine = R.make('p');
        fileLine.appendChild(document.createTextNode('Arquivo: '));
        var fileCode = R.make('code');
        fileCode.textContent = module.configFile;
        fileLine.appendChild(fileCode);
        card.appendChild(fileLine);
      }

      if (module.config && module.config.length) {
        card.appendChild(buildTable(['Configuração', 'Padrão', 'Descrição'], module.config.map(function (entry) {
          return [{ code: entry.key }, entry.default, entry.description];
        }), 'config-table'));
      }

      if (module.configCode) {
        card.appendChild(R.codeBlock({
          title: module.configFile ? module.configFile.split('/').pop() : 'Configuração (TOML)',
          code: module.configCode
        }));
      }
    }, module.key + '-config'));
  }

  function buildFiles(module, container) {
    if (!module.files || !module.files.length) return;
    container.appendChild(buildGroup('fas fa-folder-open', 'ARQUIVOS', function (card) {
      card.appendChild(buildTable(['Arquivo', 'Descrição'], module.files.map(function (entry) {
        return [{ code: entry.path }, entry.description];
      })));
    }, module.key + '-arquivos'));
  }

  function normalizeSearch(text) {
    return String(text == null ? '' : text)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function initSearch() {
    var input = document.getElementById('module-search');
    var list = document.getElementById('module-list');
    var empty = document.getElementById('module-empty');
    if (!input || !list) return;

    function applyFilter() {
      var term = normalizeSearch(input.value).trim();
      var visible = 0;

      Array.prototype.forEach.call(list.querySelectorAll('[data-module]'), function (link) {
        var module = modules[link.getAttribute('data-module')] || {};
        var haystack = normalizeSearch([
          module.name,
          module.category,
          module.key,
          module.desc
        ].join(' '));
        var match = !term || haystack.indexOf(term) >= 0;
        var item = link.parentElement;
        if (item && item.classList.contains('category-item')) {
          item.hidden = !match;
        }
        if (match) visible++;
      });

      if (empty) empty.hidden = visible !== 0;
    }

    input.addEventListener('input', applyFilter);
    input.addEventListener('search', applyFilter);
  }

  function buildSearchIndex() {
    var index = [];

    sortedModules().forEach(function (module) {
      function add(type, label, text, anchor) {
        index.push({
          module: module,
          type: type,
          label: label || module.name,
          text: text || '',
          anchor: anchor,
          haystack: normalizeSearch([type, label, text].join(' '))
        });
      }

      add('Módulo', module.name, [module.desc, module.category].join(' '), module.key + '-visao');

      (module.summary || []).forEach(function (text) {
        add('Sobre', module.name, text, module.key + '-visao');
      });

      (module.details || []).forEach(function (block, i) {
        add('Detalhes', block.title || module.name,
          [block.text].concat(block.list || []).join(' '),
          module.key + '-detalhe-' + i);
      });

      (module.commands || []).forEach(function (entry) {
        add('Comando', entry.command, entry.description, module.key + '-comandos');
      });

      (module.permissions || []).forEach(function (entry) {
        add('Permissão', entry.node, entry.description, module.key + '-permissoes');
      });

      (module.config || []).forEach(function (entry) {
        add('Config', entry.key, entry.description, module.key + '-config');
      });

      (module.files || []).forEach(function (entry) {
        add('Arquivo', entry.path, entry.description, module.key + '-arquivos');
      });
    });

    return index;
  }

  function snippet(text, term) {
    var value = String(text || '');
    if (value.length <= 110) return value;

    var position = normalizeSearch(value).indexOf(term);
    if (position < 0) return value.slice(0, 105) + '...';

    var start = Math.max(0, position - 40);
    var end = Math.min(value.length, start + 110);
    return (start > 0 ? '...' : '') + value.slice(start, end) + (end < value.length ? '...' : '');
  }

  function initMainSearch() {
    var input = document.getElementById('module-search-main');
    var results = document.getElementById('module-search-results');
    if (!input || !results) return;

    var index = buildSearchIndex();

    function closeResults() {
      results.hidden = true;
      results.innerHTML = '';
    }

    function openResults(term) {
      var normalized = normalizeSearch(term).trim();
      if (!normalized) {
        closeResults();
        return;
      }

      var matches = index.filter(function (entry) {
        return entry.haystack.indexOf(normalized) >= 0;
      }).slice(0, 12);

      results.innerHTML = '';

      if (!matches.length) {
        var empty = R.make('div', 'module-search-empty');
        empty.textContent = 'Nenhum conteúdo encontrado.';
        results.appendChild(empty);
      } else {
        matches.forEach(function (entry) {
          var item = R.make('button', 'module-search-item');
          item.type = 'button';
          item.appendChild(R.make('i', entry.module.icon || 'fas fa-cube'));

          var main = R.make('span', 'result-main');
          var name = R.make('span', 'result-name');
          name.textContent = entry.label;
          main.appendChild(name);
          var desc = R.make('span', 'result-desc');
          desc.textContent = snippet(entry.text, normalized);
          main.appendChild(desc);
          item.appendChild(main);

          var meta = R.make('span', 'result-cat');
          meta.textContent = entry.module.name + ' · ' + entry.type;
          item.appendChild(meta);

          item.addEventListener('click', function () {
            renderModule(entry.module.key);
            input.value = '';
            closeResults();
            var target = document.getElementById(entry.anchor);
            if (target && target.scrollIntoView) {
              target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          });

          results.appendChild(item);
        });
      }

      results.hidden = false;
    }

    input.addEventListener('input', function () {
      openResults(input.value);
    });
    input.addEventListener('focus', function () {
      if (input.value.trim()) openResults(input.value);
    });
    document.addEventListener('click', function (event) {
      if (event.target === input || results.contains(event.target)) return;
      closeResults();
    });
  }

  function showPlaceholder() {
    var container = document.getElementById('modulo');
    if (!container) return;

    container.innerHTML = '';

    var title = R.make('div', 'section-title');
    title.appendChild(R.make('i', 'fas fa-cube'));
    title.appendChild(document.createTextNode(' MÓDULO'));
    container.appendChild(title);

    var note = R.make('p', 'group-desc');
    note.textContent = 'Selecione um módulo na barra lateral para ver os detalhes.';
    container.appendChild(note);

    setActive(null);
  }

  function setSobreVisible(visible) {
    var sobre = document.getElementById('sobre');
    if (sobre) sobre.hidden = !visible;
  }

  function showSobre() {
    setSobreVisible(true);
    var container = document.getElementById('modulo');
    if (container) {
      container.innerHTML = '';
      container.hidden = true;
    }
    setActive(null);
  }

  function renderModule(key) {
    var module = modules[key];
    var container = document.getElementById('modulo');
    if (!module || !container) return;

    setSobreVisible(false);
    container.hidden = false;
    container.innerHTML = '';

    var title = R.make('div', 'section-title');
    title.appendChild(R.make('i', module.icon || 'fas fa-cube'));
    title.appendChild(document.createTextNode(' ' + String(module.name || '').toUpperCase()));
    container.appendChild(title);

    var overview = R.make('div', 'wiki-card');
    overview.id = module.key + '-visao';

    if (module.category) {
      var tag = R.make('span', 'mod-tag');
      tag.textContent = module.category;
      overview.appendChild(tag);
    }

    var heading = R.make('h3');
    heading.textContent = module.name || '';
    overview.appendChild(heading);

    (module.summary && module.summary.length ? module.summary : [module.desc]).forEach(function (text) {
      if (text) overview.appendChild(paragraph(text));
    });

    container.appendChild(overview);

    buildDetails(module, container);
    buildCommands(module, container);
    buildPermissions(module, container);
    buildConfig(module, container);
    buildFiles(module, container);

    setActive(key);
  }

  function init() {
    sortModuleLinks();
    R.renderInfo(data);

    Array.prototype.forEach.call(moduleLinks(), function (link) {
      link.addEventListener('click', function () {
        renderModule(link.getAttribute('data-module'));
      });
    });

    var sobreLink = document.querySelector('.sidebar a[href="#sobre"]');
    if (sobreLink) {
      sobreLink.addEventListener('click', showSobre);
    }

    initSearch();
    initMainSearch();
    showSobre();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
