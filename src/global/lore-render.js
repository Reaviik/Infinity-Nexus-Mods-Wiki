(function (root) {
  'use strict';

  function make(tag, className) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    return el;
  }

  function appendText(parent, text, className) {
    String(text == null ? '' : text).split('\n').forEach(function (line) {
      if (!line.trim()) return;
      var paragraph = make('p', className || '');
      paragraph.textContent = line;
      parent.appendChild(paragraph);
    });
  }

  function loreOf(data) {
    if (!data) return null;
    if (data.lore) return data.lore;
    if (data.loreEntries && data.loreEntries.length) return { entries: data.loreEntries };
    return null;
  }

  function groupsOf(lore) {
    if (lore.groups && lore.groups.length) return lore.groups;
    if (lore.entries && lore.entries.length) return [{ entries: lore.entries }];
    return [];
  }

  function hasEntries(groups) {
    return groups.some(function (group) {
      return group.entries && group.entries.length;
    });
  }

  function renderEntry(entry) {
    var article = make('article', 'lore-entry');

    if (entry.title || entry.meta) {
      var head = make('div', 'lore-entry-head');
      if (entry.title) {
        var heading = make('h4', 'lore-entry-title');
        heading.textContent = entry.title;
        head.appendChild(heading);
      }
      if (entry.meta) {
        var meta = make('span', 'lore-entry-meta');
        meta.textContent = entry.meta;
        head.appendChild(meta);
      }
      article.appendChild(head);
    }

    if (entry.text) appendText(article, entry.text, 'lore-entry-text');
    return article;
  }

  function renderGroup(group) {
    var section = make('section', 'lore-group');

    if (group.title || group.desc) {
      var head = make('div', 'lore-group-head');
      if (group.title) {
        var heading = make('h3', 'lore-group-title');
        if (group.icon) heading.appendChild(make('i', group.icon));
        heading.appendChild(document.createTextNode((group.icon ? ' ' : '') + group.title));
        head.appendChild(heading);
      }
      if (group.desc) appendText(head, group.desc, 'lore-group-desc');
      section.appendChild(head);
    }

    var list = make('div', 'lore-list');
    group.entries.forEach(function (entry) {
      list.appendChild(renderEntry(entry));
    });
    section.appendChild(list);
    return section;
  }

  function mount(section) {
    var source = section.getAttribute('data-lore-source');
    var data = source ? root[source] : null;
    var lore = loreOf(data);
    var groups = lore ? groupsOf(lore) : [];
    if (!lore || !hasEntries(groups)) {
      section.hidden = true;
      return;
    }

    var title = section.getAttribute('data-lore-title') || lore.title || 'Lore';
    var icon = section.getAttribute('data-lore-icon') || lore.icon || 'fas fa-book';
    var open = section.hasAttribute('data-lore-open') || lore.open === true;

    section.innerHTML = '';

    var details = make('details', 'category-accordion lore-accordion');
    details.open = open;

    var summary = make('summary', 'section-title');
    summary.appendChild(make('i', icon));
    summary.appendChild(document.createTextNode(' ' + title.toUpperCase()));
    details.appendChild(summary);

    var card = make('div', 'wiki-card lore-card');
    if (lore.desc) appendText(card, lore.desc, 'lore-intro');

    var groupList = make('div', 'lore-groups');
    groups.forEach(function (group) {
      if (group.entries && group.entries.length) groupList.appendChild(renderGroup(group));
    });
    card.appendChild(groupList);

    if (lore.note) appendText(card, lore.note, 'lore-note');
    details.appendChild(card);
    section.appendChild(details);
  }

  function init() {
    var sections = document.querySelectorAll('[data-lore-source]');
    for (var i = 0; i < sections.length; i++) {
      mount(sections[i]);
    }
  }

  root.NexusLore = {
    render: mount,
    renderAll: init
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
