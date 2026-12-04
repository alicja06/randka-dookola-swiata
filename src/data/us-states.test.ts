import {test} from 'node:test';
import assert from 'node:assert/strict';
import {countries} from './countries';
import {usStateNames, usStateNamesPl} from './us-states';
import {loadUsStateGeography} from '../lib/world-geography';
import {drinks} from './drinks';
import {entertainment} from './entertainment';
import {figures} from './figures';
import {outfits} from './outfits';

const expectedGroups: Record<string, string[]> = {
  'USA – Nowa Anglia': ['Maine', 'New Hampshire', 'Vermont', 'Massachusetts', 'Connecticut', 'Rhode Island'],
  'USA – Mid-Atlantic – miasta i imigranci': ['New Jersey', 'Pennsylvania'],
  'USA – Zatoka Chesapeake': ['Maryland', 'Delaware'],
  'USA – Karoliny': ['North Carolina', 'South Carolina'],
  'USA – Deep South': ['Alabama', 'Georgia', 'Mississippi'],
  'USA – Appalachy i bluegrass': ['Kentucky', 'Tennessee'],
  'USA – Górska Wirginia': ['Virginia', 'West Virginia'],
  'USA – Ozarks i Indian Territory': ['Arkansas', 'Oklahoma'],
  'USA – Kansas City – BBQ i jazz': ['Kansas', 'Missouri'],
  'USA – Wielkie Równiny': ['North Dakota', 'South Dakota', 'Nebraska'],
  'USA – Wielkie Jeziora i przemysł': ['Illinois', 'Indiana', 'Michigan', 'Ohio'],
  'USA – Górny Midwest': ['Wisconsin', 'Minnesota', 'Iowa'],
  'USA – Góry Skaliste i Dziki Zachód': ['Colorado', 'Idaho', 'Montana', 'Wyoming', 'Utah'],
  'USA – Pustynny Southwest': ['Arizona', 'Nevada', 'New Mexico'],
  'USA – Pacific Northwest': ['Oregon', 'Washington'],
  'USA – Alaska': ['Alaska'],
  'USA – Floryda': ['Florida'],
  'USA – Hawaje': ['Hawaii'],
  'USA – Kalifornia': ['California'],
  'USA – Luizjana': ['Louisiana'],
  'USA – Teksas': ['Texas'],
  'USA – Nowy Jork': ['New York'],
};

for (const [destination, states] of Object.entries(expectedGroups)) {
  test(`${destination} marks precisely the requested states`, () => {
    assert.deepEqual(usStateNames[destination], states);
    assert.equal(countries.filter(country => country.name === destination).length, 1);
  });
}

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

test('the 22 active US dates cover all 50 states', () => {
  const destinations = countries.filter(country => country.name.startsWith('USA – '));
  assert.deepEqual(destinations.map(country => country.name).sort(), Object.keys(expectedGroups).sort());
  const states = destinations.flatMap(country => usStateNames[country.name] ?? []);
  assert.equal(states.length, 50);
  assert.equal(new Set(states).size, 50);
});

test('every revised US date has complete supporting content', () => {
  for (const name of Object.keys(expectedGroups)) {
    const country = countries.find(item => item.name === name);
    assert.ok(country, name);
    for (const entries of [country.food, country.desserts, drinks[name], outfits[name]?.woman, outfits[name]?.man]) {
      assert.equal(entries?.length, 4, name);
    }
    for (const entries of [country.traditions, country.stereotypes, country.movies, country.music, figures[name], entertainment[name]]) {
      assert.equal(entries?.length, 3, name);
      assert.ok(entries?.every(entry => entry.trim().length > 0), name);
    }
  }
});

test('retired dates remain on the map but cannot be drawn', () => {
  const historical: Record<string, string[]> = {
    'USA – Tennessee': ['Tennessee'],
    'USA – Nevada': ['Nevada'],
    'USA – Arizona': ['Arizona'],
    'USA – Głębokie Południe': ['Florida', 'Alabama', 'Georgia', 'Mississippi', 'South Carolina'],
    'USA – Chesapeake': ['Maryland', 'Delaware'],
    'USA – Wielkie Jeziora': ['Illinois', 'Indiana', 'Michigan', 'Ohio'],
    'USA – Góry Skaliste': ['Colorado', 'Montana', 'Wyoming', 'Idaho'],
    'USA – Południowe równiny': ['Arkansas', 'Oklahoma', 'Missouri'],
  };
  for (const [name, states] of Object.entries(historical)) {
    assert.deepEqual(usStateNames[name], states);
    assert.equal(countries.some(country => country.name === name), false);
  }
});

test('all 50 states have a Polish label', async () => {
  const states = await loadUsStateGeography();
  assert.equal(Object.keys(usStateNamesPl).length, 50);
  for (const state of states.map(state => state.properties.name)) {
    assert.ok(usStateNamesPl[state]?.trim(), `missing Polish name for ${state}`);
  }
});

test('every US date covering several states names them in Polish', () => {
  const groups = countries.filter(country => country.name.startsWith('USA – '));
  assert.ok(groups.length > 0);
  for (const destination of groups) {
    const states = usStateNames[destination.name] ?? [];
    if (states.length < 2) continue;
    for (const state of states) {
      assert.ok(usStateNamesPl[state]?.trim(), `missing Polish name for ${state} in ${destination.name}`);
    }
  }
});
