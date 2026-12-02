import {test} from 'node:test';
import assert from 'node:assert/strict';
import {countries} from './countries';
import {usStateNames} from './us-states';
import {loadUsStateGeography} from '../lib/world-geography';

test('every US state destination has a matching state outline', async () => {
  const states = await loadUsStateGeography();
  const names = new Set(states.map(state => state.properties.name));
  const destinations = countries.filter(country => country.name.startsWith('USA – '));

  assert.equal(states.length, 50);
  for (const destination of destinations) {
    const states = usStateNames[destination.name];
    assert.ok(states?.length, `missing state map name for ${destination.name}`);
    for (const state of states) assert.ok(names.has(state), `missing state outline ${state} for ${destination.name}`);
  }
});

test('no state belongs to two date destinations', () => {
  const covered = countries.filter(c => c.name.startsWith('USA – ')).flatMap(c => usStateNames[c.name] ?? []);
  assert.equal(new Set(covered).size, covered.length);
});

test('Southwest group marks Arizona, Nevada, New Mexico and Utah', () => {
  assert.deepEqual(usStateNames['USA – Pustynny Southwest'], ['Arizona', 'Nevada', 'New Mexico', 'Utah']);
});
