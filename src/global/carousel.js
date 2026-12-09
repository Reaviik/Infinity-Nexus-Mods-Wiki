// Carrossel de imagens compartilhado entre todas as wikis.
// Uso: <div class="carousel" data-carousel-source="MINER_DATA"></div>
// O objeto apontado deve ter o campo opcional "prints": [{ src, alt, caption }].
(function (root) {
  'use strict';

  function make(tag, className) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    return el;
  }

  function buildSlide(print) {
    var figure = make('figure', 'carousel-slide');
    var img = make('img');
    img.src = print.src;
    img.alt = print.alt || '';
    figure.appendChild(img);
    if (print.caption) {
      var caption = make('figcaption');
      caption.textContent = print.caption;
      figure.appendChild(caption);
    }
    return figure;
  }

  function buildButton(className, label, iconClass) {
    var button = make('button', 'carousel-btn ' + className);
    button.type = 'button';
    button.setAttribute('aria-label', label);
    button.appendChild(make('i', iconClass));
    return button;
  }

  function initMount(mount) {
    var source = mount.getAttribute('data-carousel-source');
    var data = source ? root[source] : null;
    var prints = (data && data.prints) || [];

    if (!prints.length) {
      mount.remove();
      return;
    }

    var track = make('div', 'carousel-track');
    prints.forEach(function (print) {
      track.appendChild(buildSlide(print));
    });

    var prev = buildButton('carousel-prev', 'Imagem anterior', 'fas fa-chevron-left');
    var next = buildButton('carousel-next', 'Próxima imagem', 'fas fa-chevron-right');
    var dotsWrap = make('div', 'carousel-dots');

    mount.setAttribute('aria-label', mount.getAttribute('data-carousel-label') || 'Galeria de imagens do mod');
    mount.appendChild(track);
    mount.appendChild(prev);
    mount.appendChild(next);
    mount.appendChild(dotsWrap);

    var slides = track.querySelectorAll('.carousel-slide');
    var index = 0;
    var timer = null;
    var dots;

    dotsWrap.innerHTML = '';
    for (var i = 0; i < slides.length; i++) {
      (function (position) {
        var dot = make('button', 'carousel-dot' + (position === 0 ? ' active' : ''));
        dot.type = 'button';
        dot.setAttribute('aria-label', 'Ir para a imagem ' + (position + 1));
        dot.addEventListener('click', function () {
          goTo(position);
          restart();
        });
        dotsWrap.appendChild(dot);
      })(i);
    }
    dots = dotsWrap.querySelectorAll('.carousel-dot');

    function goTo(position) {
      index = (position + slides.length) % slides.length;
      track.style.transform = 'translateX(-' + index * 100 + '%)';
      for (var d = 0; d < dots.length; d++) {
        dots[d].classList.toggle('active', d === index);
      }
    }

    function start() {
      timer = setInterval(function () {
        goTo(index + 1);
      }, 5000);
    }

    function stop() {
      clearInterval(timer);
    }

    function restart() {
      stop();
      start();
    }

    prev.addEventListener('click', function () {
      goTo(index - 1);
      restart();
    });
    next.addEventListener('click', function () {
      goTo(index + 1);
      restart();
    });

    mount.addEventListener('mouseenter', stop);
    mount.addEventListener('mouseleave', start);
    start();
  }

  function init() {
    var mounts = document.querySelectorAll('[data-carousel-source]');
    for (var i = 0; i < mounts.length; i++) {
      initMount(mounts[i]);
    }
  }

  root.NexusCarousel = { init: init };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
