// Each grouped date lists its member countries: Polish label for the card, map outline name for highlighting.
export const countryGroups: Record<string, {name: string; geo: string}[]> = {
  "Ameryka Środkowa – kultura majańska": [
    {name: "Belize", geo: "Belize"}, {name: "Honduras", geo: "Honduras"}, {name: "Salwador", geo: "El Salvador"}, {name: "Nikaragua", geo: "Nicaragua"},
  ],
  "Małe Antyle – Karaiby anglojęzyczne": [
    {name: "Antigua i Barbuda", geo: "Antigua and Barb."}, {name: "Saint Kitts i Nevis", geo: "St. Kitts and Nevis"}, {name: "Saint Lucia", geo: "Saint Lucia"},
    {name: "Saint Vincent i Grenadyny", geo: "St. Vin. and Gren."}, {name: "Dominika", geo: "Dominica"}, {name: "Grenada", geo: "Grenada"},
  ],
  "Gujany": [{name: "Gujana", geo: "Guyana"}, {name: "Surinam", geo: "Suriname"}],
  "Państwa Zatoki Perskiej": [{name: "Bahrajn", geo: "Bahrain"}, {name: "Katar", geo: "Qatar"}, {name: "Kuwejt", geo: "Kuwait"}],
  "Azja Centralna – kultury turkijskie": [{name: "Kirgistan", geo: "Kyrgyzstan"}, {name: "Turkmenistan", geo: "Turkmenistan"}],
};

// Map outline names a destination marks: every member of a group, or its single country.
export function destinationGeo(name: string, single: Record<string, string>): string[] {
  const group = countryGroups[name];
  if (group) return group.map(member => member.geo);
  const geo = single[name];
  return geo ? [geo] : [];
}
