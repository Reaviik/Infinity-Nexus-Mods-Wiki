<h1 style="font-family:monospace;font-size:22px;color:#f7c948;background-color:#2d3d22;border:4px solid #6b8c4a;text-align:center;line-height:1.5;padding-left:12px;">INFINITY NEXUS MINER</h1>

<p style="text-align:center;margin:12px 0 0;"><a href="https://infinitywiki.netlify.app/" target="_blank" style="display:block;font-family:monospace;font-size:14px;font-weight:700;color:#f7c948;background-color:#2d3d22;border:4px solid #6b8c4a;border-radius:4px;text-decoration:none;padding:12px 16px;line-height:1.6;">&#128214; INFINITY NEXUS WIKI<br><span style="color:#d9cba8;font-size:11px;font-weight:400;">Guides, recipes, commands and config</span></a></p>

<p style="text-align:center;color:#d9cba8;font-size:14px;">Automatic multi-block mining with infinite resource generation through recipes.</p>

<div style="border:3px solid #8b6b4b;background-color:#111;">
<img src="https://imgur.com/HYXLb8m.png" alt="Infinity Nexus Miner" style="display:block;width:100%;">
<div style="background-color:#1a1108;color:#f5f0e1;font-size:13px;line-height:2;padding-left:12px;">Infinity Nexus Miner — multi-block mining with infinite resource generation.</div>
</div>

<div style="display:flex;flex-wrap:wrap;gap:8px;">
  <div style="flex:1;min-width:120px;background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;text-align:center;line-height:1.8;color:#2c1e0f;">
    <span style="font-family:monospace;font-size:10px;color:#3a2e1e;font-weight:700;">AUTHOR</span><br><strong style="color:#2c1e0f;">Reavik</strong>
  </div>
  <div style="flex:1;min-width:120px;background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;text-align:center;line-height:1.8;color:#2c1e0f;">
    <span style="font-family:monospace;font-size:10px;color:#3a2e1e;font-weight:700;">CATEGORY</span><br><strong style="color:#2c1e0f;">Resources</strong>
  </div>
  <div style="flex:1;min-width:120px;background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;text-align:center;line-height:1.8;color:#2c1e0f;">
    <span style="font-family:monospace;font-size:10px;color:#3a2e1e;font-weight:700;">ID</span><br><strong style="font-family:monospace;font-size:12px;color:#2c1e0f;">infinity_nexus_miner</strong>
  </div>
  <div style="flex:1;min-width:120px;background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;text-align:center;line-height:1.8;color:#2c1e0f;">
    <span style="font-family:monospace;font-size:10px;color:#3a2e1e;font-weight:700;">DEPENDENCY</span><br><strong style="color:#7a1f1f;">Infinity Nexus Core</strong>
  </div>
</div>

<p style="text-align:center;font-size:14px;"><strong><a href="https://github.com/Reaviik/Infinity-Nexus-Miner-1.20.1/tree/master/src/main/java/com/Infinity/Nexus/Miner/ftbquest" target="_blank" style="color:#e03e2d;text-decoration:none;">FTBQuests File</a></strong></p>

<div style="font-size:12px;line-height:2;">&nbsp;</div>
<h2 style="font-family:monospace;font-size:16px;color:#f7c948;background-color:#2a1f14;border:3px solid #8b6b4b;padding-left:12px;line-height:2;">&#9636; ABOUT</h2>

<div style="background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;padding-left:14px;color:#2c1e0f;font-size:15px;line-height:1.7;">
<p style="color:#2c1e0f;"><strong>Infinity Nexus Miner</strong><br>This mod adds a multi-block miner capable of mining placed blocks inside the structure, generating infinite resources through recipes.</p>
<p style="color:#2c1e0f;">Contains a single machine (Miner) that can be upgraded from level 1 to 9 through craftable components using the crystals mined in each tier.</p>
</div>

<div style="background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;padding-left:14px;color:#2c1e0f;font-size:15px;line-height:1.7;">
<p style="color:#2c1e0f;"><strong>Overview</strong> — A simple resource generation mod with low complexity.</p>
<p style="color:#2c1e0f;"><strong>Note:</strong> Criticism and suggestions are always welcome. Leave your comment to help me improve and correct possible errors.</p>
</div>

<div style="font-size:12px;line-height:2;">&nbsp;</div>
<h2 style="font-family:monospace;font-size:16px;color:#f7c948;background-color:#2a1f14;border:3px solid #8b6b4b;padding-left:12px;line-height:2;">&#9881; KUBEJS — CUSTOM RECIPES</h2>

