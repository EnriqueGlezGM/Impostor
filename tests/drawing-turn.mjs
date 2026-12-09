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
  const { default: Round } = await server.ssrLoadModule('/src/components/Round.jsx');
  const { getStrings } = await server.ssrLoadModule('/src/i18n.js');
  const stroke = { group: '1:0:0', owner: 0, mode: 'draw', points: [{ x: 0.5, y: 0.5 }] };
  const scenarios = [
    { name: 'empty board', strokes: [], enabled: false },
    { name: 'current turn dot', strokes: [stroke], enabled: true },
    { name: 'current turn line', strokes: [{ ...stroke, points: [...stroke.points, { x: 0.6, y: 0.6 }] }], enabled: true },
    { name: 'another player drew', strokes: [{ ...stroke, owner: 1, group: '1:0:1' }], enabled: false },
    { name: 'same player previous turn', strokes: [{ ...stroke, group: '1:3:0' }], enabled: false },
    { name: 'same player previous round', strokes: [{ ...stroke, group: '2:0:0' }], enabled: false },
    { name: 'eraser only', strokes: [{ ...stroke, mode: 'erase' }], enabled: false },
    { name: 'empty stroke', strokes: [{ ...stroke, points: [] }], enabled: false },
    { name: 'turn cleared while previous drawing remains', strokes: [{ ...stroke, group: 'old' }], enabled: false },
  ];
  let cases = 0;
  for (const language of ['es', 'en']) {
    for (const drawLimitStrokes of [true, false]) {
      for (const scenario of scenarios) {
        const state = {
          language, drawLimitStrokes, gameMode: 'draw', playerCount: 3,
          players: Array.from({ length: 3 }, (_, i) => ({ name: `Player ${i}` })),
          drawStrokes: scenario.strokes,
        };
        globalThis.localStorage = { getItem: () => JSON.stringify(state) };
        const html = renderToStaticMarkup(React.createElement(GameProvider, null, React.createElement(Round)));
        const t = getStrings(language);
        const label = drawLimitStrokes ? t.round.nextPlayer : t.round.nextStroke;
        const button = [...html.matchAll(/<button\b[^>]*>/g)].map(([tag]) => tag)
          .find((tag) => tag.includes(`aria-label="${label}"`));
        assert.ok(button, scenario.name);
        assert.equal(!button.includes('disabled=""'), scenario.enabled,
          `${language}, limit=${drawLimitStrokes}: ${scenario.name}`);
        cases++;
      }
    }
  }
  console.log(`Passed ${cases} drawing-turn button cases.`);
} finally {
  delete globalThis.localStorage;
  await server.close();
}
