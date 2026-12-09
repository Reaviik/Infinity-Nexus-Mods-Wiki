(function (root) {
  'use strict';

  if (typeof root.THREE === 'undefined') {
    console.error('[StructViewer] Three.js nao carregado.');
    return;
  }
  var THREE = root.THREE;
  var NBTParser = root.NBTParser;

  var viewerScript = document.currentScript;
  var viewerBase = viewerScript && viewerScript.src
    ? new URL('.', viewerScript.src)
    : new URL('.', root.location.href);
  var DEFAULT_TEXTURE_DIR = new URL('../assets/miner/blocks/', viewerBase).href;

  var AIR_BLOCKS = {
    'minecraft:air': 1,
    'minecraft:cave_air': 1,
    'minecraft:void_air': 1,
    'minecraft:structure_void': 1
  };

  // Ordem dos materiais do BoxGeometry: +X, -X, +Y, -Y, +Z, -Z
  var FACE_INDEX = { east: 0, west: 1, top: 2, bottom: 3, south: 4, north: 5 };

  // Ordem padrao dos frames no sprite sheet (esquerda->direita, cima->baixo)
  var DEFAULT_FACE_ORDER = ['top', 'bottom', 'north', 'south', 'east', 'west'];

  var MINECRAFT_COLORS = {
    stone: 0x7f7f7f, cobblestone: 0x7a7a7a, mossy_cobblestone: 0x5f6b4a,
    dirt: 0x8b5a2b, coarse_dirt: 0x7a4f26, grass_block: 0x5b8c3e,
    sand: 0xd9c88f, gravel: 0x8a8a8a, bedrock: 0x555555, clay: 0x9aa4b0,
    oak_planks: 0xb08b5e, spruce_planks: 0x6b4f2e, birch_planks: 0xd7c185,
    oak_log: 0x6b5032, spruce_log: 0x4a3521, birch_log: 0xd8d2c0,
    glass: 0xaad4e0, water: 0x3a6ea5, lava: 0xd45a12, ice: 0x9fc8ea,
    iron_block: 0xd8d8d8, gold_block: 0xf7c948, diamond_block: 0x4dd0e1,
    emerald_block: 0x2ecc71, redstone_block: 0xc62828, lapis_block: 0x1e3a8a,
    coal_ore: 0x4a4a4a, iron_ore: 0x9a8b7a, gold_ore: 0xd4b04a,
    diamond_ore: 0x5fd0d8, redstone_ore: 0x8a2b2b, emerald_ore: 0x2fa35a,
    obsidian: 0x1d1426, netherrack: 0x6b2b2b, quartz_block: 0xede6dc,
    sandstone: 0xd8c896, terracotta: 0xa05a3c
  };

  var textureCache = {};
  var colorTextureCache = {};

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function prettyName(id) {
    var path = id.indexOf(':') >= 0 ? id.split(':')[1] : id;
    return path.replace(/_/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
  }

  function hashColor(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    var hue = (h >>> 0) % 360;
    var c = new THREE.Color();
    c.setHSL(hue / 360, 0.45, 0.55);
    return c.getHex();
  }

  function colorTexture(name, hex) {
    if (colorTextureCache[name]) return colorTextureCache[name];
    var canvas = document.createElement('canvas');
    canvas.width = canvas.height = 16;
    var ctx = canvas.getContext('2d');
    var base = '#' + ('000000' + (hex >>> 0).toString(16)).slice(-6);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = 'rgba(255,255,255,0.10)';
    ctx.fillRect(0, 0, 16, 1);
    ctx.fillRect(0, 0, 1, 16);
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.fillRect(0, 15, 16, 1);
    ctx.fillRect(15, 0, 1, 16);
    var tex = new THREE.CanvasTexture(canvas);
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    tex.generateMipmaps = false;
    if ('encoding' in tex) tex.encoding = THREE.sRGBEncoding;
    colorTextureCache[name] = tex;
    return tex;
  }

  function configureTexture(tex) {
    // Estilo pixelado: sem suavizacao e sem mipmaps.
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.NearestFilter;
    tex.generateMipmaps = false;
    if ('encoding' in tex) tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function loadTexture(url) {
    if (textureCache[url]) return textureCache[url];
    var p = new Promise(function (resolve) {
      new THREE.TextureLoader().load(url, function (tex) {
        resolve(configureTexture(tex));
      }, undefined, function () { resolve(null); });
    });
    textureCache[url] = p;
    return p;
  }

  // Cada textura ja e a face completa do bloco, entao ela e aplicada
  // inteira em todas as faces do cubo (sem recortes).
  function materialFromTexture(tex, name) {
    return new THREE.MeshLambertMaterial({
      map: tex || colorTexture(name, hashColor(name))
    });
  }

  // Monta os 6 materiais de um bloco com modelo custom a partir de um
  // sprite sheet. model = { src, cols, rows, order, region }.
  function spriteMaterials(tex, model) {
    var img = tex.image;
    var imgW = img.width, imgH = img.height;
    var cols = model.cols || 3;
    var rows = model.rows || 2;
    var order = model.order || DEFAULT_FACE_ORDER;
    var region = model.region || [0, 0, imgW, imgH];
    var fw = region[2] / cols;
    var fh = region[3] / rows;
    var mats = [null, null, null, null, null, null];
    var total = Math.min(cols * rows, order.length);
    for (var i = 0; i < total; i++) {
      var face = order[i];
      var index = FACE_INDEX[face];
      if (index === undefined) continue;
      var col = i % cols;
      var row = Math.floor(i / cols);
      var frame = tex.clone();
      frame.needsUpdate = true;
      frame.wrapS = frame.wrapT = THREE.ClampToEdgeWrapping;
      frame.repeat.set(fw / imgW, fh / imgH);
      frame.offset.set(
        (region[0] + col * fw) / imgW,
        1 - (region[1] + (row + 1) * fh) / imgH
      );
      frame.magFilter = THREE.NearestFilter;
      frame.minFilter = THREE.NearestFilter;
      frame.generateMipmaps = false;
      if ('encoding' in frame) frame.encoding = THREE.sRGBEncoding;
      mats[index] = new THREE.MeshLambertMaterial({
        map: frame,
        alphaTest: 0.5,
        side: THREE.DoubleSide
      });
    }
    for (var j = 0; j < 6; j++) {
      if (!mats[j]) mats[j] = new THREE.MeshLambertMaterial({ map: tex });
    }
    return mats;
  }

  function resolveMaterial(name, texDir) {
    var path = name.indexOf(':') >= 0 ? name.split(':')[1] : name;
    var models = root.STRUCT_MODELS || {};
    if (models[name]) {
      var model = typeof models[name] === 'string' ? { src: models[name] } : models[name];
      return loadTexture(model.src).then(function (tex) {
        if (tex) return spriteMaterials(tex, model);
        return loadTexture(texDir + path + '.png').then(function (t) {
          return materialFromTexture(t, name);
        });
      });
    }

    var overrides = root.STRUCT_TEXTURES || {};
    if (overrides[name]) return loadTexture(overrides[name]).then(function (t) {
      return materialFromTexture(t, name);
    });

    if (name.indexOf('minecraft:') === 0) {
      var hex = MINECRAFT_COLORS[path] !== undefined ? MINECRAFT_COLORS[path] : hashColor(name);
      return Promise.resolve(new THREE.MeshLambertMaterial({ map: colorTexture(name, hex) }));
    }
    return loadTexture(texDir + path + '.png').then(function (tex) {
      return materialFromTexture(tex, name);
    });
  }

  function StructViewer(el) {
    this.el = el;
    this.urls = (el.getAttribute('data-structures') || '').split(',')
      .map(function (s) { return s.trim(); })
      .filter(Boolean);
    this.page = 0;
    this.texDir = el.getAttribute('data-texture-dir') || DEFAULT_TEXTURE_DIR;
    this.height = parseInt(el.getAttribute('data-height') || '420', 10);
    this.instanced = [];
    this._dragging = false;
    this._hoverInfo = null;
    this._buildDOM();
    this._initThree();
    this._bindPagination();
    if (this.urls.length) this.goTo(0);
    else this.showHint('Arraste um arquivo .nbt para visualizar');
  }

  StructViewer.prototype._buildDOM = function () {
    this.el.classList.add('struct-viewer');
    this.el.style.height = this.height + 'px';
    this.stage = document.createElement('div');
    this.stage.className = 'struct-stage';
    this.el.appendChild(this.stage);
    this.tooltip = document.createElement('div');
    this.tooltip.className = 'struct-tooltip';
    this.el.appendChild(this.tooltip);
    this.hint = document.createElement('div');
    this.hint.className = 'struct-hint';
    this.el.appendChild(this.hint);
  };

  StructViewer.prototype._initThree = function () {
    var w = this.el.clientWidth || 600;
    var h = this.height;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(root.devicePixelRatio || 1, 2));
    this.renderer.setSize(w, h);
    if ('outputEncoding' in this.renderer) this.renderer.outputEncoding = THREE.sRGBEncoding;
    this.stage.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 8000);
    this.camera.position.set(14, 12, 14);

    this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.autoRotate = true;
    this.controls.autoRotateSpeed = 0.7;
    this.controls.minDistance = 2;
    this.controls.maxDistance = 400;
    this.controls.target.set(0, 0, 0);

    var self = this;
    this.controls.addEventListener('start', function () {
      self.controls.autoRotate = false;
      clearTimeout(self._resume);
    });
    this.controls.addEventListener('end', function () {
      clearTimeout(self._resume);
      self._resume = setTimeout(function () { self.controls.autoRotate = true; }, 3000);
    });

    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x2a2a2a, 1.0));
    var d1 = new THREE.DirectionalLight(0xffffff, 0.85); d1.position.set(1, 2, 1.2); this.scene.add(d1);
    var d2 = new THREE.DirectionalLight(0xffffff, 0.35); d2.position.set(-1.2, 0.8, -1); this.scene.add(d2);

    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.highlight = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.02, 1.02, 1.02)),
      new THREE.LineBasicMaterial({ color: 0xf7c948 })
    );
    this.highlight.visible = false;
    this.scene.add(this.highlight);

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();

    var canvas = this.renderer.domElement;
    canvas.addEventListener('pointermove', function (e) { self._onMove(e); });
    canvas.addEventListener('pointerleave', function () { self._clearHover(); });
    canvas.addEventListener('pointerdown', function () { self._dragging = true; });
    root.addEventListener('pointerup', function () { self._dragging = false; });

    if (root.ResizeObserver) {
      this._ro = new ResizeObserver(function () { self._resize(); });
      this._ro.observe(this.el);
    } else {
      root.addEventListener('resize', function () { self._resize(); });
    }

    this._animate = this._animate.bind(this);
    this._raf = requestAnimationFrame(this._animate);
  };

  StructViewer.prototype._animate = function () {
    this._raf = requestAnimationFrame(this._animate);
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  };

  StructViewer.prototype._resize = function () {
    var w = this.el.clientWidth;
    var h = this.el.clientHeight || this.height;
    if (!w || !h) return;
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  };

  StructViewer.prototype._bindPagination = function () {
    if (this.urls.length <= 1) return;
    var self = this;
    var prev = document.createElement('button');
    prev.type = 'button';
    prev.className = 'carousel-btn carousel-prev';
    prev.innerHTML = '<i class="fas fa-chevron-left"></i>';
    prev.setAttribute('aria-label', 'Estrutura anterior');
    prev.addEventListener('click', function () { self.goTo(self.page - 1); });

    var next = document.createElement('button');
    next.type = 'button';
    next.className = 'carousel-btn carousel-next';
    next.innerHTML = '<i class="fas fa-chevron-right"></i>';
    next.setAttribute('aria-label', 'Próxima estrutura');
    next.addEventListener('click', function () { self.goTo(self.page + 1); });

    this.dots = document.createElement('div');
    this.dots.className = 'carousel-dots';
    this.urls.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Ir para a estrutura ' + (i + 1));
      dot.addEventListener('click', function () { self.goTo(i); });
      self.dots.appendChild(dot);
    });

    this.el.appendChild(prev);
    this.el.appendChild(next);
    this.el.appendChild(this.dots);
  };

  StructViewer.prototype.goTo = function (i) {
    var n = this.urls.length;
    if (!n) return;
    this.page = ((i % n) + n) % n;
    if (this.dots) {
      var dots = this.dots.querySelectorAll('.carousel-dot');
      for (var d = 0; d < dots.length; d++) dots[d].classList.toggle('active', d === this.page);
    }
    this.loadUrl(this.urls[this.page]);
  };

  StructViewer.prototype.showHint = function (msg) {
    this.hint.innerHTML = '';
    var text = document.createElement('div');
    text.textContent = msg;
    this.hint.appendChild(text);

    var self = this;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'struct-load-btn';
    btn.textContent = 'Carregar .nbt';
    var input = document.createElement('input');
    input.type = 'file';
    input.accept = '.nbt,.nbt.gz';
    input.style.display = 'none';
    btn.addEventListener('click', function () { input.click(); });
    input.addEventListener('change', function () {
      if (input.files && input.files[0]) self.loadFile(input.files[0]);
    });
    this.hint.appendChild(btn);
    this.hint.appendChild(input);
    this.hint.style.display = 'flex';

    if (!this._dropBound) {
      this._dropBound = true;
      this.el.addEventListener('dragover', function (e) { e.preventDefault(); self.el.classList.add('is-drag'); });
      this.el.addEventListener('dragleave', function () { self.el.classList.remove('is-drag'); });
      this.el.addEventListener('drop', function (e) {
        e.preventDefault();
        self.el.classList.remove('is-drag');
        if (e.dataTransfer && e.dataTransfer.files[0]) self.loadFile(e.dataTransfer.files[0]);
      });
    }
  };

  StructViewer.prototype.hideHint = function () {
    this.hint.style.display = 'none';
    this.hint.innerHTML = '';
  };

  StructViewer.prototype.loadUrl = function (url) {
    var self = this;
    this.showHint('Carregando estrutura…');
    fetch(url).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.arrayBuffer();
    }).then(function (buf) {
      return NBTParser.gunzip(buf);
    }).then(function (raw) {
      var nbt = NBTParser.parseNBT(raw);
      self.build(nbt);
      self.hideHint();
    }).catch(function (err) {
      console.error('[StructViewer]', err);
      self.showHint('Não foi possível carregar o .nbt. Use um servidor local ou arraste o arquivo aqui.');
    });
  };

  StructViewer.prototype.loadFile = function (file) {
    var self = this;
    this.showHint('Lendo ' + file.name + '…');
    file.arrayBuffer().then(function (buf) {
      return NBTParser.gunzip(buf);
    }).then(function (raw) {
      var nbt = NBTParser.parseNBT(raw);
      self.build(nbt);
      self.hideHint();
    }).catch(function (err) {
      console.error('[StructViewer]', err);
      self.showHint('Arquivo inválido: ' + err.message);
    });
  };

  StructViewer.prototype._clearGroup = function () {
    for (var i = 0; i < this.instanced.length; i++) {
      var mesh = this.instanced[i];
      this.group.remove(mesh);
      mesh.geometry.dispose();
      if (Array.isArray(mesh.material)) {
        for (var j = 0; j < mesh.material.length; j++) mesh.material[j].dispose();
      } else {
        mesh.material.dispose();
      }
    }
    this.instanced = [];
    this._clearHover();
  };

  StructViewer.prototype.build = function (nbt) {
    var v = nbt.value || nbt;
    if (!v.palette || !v.blocks) throw new Error('NBT não parece ser uma estrutura (palette/blocks ausentes).');

    var size = v.size || [1, 1, 1];
    var palette = v.palette;
    var blocks = v.blocks.filter(function (b) {
      var p = palette[b.state] || {};
      return !AIR_BLOCKS[p.Name];
    });
    if (!blocks.length) throw new Error('Estrutura sem blocos visíveis.');
    var self = this;

    this._clearGroup();

    var ox = size[0] / 2;
    var oy = size[1] / 2;
    var oz = size[2] / 2;

    var groups = {};
    blocks.forEach(function (b) {
      var state = b.state || 0;
      if (!groups[state]) groups[state] = { palette: palette[state] || { Name: 'unknown' }, blocks: [] };
      groups[state].blocks.push(b);
    });

    var keys = Object.keys(groups);
    var texPromises = keys.map(function (k) {
      return resolveMaterial(groups[k].palette.Name || 'unknown', self.texDir).then(function (mat) {
        groups[k].material = mat;
      });
    });

    Promise.all(texPromises).then(function () {
      keys.forEach(function (k) {
        var g = groups[k];
        var geo = new THREE.BoxGeometry(1, 1, 1);
        var mesh = new THREE.InstancedMesh(geo, g.material, g.blocks.length);
        var m = new THREE.Matrix4();
        var info = [];
        g.blocks.forEach(function (b, i) {
          var cx = b.pos[0] + 0.5 - ox;
          var cy = b.pos[1] + 0.5 - oy;
          var cz = b.pos[2] + 0.5 - oz;
          m.makeTranslation(cx, cy, cz);
          mesh.setMatrixAt(i, m);
          info.push({ name: g.palette.Name || 'unknown', props: g.palette.Properties, center: [cx, cy, cz] });
        });
        mesh.instanceMatrix.needsUpdate = true;
        mesh.userData.blocks = info;
        self.group.add(mesh);
        self.instanced.push(mesh);
      });

      self._frameCamera(size);
    });
  };

  StructViewer.prototype._frameCamera = function (size) {
    var maxDim = Math.max(size[0], size[1], size[2], 1);
    this.camera.position.set(maxDim * 1.5, maxDim * 1.15, maxDim * 1.5);
    this.camera.near = 0.1;
    this.camera.far = maxDim * 40;
    this.camera.updateProjectionMatrix();
    this.controls.target.set(0, 0, 0);
    this.controls.minDistance = Math.max(1.5, maxDim * 0.35);
    this.controls.maxDistance = maxDim * 8;
    this.controls.update();
  };

  StructViewer.prototype._onMove = function (e) {
    if (this._dragging) return;
    var rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this._mx = e.clientX;
    this._my = e.clientY;

    this.raycaster.setFromCamera(this.pointer, this.camera);
    var hits = this.raycaster.intersectObjects(this.instanced, false);
    if (hits.length) {
      var hit = hits[0];
      var info = hit.object.userData.blocks[hit.instanceId];
      if (info) {
        this._hoverInfo = info;
        this.highlight.position.set(info.center[0], info.center[1], info.center[2]);
        this.highlight.visible = true;
        this._showTooltip(info, e.clientX, e.clientY);
        return;
      }
    }
    this._clearHover();
  };

  StructViewer.prototype._showTooltip = function (info, mx, my) {
    var name = prettyName(info.name);
    this.tooltip.innerHTML = '<span class="tt-name">' + escapeHtml(name) + '</span>' +
      '<span class="tt-id">' + escapeHtml(info.name) + '</span>';
    this.tooltip.style.display = 'block';

    var r = this.el.getBoundingClientRect();
    var tw = this.tooltip.offsetWidth;
    var th = this.tooltip.offsetHeight;
    var x = mx - r.left + 16;
    var y = my - r.top + 16;
    if (x + tw > r.width - 6) x = mx - r.left - tw - 16;
    if (y + th > r.height - 6) y = my - r.top - th - 16;
    if (x < 6) x = 6;
    if (y < 6) y = 6;
    this.tooltip.style.left = x + 'px';
    this.tooltip.style.top = y + 'px';
  };

  StructViewer.prototype._clearHover = function () {
    this._hoverInfo = null;
    if (this.highlight) this.highlight.visible = false;
    if (this.tooltip) this.tooltip.style.display = 'none';
  };

  function init() {
    var els = document.querySelectorAll('.struct-viewer');
    for (var i = 0; i < els.length; i++) {
      if (!els[i]._structViewer) els[i]._structViewer = new StructViewer(els[i]);
    }
  }

  root.StructViewer = StructViewer;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : this);
