import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { characterRecoveryFile, readCharacterRecovery } from './character-recovery.ts';

test('recovery preserves the full engine payload without network access', () => {
  const rig = { identity: { name: 'Character' }, joints: [], future_engine_field: { exact: [1, 2, 3] } };
  assert.deepEqual(readCharacterRecovery(characterRecoveryFile(JSON.stringify(rig))), rig);
});
test('unrecognized recovery files are refused before touching the document', () => {
  for (const text of ['{}', '{', JSON.stringify({ format: 'aether-animation-recovery', version: 2, rig: {} })]) {
    assert.throws(() => readCharacterRecovery(text));
  }
});
