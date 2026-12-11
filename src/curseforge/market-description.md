<h1 style="font-family:monospace;font-size:22px;color:#f7c948;background-color:#2d3d22;border:4px solid #6b8c4a;text-align:center;line-height:1.5;padding-left:12px;">INFINITY NEXUS MARKET</h1>

<p style="text-align:center;margin:12px 0 0;"><a href="https://infinitywiki.netlify.app/" target="_blank" style="display:block;font-family:monospace;font-size:14px;font-weight:700;color:#f7c948;background-color:#2d3d22;border:4px solid #6b8c4a;border-radius:4px;text-decoration:none;padding:12px 16px;line-height:1.6;">&#128214; INFINITY NEXUS WIKI<br><span style="color:#d9cba8;font-size:11px;font-weight:400;">Guides, recipes, commands and config</span></a></p>

<p style="text-align:center;color:#d9cba8;font-size:14px;">A simple and automatic market — sell, buy, and trade items with specialized machines and a global marketplace.</p>

<div style="border:3px solid #8b6b4b;background-color:#1a1108;text-align:center;padding:18px 12px;">
<img src="https://media.forgecdn.net/avatars/thumbnails/1431/655/256/256/638927665712896258.png" alt="Infinity Nexus Market" style="display:inline-block;width:160px;max-width:100%;">
<div style="background-color:#1a1108;color:#f5f0e1;font-size:13px;line-height:2;padding-left:12px;">Infinity Nexus Market — a complete economy and trading system for your world or server.</div>
</div>

<div style="display:flex;flex-wrap:wrap;gap:8px;">
  <div style="flex:1;min-width:120px;background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;text-align:center;line-height:1.8;color:#2c1e0f;">
    <span style="font-family:monospace;font-size:10px;color:#3a2e1e;font-weight:700;">AUTHOR</span><br><strong style="color:#2c1e0f;">Reavik</strong>
  </div>
  <div style="flex:1;min-width:120px;background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;text-align:center;line-height:1.8;color:#2c1e0f;">
    <span style="font-family:monospace;font-size:10px;color:#3a2e1e;font-weight:700;">CATEGORY</span><br><strong style="color:#2c1e0f;">Economy</strong>
  </div>
  <div style="flex:1;min-width:120px;background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;text-align:center;line-height:1.8;color:#2c1e0f;">
    <span style="font-family:monospace;font-size:10px;color:#3a2e1e;font-weight:700;">MOD ID</span><br><strong style="font-family:monospace;font-size:12px;color:#2c1e0f;">infinity_nexus_market</strong>
  </div>
  <div style="flex:1;min-width:120px;background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;text-align:center;line-height:1.8;color:#2c1e0f;">
    <span style="font-family:monospace;font-size:10px;color:#3a2e1e;font-weight:700;">LOADER</span><br><strong style="color:#2c1e0f;">NeoForge</strong>
  </div>
</div>

<p style="text-align:center;color:#7a1f1f;font-size:12px;"><span style="color:#7a1f1f;">Requires <strong style="color:#7a1f1f;">Infinity Nexus Core</strong></span></p>

<div style="font-size:12px;line-height:2;">&nbsp;</div>
<h2 style="font-family:monospace;font-size:16px;color:#f7c948;background-color:#2a1f14;border:3px solid #8b6b4b;padding-left:12px;line-height:2;">&#9636; ABOUT</h2>

<div style="background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;padding-left:14px;color:#2c1e0f;font-size:15px;line-height:1.7;">
<p style="color:#2c1e0f;"><strong>Infinity Nexus Market</strong><br>This mod adds a complete economy and trading system. Players sell items through vending machines, buy from other players and the server, and manage everything from a single global marketplace.</p>
<p style="color:#2c1e0f;">It works out of the box: the market uses a local SQLite database with no setup, and every table is created automatically. High-volume servers can switch to a dedicated MySQL database for better performance.</p>
<p style="color:#2c1e0f;">Every player has a coin balance, items can be sold at custom prices, and the server market can adjust prices dynamically through an optional inflation system. Tickets automate purchases, and a weekly lottery adds another way to earn coins.</p>
<p style="color:#2c1e0f;"><strong>Note:</strong> criticism and suggestions are always welcome. Leave a comment to help improve the mod and fix possible issues.</p>
</div>

<div style="font-size:12px;line-height:2;">&nbsp;</div>
<h2 style="font-family:monospace;font-size:16px;color:#f7c948;background-color:#2a1f14;border:3px solid #8b6b4b;padding-left:12px;line-height:2;">&#9881; MACHINES</h2>

