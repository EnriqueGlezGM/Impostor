import assert from 'node:assert/strict';
import { createServer } from 'vite';

const server = await createServer({ optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, ws: false, hmr: false } });
try {
  const { gameReducer } = await server.ssrLoadModule('/src/state/GameContext.jsx');
  const scenarios = [
    { name: 'one innocent and eight impostors', count: 9, impostors: [1, 2, 3, 4, 5, 6, 7, 8], target: 0, winner: 'impostor' },
    { name: 'other innocents remain', count: 9, impostors: [2, 3, 4, 5, 6, 7, 8], target: 0, winner: null },
    { name: 'two players remain', count: 3, impostors: [2], target: 0, winner: 'impostor' },
    { name: 'last impostor expelled', count: 5, impostors: [0], target: 0, winner: 'innocents' },
    { name: 'zero impostors', count: 5, impostors: [], target: 0, winner: null },
    { name: 'all impostors special mode continues', count: 5, impostors: [0, 1, 2, 3, 4], target: 0, winner: null },
  ];
  let cases = 0;
  for (const mode of ['public', 'secret']) {
    for (const scenario of scenarios) {
      let state = {
        players: Array.from({ length: scenario.count }, (_, i) => ({ name: `Player ${i}` })),
        alivePlayers: Array.from({ length: scenario.count }, (_, i) => i),
        impostorIndices: scenario.impostors,
        winner: null,
        revealImpostor: false,
      };
      if (mode === 'public') {
        state = gameReducer(state, { type: 'CAST_VOTE', payload: scenario.target });
      } else {
        state = gameReducer(state, { type: 'START_SECRET_VOTE' });
        for (let i = 0; i < scenario.count; i++) {
          state = gameReducer(state, { type: 'SUBMIT_SECRET_VOTE', payload: scenario.target });
        }
      }
      assert.equal(state.winner, scenario.winner, `${mode}: ${scenario.name}`);
      assert.ok(!state.alivePlayers.includes(scenario.target));
      if (state.winner) {
        assert.equal(gameReducer(state, { type: 'CAST_VOTE', payload: state.alivePlayers[0] }), state);
      }
      cases++;
    }
  }
  console.log(`Passed ${cases} public/secret vote scenarios.`);
} finally {
  await server.close();
}
