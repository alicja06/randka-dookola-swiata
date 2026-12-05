import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {countries} from './countries';
import {drinks} from './drinks';
import {entertainment} from './entertainment';
import {figures} from './figures';
import {outfits} from './outfits';
import {geoNames} from './geo-names';
import {countryGroups, destinationGeo} from './country-groups';

const added = ['Liechtenstein','Monako','San Marino','Mołdawia','Kosowo','Andora','Ameryka Środkowa – kultura majańska','Małe Antyle – Karaiby anglojęzyczne','Trynidad i Tobago','Bahamy','Gujany','Państwa Zatoki Perskiej','Azja Centralna – kultury turkijskie','Tadżykistan','Azerbejdżan','Irak','Jemen','Oman','Syria','Bhutan','Brunei','Mjanma','Timor Wschodni','Korea Północna'];
const outlines = new Set(JSON.parse(readFileSync(new URL('../../node_modules/world-atlas/countries-50m.json', import.meta.url), 'utf8')).objects.countries.geometries.map((g: {properties: {name: string}}) => g.properties.name));

test('every requested date is complete', () => {
  for (const name of added) {
    const c = countries.filter(x => x.name === name);
    assert.equal(c.length, 1, name);
    const [d] = c; if (!d) throw new Error(name);
    assert.equal(d.food.length, 4, name); assert.equal(d.desserts.length, 4, name);
    assert.equal(drinks[name]?.length, 4, name); assert.equal(outfits[name]?.woman.length, 4, name); assert.equal(outfits[name]?.man.length, 4, name);
    assert.equal(figures[name]?.length, 3, name); assert.equal(entertainment[name]?.length, 3, name);
    for (const list of [d.traditions, d.stereotypes, d.movies, d.music]) assert.equal(list.length, 3, name);
  }
});

test('every date marks existing map outlines', () => {
  for (const c of countries) {
    const geo = destinationGeo(c.name, geoNames);
    assert.ok(geo.length > 0, c.name);
    for (const g of geo) assert.ok(outlines.has(g), `${c.name}: ${g}`);
  }
});

test('grouped dates mark all requested members', () => {
  const members = (n: string) => countryGroups[n]?.map(m => m.name);
  assert.deepEqual(members('Ameryka Środkowa – kultura majańska'), ['Belize','Honduras','Salwador','Nikaragua']);
  assert.deepEqual(members('Małe Antyle – Karaiby anglojęzyczne'), ['Antigua i Barbuda','Saint Kitts i Nevis','Saint Lucia','Saint Vincent i Grenadyny','Dominika','Grenada']);
  assert.deepEqual(members('Gujany'), ['Gujana','Surinam']);
  assert.deepEqual(members('Państwa Zatoki Perskiej'), ['Bahrajn','Katar','Kuwejt']);
  assert.deepEqual(members('Azja Centralna – kultury turkijskie'), ['Kirgistan','Turkmenistan']);
});
