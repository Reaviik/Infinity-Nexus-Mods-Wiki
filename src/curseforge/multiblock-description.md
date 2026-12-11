<h1 style="font-family:monospace;font-size:22px;color:#f7c948;background-color:#2d3d22;border:4px solid #6b8c4a;text-align:center;line-height:1.5;padding-left:12px;">INFINITY NEXUS MULTIBLOCK</h1>

<p style="text-align:center;margin:12px 0 0;"><a href="https://infinitywiki.netlify.app/" target="_blank" style="display:block;font-family:monospace;font-size:14px;font-weight:700;color:#f7c948;background-color:#2d3d22;border:4px solid #6b8c4a;border-radius:4px;text-decoration:none;padding:12px 16px;line-height:1.6;">&#128214; INFINITY NEXUS MULTIBLOCK WIKI<br><span style="color:#d9cba8;font-size:11px;font-weight:400;">Builder, patterns, slots, GUI, recipes and addons</span></a></p>

<p style="text-align:center;color:#d9cba8;font-size:14px;">Data-driven multi-block machines &mdash; patterns, slots, GUI and recipes defined entirely in JSON.</p>

<div style="border:3px solid #8b6b4b;background-color:#111;">
<img src="https://media.forgecdn.net/attachments/2156/183/fabrica-de-voxel-cube-png.png" alt="Infinity Nexus Multiblock" style="display:block;width:100%;max-width:256px;margin:0 auto;">
<div style="background-color:#1a1108;color:#f5f0e1;font-size:13px;line-height:2;padding-left:12px;">Infinity Nexus Multiblock &mdash; build the structure, define the machine, and let JSON do the rest.</div>
</div>

<div style="display:flex;flex-wrap:wrap;gap:8px;">
  <div style="flex:1;min-width:120px;background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;text-align:center;line-height:1.8;color:#2c1e0f;">
    <span style="font-family:monospace;font-size:10px;color:#3a2e1e;font-weight:700;">AUTHOR</span><br><strong style="color:#2c1e0f;">Reavik</strong>
  </div>
  <div style="flex:1;min-width:120px;background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;text-align:center;line-height:1.8;color:#2c1e0f;">
    <span style="font-family:monospace;font-size:10px;color:#3a2e1e;font-weight:700;">CATEGORY</span><br><strong style="color:#2c1e0f;">Technology</strong>
  </div>
  <div style="flex:1;min-width:120px;background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;text-align:center;line-height:1.8;color:#2c1e0f;">
    <span style="font-family:monospace;font-size:10px;color:#3a2e1e;font-weight:700;">ID</span><br><strong style="font-family:monospace;font-size:10px;color:#2c1e0f;">infinity_nexus_multiblock</strong>
  </div>
  <div style="flex:1;min-width:120px;background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;text-align:center;line-height:1.8;color:#2c1e0f;">
    <span style="font-family:monospace;font-size:10px;color:#3a2e1e;font-weight:700;">DEPENDENCY</span><br><strong style="color:#7a1f1f;">Infinity Nexus Core</strong>
  </div>
</div>

<p style="text-align:center;font-size:14px;"><strong><a href="https://incmm.netlify.app/" target="_blank" style="color:#e03e2d;text-decoration:none;">Multiblock Maker</a></strong> &middot; <strong><a href="https://incmm.netlify.app/wiki/addons" target="_blank" style="color:#e03e2d;text-decoration:none;">Addon Guide</a></strong> &middot; <strong><a href="https://github.com/Reaviik/Infinity-Nexus-Multiblock-26.1.2" target="_blank" style="color:#e03e2d;text-decoration:none;">Source</a></strong></p>

<div style="font-size:12px;line-height:2;">&nbsp;</div>
<h2 style="font-family:monospace;font-size:16px;color:#f7c948;background-color:#2a1f14;border:3px solid #8b6b4b;padding-left:12px;line-height:2;">&#9636; ABOUT</h2>

<div style="background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;padding-left:14px;color:#2c1e0f;font-size:15px;line-height:1.7;">
<p style="color:#2c1e0f;"><strong>Infinity Nexus Multiblock</strong><br>Build complex structures and turn patterns into functional machines with inventory, energy, fluids, GUI, and recipes &mdash; all defined in JSON. It is made for modpack and datapack creators who want to prototype and publish multiblocks without writing a Java class for every machine.</p>
<p style="color:#2c1e0f;">From a single definition file, the mod generates the controller block, items, block entity, slots, capabilities, GUI, and machine behavior. Recipes, inheritance, and templates are data-driven too, so a new multiblock can be added by a datapack.</p>
</div>

