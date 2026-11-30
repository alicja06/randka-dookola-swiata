import {feature} from 'topojson-client';
import type {Feature, Geometry} from 'geojson';
import type {Topology, GeometryCollection} from 'topojson-specification';

export type CountryFeature = Feature<Geometry, {name: string}>;
const usTerritories = new Set([
  'District of Columbia',
  'American Samoa',
  'Guam',
  'Commonwealth of the Northern Mariana Islands',
  'Puerto Rico',
  'United States Virgin Islands',
]);
let pending: Promise<CountryFeature[]> | undefined;
let pendingStates: Promise<CountryFeature[]> | undefined;
export function loadWorldGeography() {
  pending ??= import('world-atlas/countries-50m.json').then(module => {
    const topology = module.default as unknown as Topology<{countries: GeometryCollection<{name: string}>}>;
    return feature(topology, topology.objects.countries).features.filter(country => country.properties.name !== 'Antarctica');
  }).catch(error => { pending = undefined; throw error; });
  return pending;
}

export function loadUsStateGeography() {
  pendingStates ??= import('us-atlas/states-10m.json').then(module => {
    const topology = module.default as unknown as Topology<{states: GeometryCollection<{name: string}>}>;
    return feature(topology, topology.objects.states).features.filter(state => !usTerritories.has(state.properties.name));
  }).catch(error => { pendingStates = undefined; throw error; });
  return pendingStates;
}