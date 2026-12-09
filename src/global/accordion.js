// Generaliza o acordeao de categorias para todos os mods.
// Converte cada <section> do conteudo em um <details>, exceto as secoes de SKIP.
(function () {
  'use strict';

  var SKIP = ['sobre', 'estrutura', 'estrutura-3d'];

  function wrapSection(section) {
    if (section.querySelector(':scope > .category-accordion')) return;

    var title = section.querySelector(':scope > .section-title');
    if (!title) return;

    var details = document.createElement('details');
    details.className = 'category-accordion';
    details.open = true;

    var summary = document.createElement('summary');
    summary.className = 'section-title';
    while (title.firstChild) {
      summary.appendChild(title.firstChild);
    }
    details.appendChild(summary);

    var node = title.nextSibling;
    while (node) {
      var next = node.nextSibling;
      details.appendChild(node);
      node = next;
    }
    title.remove();
    section.appendChild(details);
  }

  function init() {
    var sections = document.querySelectorAll('.content-area > section');
    for (var i = 0; i < sections.length; i++) {
      var section = sections[i];
      if (!section.id || SKIP.indexOf(section.id) >= 0) continue;
      wrapSection(section);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