<div style="background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;padding-left:14px;color:#2c1e0f;font-size:15px;line-height:1.7;">
<p style="color:#2c1e0f;"><strong>Vending Machine</strong><br>Lists items on the market under your name. It has a manual slot and an automatic slot: place items in the manual slot and press <strong>Sell</strong>, or fill the automatic slot and let it list the sale once the minimum quantity and price are reached. Identical items with the same price are merged into one listing. Hoppers and pipes can insert items only into the automatic slot. A Vending Machine placed in Creative mode is tagged as a <strong>server machine</strong>.</p>
<p style="color:#2c1e0f;"><strong>Buying Machine</strong><br>Purchases items automatically using a Ticket. Put the ticket in the first slot, set the price and quantity, and enable automatic mode. The values set on the machine override the ticket (price and quantity) when they are not zero; the item and seller always come from the ticket. Purchases are paid from your balance, you cannot buy your own listing, and bought items go to the output slot (up to 64 per operation).</p>
<p style="color:#2c1e0f;"><strong>Market Machine</strong><br>The global marketplace interface. Browse items from the server and from other players, buy them, remove your own listings, withdraw expired items, and copy an item to a ticket. Switch between <strong>All</strong>, <strong>My items</strong>, <strong>Server items</strong>, and <strong>Expired</strong>; search by name, use <strong>#</strong> to filter by seller, filter by category, and sort by price or quantity.</p>
</div>

<div style="font-size:12px;line-height:2;">&nbsp;</div>
<h2 style="font-family:monospace;font-size:16px;color:#f7c948;background-color:#2a1f14;border:3px solid #8b6b4b;padding-left:12px;line-height:2;">&#127915; TICKETS</h2>

<div style="background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;padding-left:14px;color:#2c1e0f;font-size:15px;line-height:1.7;">
<p style="color:#2c1e0f;">A <strong>Ticket</strong> stores the data of a listing: item, quantity, price, seller, and whether the seller is random or specific. To create one, hold an empty ticket on the Market Machine screen, select an item, and click <strong>Copy to Ticket</strong>. Then place the ticket in a Buying Machine and enable automatic mode.</p>
<p style="color:#2c1e0f;"><strong>Crafting:</strong> 3 iron ingots + 1 redstone + 1 gold ingot (pattern <span style="background-color:#e6dcc3;color:#5a3a12;font-family:monospace;padding:1px 4px;border-radius:3px;">A A A / A B C / A A A</span>). A ticket does not stack, is fire resistant, and can also be configured by holding the item in one hand and the ticket in the other.</p>
</div>

<div style="font-size:12px;line-height:2;">&nbsp;</div>
<h2 style="font-family:monospace;font-size:16px;color:#f7c948;background-color:#2a1f14;border:3px solid #8b6b4b;padding-left:12px;line-height:2;">&#128230; SERVER ITEMS</h2>

<div style="background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;padding-left:14px;color:#2c1e0f;font-size:15px;line-height:1.7;">
<p style="color:#2c1e0f;"><strong>To add server items, the owner or an operator must:</strong></p>
<ul style="color:#2c1e0f;line-height:1.8;">
<li>Switch to Creative mode.</li>
<li>Place a Vending Machine — it is automatically tagged as a server machine.</li>
<li>Add the items you want to sell as server items.</li>
<li>These items appear in the market for every player and never expire or run out.</li>
</ul>
<p style="color:#2c1e0f;">Use server items for essential items, rare materials, or custom rewards that should always be available.</p>
</div>

<div style="font-size:12px;line-height:2;">&nbsp;</div>
<h2 style="font-family:monospace;font-size:16px;color:#f7c948;background-color:#2a1f14;border:3px solid #8b6b4b;padding-left:12px;line-height:2;">&#128176; ECONOMY</h2>

<div style="background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;padding-left:14px;color:#2c1e0f;font-size:15px;line-height:1.7;">
<ul style="color:#2c1e0f;line-height:1.8;">
<li><strong>Balance</strong> — every player has a coin balance (5000 by default) that can be sent, requested, and managed through commands.</li>
<li><strong>Dynamic pricing</strong> — an optional inflation system adjusts server item prices over time, with configurable intervals and limits.</li>
<li><strong>Sales limit</strong> — each player can keep a limited number of listings at once (5 by default).</li>
<li><strong>Lottery</strong> — optional weekly draw (Sundays at 15:50).</li>
<li><strong>Cleanup</strong> — expired listings are removed automatically (7 days by default).</li>
<li><strong>Notifications</strong> — alerts for price changes and important market events.</li>
</ul>
</div>