<div style="background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;padding-left:14px;color:#2c1e0f;font-size:15px;line-height:1.7;">
<p style="color:#7a1f1f;"><strong>Under development</strong> &mdash; this project is incomplete and in a constant state of change. It provides the multiblock system and working examples, not a complete machine progression. Suggestions and critiques are always welcome; leave a comment to help improve the mod and fix possible issues.</p>
</div>

<div style="font-size:12px;line-height:2;">&nbsp;</div>
<h2 style="font-family:monospace;font-size:16px;color:#f7c948;background-color:#2a1f14;border:3px solid #8b6b4b;padding-left:12px;line-height:2;">&#9881; HIGHLIGHTS</h2>

<div style="background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;padding-left:14px;color:#2c1e0f;font-size:15px;line-height:1.7;">
<ul style="color:#2c1e0f;line-height:1.8;">
<li><strong>Data-driven patterns:</strong> define layers, anchor, rotation, and matchers by block, tag, or blockstate.</li>
<li><strong>Dynamic controllers:</strong> blocks, items, and block entities are generated automatically from JSONs bundled with the mod.</li>
<li><strong>Configurable slots:</strong> input, output, fuel, and upgrade roles with filters, limits, and automation faces.</li>
<li><strong>Slot locking:</strong> lock an input to a specific item or to an empty slot, ideal for automation and exact recipes.</li>
<li><strong>Energy and fluids:</strong> configurable capabilities with per-face automation ports.</li>
<li><strong>Data-driven GUI:</strong> placeable slots, energy and fluid bars, progress, text, and player inventory.</li>
<li><strong>Custom recipes:</strong> duration, energy consumption, progress, and persistence.</li>
<li><strong>JEI integration:</strong> per-controller category, structure preview, and ingredient transfer to the correct slots.</li>
<li><strong>In-game tools:</strong> structure preview, automatic assembly from inventory, and structure export to JSON.</li>
</ul>
</div>

<div style="font-size:12px;line-height:2;">&nbsp;</div>
<h2 style="font-family:monospace;font-size:16px;color:#f7c948;background-color:#2a1f14;border:3px solid #8b6b4b;padding-left:12px;line-height:2;">&#9881; DATAPACK &amp; JSON</h2>

<div style="background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;padding-left:14px;color:#2c1e0f;font-size:15px;line-height:1.7;">
<p style="color:#2c1e0f;"><strong>Where the files live</strong><br>Definitions go in <span style="background-color:#e6dcc3;color:#5a3a12;font-family:monospace;padding:1px 4px;border-radius:3px;">data/&lt;namespace&gt;/multiblock/&lt;name&gt;.json</span> and recipes in <span style="background-color:#e6dcc3;color:#5a3a12;font-family:monospace;padding:1px 4px;border-radius:3px;">data/&lt;namespace&gt;/recipe/&lt;name&gt;.json</span>. A definition controls the pattern, slots, capabilities, ports, textures, and GUI; a recipe connects a definition to inputs, outputs, time, and optional energy.</p>
<p style="color:#2c1e0f;"><strong>Reloading</strong><br>Definitions and recipes are loaded from JSON and can be updated with <span style="background-color:#e6dcc3;color:#5a3a12;font-family:monospace;padding:1px 4px;border-radius:3px;">/reload</span>. Dynamic controller blocks bundled with the mod are registered at startup; to add a new controller block, the JSON must be in the mod namespace and the game must be restarted.</p>
<p style="color:#2c1e0f;"><strong>Visual builder</strong><br>Build the pattern, slots, capabilities, GUI, and recipes in the <a href="https://incmm.netlify.app/" target="_blank" style="color:#7a1f1f;">Multiblock Maker</a> and export datapack-ready JSON.</p>
</div>

