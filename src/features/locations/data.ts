export type Location = { id: string; name: string; city: string; hours: string; description: string };
export const locations: Location[] = [
  { id: "north", name: "North Studio", city: "Quezon City", hours: "Mon–Sat · 9 AM–6 PM", description: "Fictional north-side branch" },
  { id: "central", name: "Central Studio", city: "Pasig", hours: "Mon–Fri · 10 AM–7 PM", description: "Fictional central branch" },
  { id: "south", name: "South Studio", city: "Makati", hours: "Tue–Sat · 9 AM–5 PM", description: "Fictional south-side branch" },
];
export function filterLocations(query: string): Location[] {
  const normalized = query.trim().toLowerCase();
  return locations.filter(({ name, city }) => `${name} ${city}`.toLowerCase().includes(normalized));
}
