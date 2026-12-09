import assert from 'node:assert/strict';
import { createServer } from 'vite';

const server = await createServer({
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, ws: false, hmr: false },
});
try {
  const { gameReducer } = await server.ssrLoadModule('/src/state/GameContext.jsx');
  const base = {
    players: ['Ana', 'Luis', 'Eva', 'Juan', 'Luz'].map(name => ({ name })),
    alivePlayers: [0, 1, 2, 3, 4], impostorIndices: [0],
    winner: null, revealImpostor: false, voteMode: 'secret',
    secretVoteOrder: [], secretVoteStep: 0, secretVotes: [], tieCandidates: [],
  };
  const act = (state, type, payload) => gameReducer(state, { type, payload });
  for (const votesCast of [0, 1, 2, 4]) {
    let state = act(base, 'START_SECRET_VOTE');
    for (let i = 0; i < votesCast; i++) state = act(state, 'SUBMIT_SECRET_VOTE', 0);
    const votes = structuredClone(state.secretVotes);
    const order = [...state.secretVoteOrder];
    for (let i = 0; i < 3; i++) {
      state = act(state, 'SET_VOTE_MODE', 'public');
      assert.deepEqual(state.secretVotes, votes);
      assert.equal(state.secretVoteStep, votesCast);
      assert.deepEqual(state.secretVoteOrder, order);
      assert.equal(act(state, 'CAST_VOTE', 99), state, 'invalid public vote preserves pending votes');
      const publicResult = act(state, 'CAST_VOTE', 1);
      assert.deepEqual(publicResult.alivePlayers, [0, 2, 3, 4], 'public voting remains available');
      assert.equal(publicResult.secretVotes.length, 0, 'confirmed expulsion resolves the previous ballot');
      assert.equal(publicResult.secretVoteOrder.length, 0);
      assert.equal(publicResult.secretVoteStep, 0);
      const fresh = act(publicResult, 'START_SECRET_VOTE');
      assert.deepEqual(fresh.secretVoteOrder, [0, 2, 3, 4], 'new ballot excludes expelled player');
      assert.deepEqual(state.secretVotes, votes, 'resolving another state does not mutate saved votes');
      state = act(state, 'SET_VOTE_MODE', 'secret');
      state = act(state, 'START_SECRET_VOTE');
      assert.deepEqual(state.secretVotes, votes, 'start resumes instead of restarting');
      assert.equal(state.secretVoteStep, votesCast);
    }
    const paused = structuredClone(state);
    for (let i = votesCast; i < 5; i++) state = act(state, 'SUBMIT_SECRET_VOTE', 0);
    assert.equal(state.winner, 'innocents', 'resumed ballot counts original votes');
    assert.equal(state.secretVotes.length, 0, 'completed ballot is cleared');
    assert.equal(state.secretVoteOrder.length, 0);

    state = act(paused, 'SET_VOTE_MODE', 'public');
    state = act(state, 'CANCEL_SECRET_VOTE');
    assert.equal(state.secretVotes.length, 0);
    assert.equal(state.secretVoteStep, 0);
    assert.equal(state.secretVoteOrder.length, 0);
    assert.equal(act(state, 'CAST_VOTE', 0).winner, 'innocents', 'public vote works after cancel');
    state = act(state, 'START_SECRET_VOTE');
    assert.equal(state.secretVoteStep, 0);
    assert.equal(state.secretVotes.length, 0, 'cancel then start creates a fresh ballot');
  }
  console.log('Passed secret ballot resume/cancel tests with 0, 1, 2 and 4 recorded votes.');
} finally {
  await server.close();
}
