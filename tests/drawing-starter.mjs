import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const server = await createServer({
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, ws: false, hmr: false },
});
try {
  const { GameProvider, gameReducer } = await server.ssrLoadModule('/src/state/GameContext.jsx');
  const { default: Round } = await server.ssrLoadModule('/src/components/Round.jsx');
  const { getStrings } = await server.ssrLoadModule('/src/i18n.js');
  let cases = 0;
  for (const language of ['es', 'en']) {
    const t = getStrings(language);
    for (const gameMode of ['draw', 'word']) {
      for (const drawStartIndex of [0, 1, 2]) {
        for (const timerEnabled of [false, true]) {
          const state = {
            language, gameMode, playerCount: 3, drawStartIndex, timerEnabled,
            screen: 'deal', showRole: true,
            players: ['Ana', 'Luis', 'Eva'].map(name => ({ name, color: '#0066ee' })),
            alivePlayers: [0, 1, 2], dealOrder: [0, 1, 2], dealStep: 2,
          };
          const next = gameReducer(state, { type: 'HIDE_ROLE' });
          assert.equal(next.screen, 'round', 'last role goes directly to the round');
          assert.equal(next.showRole, false);
          assert.equal(next.drawStartIndex, drawStartIndex);
          globalThis.localStorage = { getItem: () => JSON.stringify(next) };
          const round = renderToStaticMarkup(
            React.createElement(GameProvider, null, React.createElement(Round))
          );
          const name = state.players[drawStartIndex].name;
          assert.ok(round.includes(`>${name}</span>`), 'correct starter is visible immediately');
          assert.ok(!round.includes(t.deal.allSet));
          assert.ok(!round.includes(t.deal.showStarter));
          const earlier = gameReducer({ ...state, dealStep: 0 }, { type: 'HIDE_ROLE' });
          assert.equal(earlier.screen, 'deal', 'roles are still shown to every player');
          assert.equal(earlier.dealStep, 1);
          cases++;
        }
      }
    }
  }
  console.log(`Passed ${cases} direct-round starter cases in Spanish and English.`);
} finally {
  delete globalThis.localStorage;
  await server.close();
}