<div style="font-size:12px;line-height:2;">&nbsp;</div>
<h2 style="font-family:monospace;font-size:16px;color:#f7c948;background-color:#2a1f14;border:3px solid #8b6b4b;padding-left:12px;line-height:2;">&#128451; DATABASE</h2>

<div style="background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;padding-left:14px;color:#2c1e0f;font-size:15px;line-height:1.7;">
<p style="color:#2c1e0f;"><strong>No setup required.</strong> The mod works out of the box with a local SQLite file at <span style="background-color:#e6dcc3;color:#5a3a12;font-family:monospace;padding:1px 4px;border-radius:3px;">config/infinity_nexus_market/market.db</span>. Just drop the jar in the mods folder and play — perfect for playing with friends.</p>
<p style="color:#2c1e0f;"><strong>Optional MySQL:</strong> for high-volume servers with many automated machines, set <span style="background-color:#e6dcc3;color:#5a3a12;font-family:monospace;padding:1px 4px;border-radius:3px;">storage_type = "mysql"</span> and fill in the MySQL connection details (ip, port, database, username, password). All tables are created automatically on first startup in both modes.</p>
</div>

<div style="font-size:12px;line-height:2;">&nbsp;</div>
<h2 style="font-family:monospace;font-size:16px;color:#f7c948;background-color:#2a1f14;border:3px solid #8b6b4b;padding-left:12px;line-height:2;">&#9881; GETTING STARTED</h2>

<div style="background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;padding-left:14px;color:#2c1e0f;font-size:15px;line-height:1.7;">
<ol style="color:#2c1e0f;line-height:1.8;">
<li><strong>Place machines</strong> — craft and place the Vending, Buying, and Market Machines.</li>
<li><strong>Sell</strong> — put items in a Vending Machine and set the price per unit.</li>
<li><strong>Buy</strong> — use the Market Machine to browse and purchase available items.</li>
<li><strong>Automate</strong> — create a Ticket and use it in a Buying Machine.</li>
<li><strong>Manage</strong> — track your sales and adjust as the market changes.</li>
</ol>
</div>

<div style="font-size:12px;line-height:2;">&nbsp;</div>
<h2 style="font-family:monospace;font-size:16px;color:#f7c948;background-color:#2a1f14;border:3px solid #8b6b4b;padding-left:12px;line-height:2;">&#9881; COMMANDS</h2>

<div style="background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;padding-left:14px;color:#2c1e0f;font-size:15px;line-height:1.7;">
<table style="width:100%;border-collapse:collapse;font-size:13px;color:#2c1e0f;background-color:#f5f0e1;">
  <thead>
    <tr>
      <th style="text-align:left;background-color:#2a1f14;color:#f7c948;font-family:monospace;padding:6px 8px;border:1px solid #8b6b4b;">Command</th>
      <th style="text-align:left;background-color:#2a1f14;color:#f7c948;font-family:monospace;padding:6px 8px;border:1px solid #8b6b4b;">Description</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;font-family:monospace;">/market top</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">Top 10 players by balance.</td></tr>
    <tr><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;font-family:monospace;">/market balance &lt;player&gt;</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">Shows a player's balance and ranking.</td></tr>
    <tr><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;font-family:monospace;">/market balance &lt;player&gt; send|request &lt;amount&gt;</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">Send coins or request a payment from another player.</td></tr>
    <tr><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;font-family:monospace;">/market balance &lt;player&gt; set|add|remove &lt;amount&gt;</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">Manage another player's balance (operator).</td></tr>
    <tr><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;font-family:monospace;">/market salesLimit</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">Shows your sales limit and current usage.</td></tr>
    <tr><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;font-family:monospace;">/market salesLimit &lt;player&gt; set|add|remove &lt;value&gt;</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">Manage a player's sales limit (operator).</td></tr>
    <tr><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;font-family:monospace;">/market lottery</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">Join the weekly lottery.</td></tr>
    <tr><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;font-family:monospace;">/market lottery winners</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">Shows participants and the latest winners.</td></tr>
    <tr><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;font-family:monospace;">/marketAdmin stats|reload|clean</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">Database statistics, reload, and cleanup (Creative).</td></tr>
    <tr><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;font-family:monospace;">/marketAdmin itemlookup|getItemByID|history</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">Look up listings, receive an item, and view player history (Creative).</td></tr>
    <tr><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;font-family:monospace;">/marketAdmin remove|clearBalances</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">Remove listings by ID/mod or reset all balances (console only).</td></tr>
  </tbody>