<div style="background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;padding-left:14px;color:#2c1e0f;font-size:15px;line-height:1.7;">
<p style="color:#2c1e0f;"><strong>Definition example</strong> &mdash; a 3&times;3&times;3 iron-block machine with one input, one output, energy, and a progress bar.</p>
<pre style="background-color:#e6dcc3;color:#5a3a12;font-family:monospace;font-size:12px;line-height:1.6;border:1px solid #c0a882;padding:10px;border-radius:3px;white-space:pre-wrap;">{
  "schema_version": 2,
  "id": "mymod:crusher",
  "item_slots": [
    { "id": "slot_0", "role": "input", "x": 26, "y": 34 },
    { "id": "slot_1", "role": "output", "x": 98, "y": 34 }
  ],
  "capabilities": {
    "energy": { "id": "energy", "capacity": 100000, "max_receive": 2000 }
  },
  "gui": {
    "elements": [
      { "type": "progress_bar", "x": 80, "y": 30, "width": 8, "height": 20, "color": "0xFF00AA00" }
    ]
  },
  "pattern": {
    "anchor": "C",
    "layers": [
      ["EEE", "EEE", "EEE"],
      ["ECE", "EEE", "EEE"],
      ["EEE", "EEE", "EEE"]
    ],
    "matchers": { "E": "minecraft:iron_block" }
  }
}</pre>
</div>

<div style="background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;padding-left:14px;color:#2c1e0f;font-size:15px;line-height:1.7;">
<p style="color:#2c1e0f;"><strong>Recipe example</strong> &mdash; one input, one output, and 50 ticks.</p>
<pre style="background-color:#e6dcc3;color:#5a3a12;font-family:monospace;font-size:12px;line-height:1.6;border:1px solid #c0a882;padding:10px;border-radius:3px;white-space:pre-wrap;">{
  "type": "infinity_nexus_multiblock:multiblock",
  "definition": "mymod:crusher",
  "inputs": [
    { "type": "item", "ingredient": "minecraft:raw_iron" }
  ],
  "outputs": [
    { "type": "item", "id": "minecraft:iron_ingot", "count": 1 }
  ],
  "time": 50
}</pre>
</div>

<div style="font-size:12px;line-height:2;">&nbsp;</div>
<h2 style="font-family:monospace;font-size:16px;color:#f7c948;background-color:#2a1f14;border:3px solid #8b6b4b;padding-left:12px;line-height:2;">&#9881; ADDONS</h2>

<div style="background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;padding-left:14px;color:#2c1e0f;font-size:15px;line-height:1.7;">
<p style="color:#2c1e0f;">Optional addons extend the multiblock system with support for other mods. All three are currently in <strong>beta</strong>.</p>
</div>

