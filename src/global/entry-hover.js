// Painel expansivel de detalhes (.entry) compartilhado entre todas as wikis.
// Inicializa qualquer <section> do conteudo que tenha cards .entry com data-more.
(function (root) {
  'use strict';

  var DIRECTIONS = ['expand-right', 'expand-left', 'expand-down'];

  function sectionInfo(entry, fallback) {
    if (entry.dataset.more) return entry.dataset.more.trim();
    return fallback;
  }

  function ensurePanel(entry, info, titleText) {
    var panel = entry.querySelector('.entry-more');
    if (!panel) {
      panel = document.createElement('div');
      panel.className = 'entry-more';

      var title = document.createElement('span');
      title.className = 'entry-more-title';

      var text = document.createElement('p');
      text.className = 'entry-more-text';

      panel.appendChild(title);
      panel.appendChild(text);
      entry.appendChild(panel);
    }
    var titleEl = panel.querySelector('.entry-more-title');
    var textEl = panel.querySelector('.entry-more-text');
    if (titleEl) titleEl.textContent = titleText;
    if (textEl) textEl.textContent = info;
    return panel;
  }

  function clearDirection(entry) {
    for (var i = 0; i < DIRECTIONS.length; i++) {
      entry.classList.remove(DIRECTIONS[i]);
    }
  }

  function layout(entry) {
    var grid = entry.closest('.entry-grid');
    if (!grid) return;

    var rect = entry.getBoundingClientRect();
    var gridRect = grid.getBoundingClientRect();
    var styles = window.getComputedStyle(grid);
    var entryStyles = window.getComputedStyle(entry);
    var gap = parseFloat(styles.columnGap || styles.gap) || 0;
    var border = parseFloat(entryStyles.borderRightWidth) || 0;
    var cardW = rect.width;
    var needed = 2 * cardW + 2 * gap;
    var spaceRight = gridRect.right - rect.right;
    var spaceLeft = rect.left - gridRect.left;
    var direction;
    var width;

    if (spaceRight >= needed) {
      direction = 'right';
      width = needed + border;
    } else if (spaceLeft >= needed) {
      direction = 'left';
      width = needed + border;
    } else if (Math.max(spaceRight, spaceLeft) >= cardW) {
      direction = spaceRight >= spaceLeft ? 'right' : 'left';
      width = Math.max(spaceRight, spaceLeft) + border;
    } else {
      direction = 'down';
      width = 0;
    }

    clearDirection(entry);
    if (direction === 'down') {
      entry.classList.add('expand-down');
      entry.style.removeProperty('--more-w');
    } else {
      entry.classList.add('expand-' + direction);
      entry.style.setProperty('--more-w', width + 'px');
    }
  }

  function onEnter(event) {
    layout(event.currentTarget);
  }

  function onLeave(event) {
    clearDirection(event.currentTarget);
  }

  function initSection(section) {
    var fallback = section.getAttribute('data-hover-fallback') || '';
    var entries = section.querySelectorAll('.entry');
    for (var i = 0; i < entries.length; i++) {
      var entry = entries[i];
      if (entry.classList.contains('has-more')) continue;
      var info = sectionInfo(entry, fallback);
      if (!entry.querySelector('.entry-more') && !info) continue;
      var titleText = entry.dataset.moreTitle || 'Detalhes';
      ensurePanel(entry, info, titleText);
      entry.classList.add('has-more');
      entry.addEventListener('mouseenter', onEnter);
      entry.addEventListener('mouseleave', onLeave);
      entry.addEventListener('focusin', onEnter);
      entry.addEventListener('focusout', onLeave);
    }
  }

  function init() {
    var sections = document.querySelectorAll('.content-area > section');
    for (var i = 0; i < sections.length; i++) {
      initSection(sections[i]);
    }

    window.addEventListener('resize', function () {
      var hovered = document.querySelector('.entry.has-more:hover');
      if (hovered) layout(hovered);
    });
  }

  root.NexusHover = { init: init };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