</table>
</div>

<div style="font-size:12px;line-height:2;">&nbsp;</div>
<h2 style="font-family:monospace;font-size:16px;color:#f7c948;background-color:#2a1f14;border:3px solid #8b6b4b;padding-left:12px;line-height:2;">&#9881; CONFIGURATION</h2>

<div style="background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;padding-left:14px;color:#2c1e0f;font-size:15px;line-height:1.7;">
<p style="color:#2c1e0f;">The server config is <span style="background-color:#e6dcc3;color:#5a3a12;font-family:monospace;padding:1px 4px;border-radius:3px;">config/infinity_nexus_market-server.toml</span> on dedicated servers; in singleplayer it lives in the world's <span style="background-color:#e6dcc3;color:#5a3a12;font-family:monospace;padding:1px 4px;border-radius:3px;">serverconfig</span> folder.</p>
<table style="width:100%;border-collapse:collapse;font-size:13px;color:#2c1e0f;background-color:#f5f0e1;">
  <thead>
    <tr>
      <th style="text-align:left;background-color:#2a1f14;color:#f7c948;font-family:monospace;padding:6px 8px;border:1px solid #8b6b4b;">Option</th>
      <th style="text-align:left;background-color:#2a1f14;color:#f7c948;font-family:monospace;padding:6px 8px;border:1px solid #8b6b4b;">Default</th>
      <th style="text-align:left;background-color:#2a1f14;color:#f7c948;font-family:monospace;padding:6px 8px;border:1px solid #8b6b4b;">Description</th>
    </tr>
  </thead>
  <tbody>
    <tr><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;font-family:monospace;">storage_type</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">sqlite</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">Local SQLite file or <span style="font-family:monospace;">mysql</span>.</td></tr>
    <tr><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;font-family:monospace;">sqlite_path</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">config/infinity_nexus_market/market.db</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">Database file path when using SQLite.</td></tr>
    <tr><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;font-family:monospace;">start_player_amount</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">5000</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">Starting balance for a new player.</td></tr>
    <tr><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;font-family:monospace;">minimum_price_percentage</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">0.5</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">Minimum price relative to the server price; the server buys matching items.</td></tr>
    <tr><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;font-family:monospace;">default_player_max_sales</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">5</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">Default simultaneous sales limit per player.</td></tr>
    <tr><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;font-family:monospace;">ticks_per_operation</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">30</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">Ticks between automatic machine operations.</td></tr>
    <tr><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;font-family:monospace;">lottery_enabled</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">true</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">Enable the weekly lottery.</td></tr>
    <tr><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;font-family:monospace;">inflation_enabled</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">true</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">Enable dynamic server market pricing.</td></tr>
    <tr><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;font-family:monospace;">inflation_max_mult</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">2.0</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">Maximum price multiplier (2.0 = 200%).</td></tr>
    <tr><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;font-family:monospace;">cleanup_expire_days</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">7</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">Days before a listing is considered expired.</td></tr>
    <tr><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;font-family:monospace;">vending_id_blacklist</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">["minecraft:air", "#c:shulker_boxes"]</td><td style="padding:5px 8px;border:1px solid #c0a882;background-color:#f5f0e1;color:#2c1e0f;">Items or tags that cannot be sold.</td></tr>
  </tbody>
</table>
</div>

<div style="font-size:12px;line-height:2;">&nbsp;</div>
<h2 style="font-family:monospace;font-size:16px;color:#f7c948;background-color:#2a1f14;border:3px solid #8b6b4b;padding-left:12px;line-height:2;">&#9432; COMPATIBILITY</h2>

<div style="display:flex;flex-wrap:wrap;gap:10px;">
  <div style="flex:1;min-width:140px;background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;text-align:center;color:#2c1e0f;line-height:2;"><strong>Client</strong><br><span style="color:#2e7d32;">&#10004;</span></div>
  <div style="flex:1;min-width:140px;background-color:#f5f0e1;border:3px solid #8b6b4b;border-radius:4px;text-align:center;color:#2c1e0f;line-height:2;"><strong>Server</strong><br><span style="color:#2e7d32;">&#10004;</span></div>
</div>

<p style="text-align:center;color:#8a7a62;font-size:12px;">Infinity Nexus Market &middot; Made with &#10084; for the community</p>