<div style="font-size:12px;line-height:2;">&nbsp;</div>
<div style="text-align:center;"><div style="display:inline-block;width:170px;max-width:100%;margin:0 6px 12px;background-color:#e8dfc8;border:3px solid #8b6b4b;border-radius:4px;text-align:center;color:#2c1e0f;line-height:1.5;vertical-align:top;padding:10px 8px;"><img src="https://media.forgecdn.net/avatars/thumbnails/2219/305/64/64/639306152968847998.png" alt="Mekanism" width="64" height="64" style="display:block;margin:0 auto 6px;width:64px;height:64px;object-fit:contain;"><strong style="color:#2c1e0f;">Mekanism</strong><br><span style="font-size:11px;color:#3a2e1e;">Chemical support</span><br><span style="display:inline-block;border:1px solid #d65a4e;border-radius:3px;color:#7a1f1f;font-size:10px;font-weight:700;padding:0 4px;margin:4px 0;">BETA</span><br><img src="https://cf.way2muchnoise.eu/versions/1814873.svg" alt="Mekanism versions" style="display:block;margin:0 auto;max-width:100%;"><img src="https://cf.way2muchnoise.eu/full_1814873_Downloads.svg" alt="Mekanism downloads" style="display:block;margin:2px auto 0;max-width:100%;"></div><div style="display:inline-block;width:170px;max-width:100%;margin:0 6px 12px;background-color:#e8dfc8;border:3px solid #8b6b4b;border-radius:4px;text-align:center;color:#2c1e0f;line-height:1.5;vertical-align:top;padding:10px 8px;"><img src="https://media.forgecdn.net/avatars/thumbnails/2220/409/64/64/639306428518775282.png" alt="Botania" width="64" height="64" style="display:block;margin:0 auto 6px;width:64px;height:64px;object-fit:contain;"><strong style="color:#2c1e0f;">Botania</strong><br><span style="font-size:11px;color:#3a2e1e;">Mana support</span><br><span style="display:inline-block;border:1px solid #d65a4e;border-radius:3px;color:#7a1f1f;font-size:10px;font-weight:700;padding:0 4px;margin:4px 0;">BETA</span><br><img src="https://cf.way2muchnoise.eu/versions/1815687.svg" alt="Botania versions" style="display:block;margin:0 auto;max-width:100%;"><img src="https://cf.way2muchnoise.eu/full_1815687_Downloads.svg" alt="Botania downloads" style="display:block;margin:2px auto 0;max-width:100%;"></div><div style="display:inline-block;width:170px;max-width:100%;margin:0 6px 12px;background-color:#e8dfc8;border:3px solid #8b6b4b;border-radius:4px;text-align:center;color:#2c1e0f;line-height:1.5;vertical-align:top;padding:10px 8px;"><img src="https://media.forgecdn.net/avatars/thumbnails/2222/279/64/64/639307037529588977.png" alt="Thaumaturge" width="64" height="64" style="display:block;margin:0 auto 6px;width:64px;height:64px;object-fit:contain;"><strong style="color:#2c1e0f;">Thaumaturge</strong><br><span style="font-size:11px;color:#3a2e1e;">Essence support</span><br><span style="display:inline-block;border:1px solid #d65a4e;border-radius:3px;color:#7a1f1f;font-size:10px;font-weight:700;padding:0 4px;margin:4px 0;">BETA</span><br><img src="https://cf.way2muchnoise.eu/versions/1817018.svg" alt="Thaumaturge versions" style="display:block;margin:0 auto;max-width:100%;"><img src="https://cf.way2muchnoise.eu/full_1817018_Downloads.svg" alt="Thaumaturge downloads" style="display:block;margin:2px auto 0;max-width:100%;"></div></div>

<div style="font-size:12px;line-height:2;">&nbsp;</div>
<h2 style="font-family:monospace;font-size:16px;color:#f7c948;background-color:#2a1f14;border:3px solid #8b6b4b;padding-left:12px;line-height:2;">&#9432; REQUIREMENTS</h2>

<div style="background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;padding-left:14px;color:#2c1e0f;font-size:15px;line-height:1.7;">
<p style="color:#2c1e0f;"><strong>Minecraft:</strong> 26.1.2+<br><strong>NeoForge:</strong> 26.1.2.121 or newer<br><strong>Java:</strong> 25<br><strong>Requires:</strong> Infinity Nexus Core 8.0.4+<br><strong>Optional:</strong> JEI for recipe categories and transfer; Jade for block information</p>
<p style="color:#7a1f1f;"><strong>Framework mod:</strong> it provides the multiblock system and working examples, not a complete machine progression.</p>
</div>

<div style="font-size:12px;line-height:2;">&nbsp;</div>
<h2 style="font-family:monospace;font-size:16px;color:#f7c948;background-color:#2a1f14;border:3px solid #8b6b4b;padding-left:12px;line-height:2;">&#9432; COMPATIBILITY</h2>

<div style="display:flex;flex-wrap:wrap;gap:10px;">
  <div style="flex:1;min-width:120px;background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;text-align:center;color:#2c1e0f;line-height:2;"><strong>Client</strong><br><span style="color:#2e7d32;">&#10004;</span></div>
  <div style="flex:1;min-width:120px;background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;text-align:center;color:#2c1e0f;line-height:2;"><strong>Server</strong><br><span style="color:#2e7d32;">&#10004;</span></div>
  <div style="flex:1;min-width:120px;background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;text-align:center;color:#2c1e0f;line-height:2;"><strong>JEI</strong><br><span style="color:#2e7d32;">&#10004;</span></div>
  <div style="flex:1;min-width:120px;background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;text-align:center;color:#2c1e0f;line-height:2;"><strong>Jade</strong><br><span style="color:#2e7d32;">&#10004;</span></div>
</div>

<div style="font-size:12px;line-height:2;">&nbsp;</div>
<p style="text-align:center;color:#8a7a62;font-size:12px;">Infinity Nexus Multiblock &middot; Made with &#10084; for modpack and datapack creators</p>