<div style="background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;padding-left:14px;color:#2c1e0f;font-size:14px;line-height:1.6;">
<p style="color:#2c1e0f;"><strong>KubeJS Custom Recipes</strong> — 1.20.1 / 1.21.1</p>
<div><div class="spoiler"><p><span style="color:#3598db">ServerEvents.recipes(event =&gt; {</span><br><br><span style="color:#3598db">const recipesMiner = [</span><br><span style="color:#3598db">{</span><br><span style="color:#3598db">input: 'allthecompressed:blazing_crystal_block_5x',</span><br><span style="color:#3598db">output: 'powah:blazing_crystal_block',</span><br><span style="color:#3598db">level: 8,</span><br><span style="color:#3598db">energy: 100,</span><br><span style="color:#3598db">fortune: false</span><br><span style="color:#3598db">},</span><br><span style="color:#3598db">];</span><br><br><span style="color:#3598db">recipesMiner.forEach(rp =&gt; {</span><br><span style="color:#3598db">event.custom({</span><br><span style="color:#3598db">type: 'infinity_nexus_miner:mining',</span><br><span style="color:#3598db">energy: rp.energy,</span><br><span style="color:#3598db">level: rp.level,</span><br><span style="color:#3598db">fortune: rp.fortune,</span><br><span style="color:#3598db">ingredient: [</span><br><span style="color:#3598db">{ item: rp.input }</span><br><span style="color:#3598db">],</span><br><span style="color:#3598db">output:</span><br><span style="color:#3598db">{ item: rp.output }</span><br><span style="color:#3598db">});</span><br><span style="color:#3598db">});</span><br><span style="color:#3598db">});</span></p></div><p><span style="color:#2dc26b">1.21.1</span></p><div class="spoiler"><p><span style="color:#2dc26b">ServerEvents.recipes((event) =&gt; {</span><br><span style="color:#2dc26b">&nbsp; &nbsp; const createMiningRecipe = (params) =&gt; {</span><br><span style="color:#2dc26b">&nbsp; &nbsp; &nbsp; &nbsp; const { energy, level, fortune, ingredient, output } = params;</span><br><span style="color:#2dc26b">&nbsp; &nbsp; &nbsp; &nbsp; const outputItem = output.item.split(':')[1];</span><br><span style="color:#2dc26b">&nbsp; &nbsp; &nbsp; &nbsp; const recipeId = `infinity_nexus_miner:${outputItem}_from_mining`;</span><br><span style="color:#2dc26b">&nbsp; &nbsp; &nbsp; &nbsp;&nbsp;</span><br><span style="color:#2dc26b">&nbsp; &nbsp; &nbsp; &nbsp; event.custom({</span><br><span style="color:#2dc26b">&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; type: 'infinity_nexus_miner:mining',</span><br><span style="color:#2dc26b">&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; energy: energy,</span><br><span style="color:#2dc26b">&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; level: level,</span><br><span style="color:#2dc26b">&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; fortune: fortune,</span><br><span style="color:#2dc26b">&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; ingredient: ingredient,</span><br><span style="color:#2dc26b">&nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; output: output</span><br><span style="color:#2dc26b">&nbsp; &nbsp; &nbsp; &nbsp; }).id(recipeId);</span><br><span style="color:#2dc26b">&nbsp; &nbsp; };</span></p><p><span style="color:#2dc26b">&nbsp; &nbsp;</span><br><span style="color:#2dc26b">&nbsp; &nbsp; createMiningRecipe({ energy: 100, level: 5, fortune: true,</span><br><span style="color:#2dc26b">&nbsp; &nbsp; &nbsp; &nbsp; ingredient: [{ tag: 'forge:ores/platinum' }],</span><br><span style="color:#2dc26b">&nbsp; &nbsp; &nbsp; &nbsp; output: { item: 'minecraft:redstone_dust' }</span><br><span style="color:#2dc26b">&nbsp; &nbsp; });</span><br><span style="color:#2dc26b">});</span></p></div></div>
</div>

<div style="font-size:12px;line-height:2;">&nbsp;</div>
<h2 style="font-family:monospace;font-size:16px;color:#f7c948;background-color:#2a1f14;border:3px solid #8b6b4b;padding-left:12px;line-height:2;">&#9432; COMPATIBILITY</h2>

<div style="display:flex;flex-wrap:wrap;gap:10px;">
  <div style="flex:1;min-width:140px;background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;text-align:center;color:#2c1e0f;line-height:2;"><strong>Client</strong><br><span style="color:#2e7d32;">&#10004;</span></div>
  <div style="flex:1;min-width:140px;background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;text-align:center;color:#2c1e0f;line-height:2;"><strong>Server</strong><br><span style="color:#2e7d32;">&#10004;</span></div>
</div>

<p style="text-align:center;color:#8a7a62;font-size:12px;">Infinity Nexus Miner &middot; Made with &#10084; for the community</p>
