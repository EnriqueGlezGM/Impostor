import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const server = await createServer({
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, ws: false, hmr: false },
});
try {
  const { GameProvider } = await server.ssrLoadModule('/src/state/GameContext.jsx');
  const { default: Reveal } = await server.ssrLoadModule('/src/components/Reveal.jsx');
  const { getStrings } = await server.ssrLoadModule('/src/i18n.js');
  let cases = 0;
  for (const language of ['es', 'en']) {
    const t = getStrings(language);
    for (const status of ['wrong', 'correct', 'tie']) {
      for (const impostorIndices of [[0], []]) {
        const state = {
          language, playerCount: 5, impostorIndices,
          players: ['Ana', 'Luis', 'Eva', 'Juan', 'Luz'].map(name => ({ name })),
          alivePlayers: [0, 1, 2, 3], word: 'pizza', revealImpostor: true,
          lastVote: { status, name: 'Luz', index: 4, indices: [1, 2], names: ['Luis', 'Eva'], remainingImpostors: 1 },
        };
        globalThis.localStorage = { getItem: () => JSON.stringify(state) };
        const html = renderToStaticMarkup(React.createElement(GameProvider, null, React.createElement(Reveal)));
        assert.equal((html.match(/class="reveal(?: |")/g) || []).length, 1, `${status}: only one result panel`);
        assert.ok(html.includes(t.reveal.revealed));
        assert.ok(html.includes('pizza'));
        assert.ok(!html.includes(`>${t.reveal.wrong}</span>`));
        assert.ok(!html.includes(`>${t.reveal.correct}</span>`));
        assert.ok(!html.includes(`>${t.reveal.tie}</span>`));
        cases++;
      }
    }
  }
  console.log(`Passed ${cases} revealed-result cases: previous vote panels hidden, including ties and zero impostors.`);
} finally {
  delete globalThis.localStorage;
  await server.close();
}
