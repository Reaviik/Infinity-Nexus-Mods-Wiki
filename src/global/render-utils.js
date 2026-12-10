// Helpers de render compartilhados entre todas as wikis de mods.
// Carregar antes do script de render de cada pagina.
(function (root) {
  'use strict';

  function make(tag, className) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    return el;
  }

  function assetUrl(src) {
    if (!src) return '';
    return new URL(src, document.baseURI).href;
  }

  function entryKey(entry) {
    var src = (entry && entry.src) || '';
    return src.split('/').pop().replace(/\.png$/i, '');
  }

  function entryKeyFromId(id) {
    var value = id || '';
    return value.indexOf(':') >= 0 ? value.split(':').pop() : value;
  }

  function entryDetails(entry) {
    var parts = [];
    if (entry.desc) parts.push(entry.desc);
    if (entry.obtain) parts.push(entry.obtain);
    if (entry.more) parts.push(entry.more);
    if (entry.details) parts.push(entry.details);
    (entry.attrs || []).forEach(function (attr) {
      parts.push(attr.label + ': ' + attr.value);
    });
    if (entry.id) parts.push('ID: ' + entry.id);
    return parts.join('\n');
  }

  function animateFrames(el, targets, src) {
    if (!targets.length) return;
    var probe = new Image();
    probe.onload = function () {
      var w = probe.naturalWidth;
      var h = probe.naturalHeight;
      if (!w || h <= w || h % w !== 0) return;
      var frames = h / w;
      if (frames < 2) return;

      el.classList.add('is-animated');
      el.style.setProperty('--frames', frames);
      targets.forEach(function (target) {
        target.style.backgroundSize = '100% ' + frames * 100 + '%';
        target.style.backgroundRepeat = 'no-repeat';
      });

      var frame = 0;
      var render = function () {
        var position = (frame / (frames - 1)) * 100;
        targets.forEach(function (target) {
          target.style.backgroundPosition = '50% ' + position + '%';
        });
      };
      render();
      setInterval(function () {
        frame = (frame + 1) % frames;
        render();
      }, 750);
    };
    probe.src = src;
  }

  function buildItemRender(options) {
    var opts = options || {};
    var el = make('span', 'item-render');
    var url = opts.url || assetUrl(opts.src);
    if (!url) return el;

    el.style.setProperty('--item-tex', "url('" + url + "')");
    el.setAttribute('role', 'img');
    if (opts.alt) el.setAttribute('aria-label', opts.alt);

    var stack = make('span', 'item-stack');
    var layers = 12;
    var depth = 0.11;
    for (var i = 0; i < layers; i++) {
      var t = i / (layers - 1);
      var layer = make('span', 'item-layer');
      layer.style.transform = 'translateZ(calc(var(--item-size) * ' + (-t * depth).toFixed(4) + '))';
      layer.style.filter = 'brightness(' + (1 - t * 0.55).toFixed(3) + ')';
      stack.appendChild(layer);
    }
    el.appendChild(stack);
    if (opts.animate !== false) animateFrames(el, stack.querySelectorAll('.item-layer'), url);
    return el;
  }

  function buildBlockRender(options) {
    var opts = options || {};
    var el = make('span', 'block-render');
    var url = opts.url || assetUrl(opts.src);
    el.setAttribute('role', 'img');
    if (opts.alt) el.setAttribute('aria-label', opts.alt);

    if (opts.type === 'image') {
      if (url) el.style.setProperty('--block-tex', "url('" + url + "')");
      el.classList.add('is-image');
      var image = make('span', 'block-image');
      el.appendChild(image);
      if (opts.animate !== false && url) animateFrames(el, [image], url);
      return el;
    }

    el.classList.add('is-3d');
    var cube = make('span', 'block-cube');
    if (opts.faces) {
      [['is-top', 'top'], ['is-front', 'front'], ['is-right', 'right']].forEach(function (pair) {
        var face = make('span', 'block-face ' + pair[0]);
        var faceUrl = assetUrl((opts.assetBase || '') + 'blocks/' + opts.faces[pair[1]]);
        face.style.backgroundImage = "url('" + faceUrl + "')";
        cube.appendChild(face);
      });
    } else {
      if (url) el.style.setProperty('--block-tex', "url('" + url + "')");
      ['is-top', 'is-front', 'is-right'].forEach(function (face) {
        cube.appendChild(make('span', 'block-face ' + face));
      });
      if (opts.animate !== false && url) animateFrames(el, cube.querySelectorAll('.block-face'), url);
    }
    el.appendChild(cube);
    return el;
  }

  function buildSectionShell(section) {
    var el = document.getElementById(section.key);
    if (!el) return null;
    el.innerHTML = '';

    var title = make('div', 'section-title');
    title.appendChild(make('i', section.icon || 'fas fa-cube'));
    title.appendChild(document.createTextNode(' ' + (section.title || '').toUpperCase()));
    el.appendChild(title);

    if (section.desc) {
      var desc = make('p', 'group-desc');
      desc.textContent = section.desc;
      el.appendChild(desc);
    }

    return el;
  }

  function appendEntries(grid, entries, group, section, buildEntry) {
    (entries || []).forEach(function (entry) {
      grid.appendChild(buildEntry(entry, group, section));
    });
  }

  function buildGroup(group, section, buildEntry) {
    var block = make('div', 'group-block');
    var heading = make('h3', 'group-title');
    heading.appendChild(make('i', group.icon || 'fas fa-cube'));
    heading.appendChild(document.createTextNode(' ' + group.title));
    block.appendChild(heading);

    if (group.desc) {
      var desc = make('p', 'group-desc');
      desc.textContent = group.desc;
      block.appendChild(desc);
    }

    if (group.subgroups && group.subgroups.length) {
      group.subgroups.forEach(function (sub) {
        if (sub.title) {
          var subtitle = make('h4', 'entry-subtitle');
          subtitle.textContent = sub.title;
          block.appendChild(subtitle);
        }
        if (sub.desc) {
          var subDesc = make('p', 'group-desc');
          subDesc.textContent = sub.desc;
          block.appendChild(subDesc);
        }
        var subGrid = make('div', 'entry-grid');
        appendEntries(subGrid, sub.entries, group, section, buildEntry);
        block.appendChild(subGrid);
      });
    }

    if (group.entries && group.entries.length) {
      var grid = make('div', 'entry-grid');
      appendEntries(grid, group.entries, group, section, buildEntry);
      block.appendChild(grid);
    }

    return block;
  }

  function renderSections(data, options) {
    var opts = options || {};
    (data.sections || []).forEach(function (section) {
      var el = buildSectionShell(section);
      if (!el) return;

      if (section.render === 'machines' && opts.buildMachine) {
        (section.entries || []).forEach(function (entry) {
          el.appendChild(opts.buildMachine(entry, section));
        });
        return;
      }

      (section.groups || []).forEach(function (group) {
        el.appendChild(buildGroup(group, section, opts.buildEntry));
      });
    });
  }

  function renderCommands(data) {
    var tbody = document.getElementById('command-rows');
    if (!tbody) return;
    tbody.innerHTML = '';
    (data.commands || []).forEach(function (command) {
      var row = make('tr');
      var commandCell = make('td');
      commandCell.innerHTML = command.command;
      var descriptionCell = make('td');
      descriptionCell.textContent = command.description;
      row.appendChild(commandCell);
      row.appendChild(descriptionCell);
      tbody.appendChild(row);
    });
  }

  function createMachine(machine, subText) {
    var details = make('details', 'machine-item');
    var summary = make('summary', 'machine-header');
    var icon = make('span', 'machine-icon');
    var heading = make('span', 'machine-heading');
    var name = make('span', 'machine-name');
    name.textContent = machine.name;
    var sub = make('span', 'machine-sub');
    sub.textContent = subText != null ? subText : (machine.sub || '');
    heading.appendChild(name);
    heading.appendChild(sub);

    summary.appendChild(icon);
    summary.appendChild(heading);
    summary.appendChild(make('i', 'fas fa-chevron-down machine-arrow'));
    details.appendChild(summary);

    return { details: details, icon: icon, heading: heading, name: name, sub: sub };
  }

  function copyFallback(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
    } catch (error) {
      /* ignora navegadores sem suporte */
    }
    document.body.removeChild(area);
  }

  function copyToClipboard(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {
        copyFallback(text);
        done();
      });
      return;
    }
    copyFallback(text);
    done();
  }

  function codeBlock(opts) {
    opts = opts || {};
    var text = opts.code == null ? '' : String(opts.code);
    var details = make('details', 'config-code-accordion' + (opts.className ? ' ' + opts.className : ''));
    var summary = make('summary', 'config-code-header');

    summary.appendChild(make('i', opts.icon || 'fas fa-code'));
    var title = make('span', 'config-code-title');
    title.textContent = opts.title || 'Código';
    summary.appendChild(title);

    var copyBtn = make('button', 'config-copy');
    copyBtn.type = 'button';
    copyBtn.setAttribute('aria-label', 'Copiar ' + (opts.title || 'código'));
    copyBtn.appendChild(make('i', 'fas fa-copy'));
    var copyLabel = make('span');
    copyLabel.textContent = 'Copiar';
    copyBtn.appendChild(copyLabel);
    summary.appendChild(copyBtn);

    summary.appendChild(make('i', 'fas fa-chevron-down config-code-arrow'));
    details.appendChild(summary);

    var pre = make('pre', 'config-code');
    var code = make('code');
    code.textContent = text;
    pre.appendChild(code);
    details.appendChild(pre);

    copyBtn.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      copyToClipboard(text, function () {
        var icon = copyBtn.querySelector('i');
        copyLabel.textContent = 'Copiado!';
        if (icon) icon.className = 'fas fa-check';
        copyBtn.classList.add('is-copied');
        clearTimeout(copyBtn._copyTimer);
        copyBtn._copyTimer = setTimeout(function () {
          copyLabel.textContent = 'Copiar';
          if (icon) icon.className = 'fas fa-copy';
          copyBtn.classList.remove('is-copied');
        }, 1800);
      });
    });

    return details;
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

  function recipeText(recipe) {
    if (typeof recipe === 'string') return recipe;
    if (recipe && recipe.code != null) {
      return typeof recipe.code === 'string' ? recipe.code : JSON.stringify(recipe.code, null, 2);
    }
    return recipe ? JSON.stringify(recipe, null, 2) : '';
  }

  function buildMachineFigure(print) {
    var figure = make('figure', 'machine-figure');
    if (print.gui) figure.classList.add('is-gui');

    var img = make('img');
    img.src = print.src;
    img.alt = print.alt || '';
    img.loading = 'lazy';
    figure.appendChild(img);

    if (print.caption) {
      var caption = make('figcaption');
      appendInline(caption, print.caption);
      figure.appendChild(caption);
    }

    return figure;
  }

  function buildMachineBody(machine) {
    var body = make('div', 'machine-body');

    if (machine.desc) {
      var intro = make('p');
      appendInline(intro, machine.desc);
      body.appendChild(intro);
    }

    (machine.how || []).forEach(function (block) {
      if (block.title) {
        var subtitle = make('h4', 'machine-subtitle');
        subtitle.textContent = block.title;
        body.appendChild(subtitle);
      }

      if (block.text) {
        var paragraph = make('p');
        appendInline(paragraph, block.text);
        body.appendChild(paragraph);
      }

      if (block.list && block.list.length) {
        var list = make('ul');
        block.list.forEach(function (item) {
          var row = make('li');
          appendInline(row, item);
          list.appendChild(row);
        });
        body.appendChild(list);
      }

      if (block.table) {
        var table = make('table');
        if (block.table.head) {
          var thead = make('thead');
          var headRow = make('tr');
          block.table.head.forEach(function (label) {
            var th = make('th');
            appendInline(th, label);
            headRow.appendChild(th);
          });
          thead.appendChild(headRow);
          table.appendChild(thead);
        }
        var tbody = make('tbody');
        (block.table.rows || []).forEach(function (cells) {
          var row = make('tr');
          cells.forEach(function (cell) {
            var td = make('td');
            appendInline(td, cell);
            row.appendChild(td);
          });
          tbody.appendChild(row);
        });
        table.appendChild(tbody);
        body.appendChild(table);
      }
    });

    (machine.prints || []).forEach(function (print) {
      body.appendChild(buildMachineFigure(print));
    });

    if (machine.recipe) {
      var recipe = typeof machine.recipe === 'object' ? machine.recipe : { code: machine.recipe };
      var title = recipe.title || (recipe.file ? 'Recipe (JSON) • ' + recipe.file : 'Recipe (JSON)');
      body.appendChild(codeBlock({
        title: title,
        code: recipeText(recipe),
        className: 'machine-recipe'
      }));
    }

    return body;
  }

  function renderMachineList(data, opts) {
    opts = opts || {};
    var list = document.getElementById(opts.listId || 'machine-list');
    if (!list) return;

    list.innerHTML = '';
    (data.machines || []).forEach(function (machine) {
      var parts = createMachine(machine, opts.subText ? opts.subText(machine) : null);
      if (opts.buildIcon) opts.buildIcon(machine, parts);

      var prefix = opts.templatePrefix || 'machine-';
      var template = document.getElementById(prefix + machine.id + '-body');
      if (template) {
        parts.details.appendChild(template.content.cloneNode(true));
      } else if (machine.desc || (machine.how && machine.how.length) || (machine.prints && machine.prints.length) || machine.recipe) {
        parts.details.appendChild(buildMachineBody(machine));
      }

      list.appendChild(parts.details);
    });
  }

  function countSection(data, key) {
    var section = (data.sections || []).filter(function (candidate) {
      return candidate.key === key;
    })[0];
    if (!section) return 0;

    var total = (section.entries || []).length;
    (section.groups || []).forEach(function (group) {
      total += (group.entries || []).length;
      (group.subgroups || []).forEach(function (sub) {
        total += (sub.entries || []).length;
      });
    });
    return total;
  }

  function curseBadgeUrl(kind, curseId) {
    if (kind === 'versions') return 'https://cf.way2muchnoise.eu/versions/' + curseId + '.svg';
    if (kind === 'downloads') return 'https://cf.way2muchnoise.eu/full_' + curseId + '_Downloads.svg';
    return '';
  }

  function infoCard(item, data) {
    var card = make('article', 'wiki-card info-card');
    card.appendChild(make('i', (item.icon || 'fas fa-circle-info') + ' info-icon'));

    var label = make('h4');
    label.textContent = item.label;
    card.appendChild(label);

    if (item.count) {
      var count = make('p');
      count.textContent = String(countSection(data, item.count));
      card.appendChild(count);
    } else if (item.value) {
      var value = make('p');
      value.textContent = item.value;
      card.appendChild(value);
    }

    if (item.items) {
      var list = make('ul', 'info-list');
      item.items.forEach(function (dependency) {
        var required = dependency.required !== false;
        var row = make('li', 'info-list-item');
        var name = make('span', 'info-list-name');
        name.textContent = dependency.name;
        var tag = make('span', 'info-list-tag ' + (required ? 'info-list-tag-required' : 'info-list-tag-optional'));
        tag.textContent = required ? 'Obrigatória' : 'Opcional';
        row.appendChild(name);
        row.appendChild(tag);
        list.appendChild(row);
      });
      card.appendChild(list);
    }

    if (item.badge) {
      var badge = make('img', 'cf-badge');
      badge.src = curseBadgeUrl(item.badge, data.mod ? data.mod.curseId : '');
      badge.alt = item.badgeAlt || item.label;
      card.appendChild(badge);
    }

    return card;
  }

  function renderInfo(data) {
    var grid = document.getElementById('info-grid');
    if (!grid) return;
    grid.innerHTML = '';
    (data.info || []).forEach(function (item) {
      grid.appendChild(infoCard(item, data));
    });
  }

  root.NexusRender = {
    make: make,
    assetUrl: assetUrl,
    entryKey: entryKey,
    entryKeyFromId: entryKeyFromId,
    entryDetails: entryDetails,
    animateFrames: animateFrames,
    buildItemRender: buildItemRender,
    buildBlockRender: buildBlockRender,
    buildSectionShell: buildSectionShell,
    buildGroup: buildGroup,
    renderSections: renderSections,
    renderCommands: renderCommands,
    createMachine: createMachine,
    renderMachineList: renderMachineList,
    buildMachineBody: buildMachineBody,
    buildMachineFigure: buildMachineFigure,
    codeBlock: codeBlock,
    countSection: countSection,
    curseBadgeUrl: curseBadgeUrl,
    infoCard: infoCard,
    renderInfo: renderInfo
  };
})(typeof window !== 'undefined' ? window : globalThis);
