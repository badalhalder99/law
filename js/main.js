/* ===========================================================================
   main.js — entry point. Boots in a fixed order:
     1. load the dictionary and set html[lang] before anything paints
     2. render the shell (header, footer, bars) from that dictionary
     3. start the router, which renders the first view
   =========================================================================== */

import { activate } from './i18n.js';
import { start } from './router.js';
import { initShell } from './components/shell.js';

async function boot() {
  await activate();
  initShell();
  await start();
}

boot().catch((err) => {
  console.error('[boot] failed', err);
  const app = document.getElementById('app');
  if (app) {
    app.innerHTML = `
      <div class="view band band--foolscap">
        <div class="container">
          <h1>Meridian Legal</h1>
          <p>This demo could not start. Serve the folder over HTTP — ES modules
             do not load from <code>file://</code>.</p>
          <p class="u-meta">npx serve .</p>
        </div>
      </div>`;
  }
});
