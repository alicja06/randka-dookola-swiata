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
    const state = usStateNames[destination.name];
    assert.ok(state, `missing state map name for ${destination.name}`);
    assert.ok(names.has(state), `missing state outline for ${destination.name}`);
  }
});
