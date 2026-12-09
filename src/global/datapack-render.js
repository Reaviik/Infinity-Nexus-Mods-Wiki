// Renderiza a categoria opcional "Datapack": guia de customizacao do mod.
// Uso: <section id="datapack" data-datapack-source="MINER_DATA"></section>
// O objeto apontado deve ter o campo opcional: datapack { title, icon, desc, groups[] }.
(function (root) {
  'use strict';

  function make(tag, className) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    return el;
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

  function addParagraphs(container, text) {
    (text || '').split('\n').forEach(function (line) {
      if (!line.trim()) return;
      var paragraph = make('p');
      paragraph.textContent = line;
      container.appendChild(paragraph);
    });
  }

  function buildCodeBlock(container, entry) {
    if (!entry.code) return;

    var wrap = make('div', 'datapack-code-block');
    var pre = make('pre', 'datapack-code');
    var code = make('code');
    code.textContent = entry.code;
    pre.appendChild(code);
    wrap.appendChild(pre);

    var copyBtn = make('button', 'datapack-copy');
    copyBtn.type = 'button';
    copyBtn.setAttribute('aria-label', 'Copiar código');
    copyBtn.appendChild(make('i', 'fas fa-copy'));
    var copyLabel = make('span');
    copyLabel.textContent = 'Copiar';
    copyBtn.appendChild(copyLabel);

    copyBtn.addEventListener('click', function (event) {
      event.preventDefault();
      copyToClipboard(entry.code, function () {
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

    wrap.appendChild(copyBtn);
    container.appendChild(wrap);
  }

  function buildEntry(entry) {
    var block = make('div', 'datapack-entry');

    if (entry.name) {
      var heading = make('h4');
      heading.textContent = entry.name;
      block.appendChild(heading);
    }

    addParagraphs(block, entry.desc || entry.description || '');

    if (entry.list && entry.list.length) {
      var list = make('ul');
      entry.list.forEach(function (item) {
        var li = make('li');
        li.textContent = item;
        list.appendChild(li);
      });
      block.appendChild(list);
    }

    if (entry.file) {
      var file = make('p', 'datapack-file');
      file.appendChild(document.createTextNode('Arquivo: '));
      var fileCode = make('code');
      fileCode.textContent = entry.file;
      file.appendChild(fileCode);
      block.appendChild(file);
    }

    buildCodeBlock(block, entry);
    return block;
  }

  function buildGroup(group) {
    var card = make('div', 'wiki-card datapack-group');
    var heading = make('h3');
    if (group.icon) {
      heading.appendChild(make('i', group.icon));
      heading.appendChild(document.createTextNode(' '));
    }
    heading.appendChild(document.createTextNode(group.title || ''));
    card.appendChild(heading);

    if (group.desc) addParagraphs(card, group.desc);

    (group.entries || []).forEach(function (entry) {
      card.appendChild(buildEntry(entry));
    });

    return card;
  }

  function renderSection(section, data) {
    var pack = data.datapack;
    if (!pack) return;

    var icon = section.getAttribute('data-datapack-icon') || pack.icon || 'fas fa-file-code';
    var title = section.getAttribute('data-datapack-title') || pack.title || 'Datapack';

    section.innerHTML = '';
    section.classList.add('datapack-section');

    var heading = make('div', 'section-title');
    heading.appendChild(make('i', icon));
    heading.appendChild(document.createTextNode(' ' + title.toUpperCase()));
    section.appendChild(heading);

    if (pack.desc) {
      var desc = make('p', 'group-desc');
      desc.textContent = pack.desc;
      section.appendChild(desc);
    }

    (pack.groups || []).forEach(function (group) {
      section.appendChild(buildGroup(group));
    });
  }

  function init() {
    var sections = document.querySelectorAll('[data-datapack-source]');
    for (var i = 0; i < sections.length; i++) {
      var section = sections[i];
      var data = root[section.getAttribute('data-datapack-source')];
      if (data && data.datapack) renderSection(section, data);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
