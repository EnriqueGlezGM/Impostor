import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const server = await createServer({ optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, ws: false, hmr: false } });
try {
  const { GameProvider } = await server.ssrLoadModule('/src/state/GameContext.jsx');
  const { default: Reveal } = await server.ssrLoadModule('/src/components/Reveal.jsx');
  const { getStrings, formatString } = await server.ssrLoadModule('/src/i18n.js');
  let cases = 0;
  for (const language of ['es', 'en']) {
    for (const voteMode of ['public', 'secret']) {
      for (const gameMode of ['word', 'draw']) {
        for (const [allowMultipleImpostors, impostorCountMode, hidden] of [
          [true, 'random', true],
          [true, 'fixed', false],
          [false, 'fixed', false],
        ]) {
          const state = {
            language, voteMode, gameMode, allowMultipleImpostors, impostorCountMode,
            playerCount: 5,
            players: Array.from({ length: 5 }, (_, i) => ({ name: `Player ${i}` })),
            alivePlayers: [0, 1, 2, 3],
            impostorIndices: [0, 1],
            lastVote: { status: 'wrong', name: 'Player 4', index: 4, remainingInnocents: 2 },
          };
          globalThis.localStorage = { getItem: () => JSON.stringify(state) };
          const html = renderToStaticMarkup(
            React.createElement(GameProvider, null, React.createElement(Reveal))
          );
          const t = getStrings(language);
          const countText = formatString(t.reveal.innocentsLeft, { count: 2 });
          const label = JSON.stringify({ language, voteMode, gameMode, impostorCountMode });
          assert.equal(html.includes(countText), !hidden, label);
          assert.ok(html.includes(t.reveal.keepTalking), label);
          cases++;
        }
      }
    }
  }
  console.log(`Passed ${cases} rendered vote-result cases.`);
} finally {
  delete globalThis.localStorage;
  await server.close();
}
