import { locations } from "./data";
export function LocationList() {
  return <div className="card-grid">{locations.map((location) => <article className="card" key={location.id}>
    <p className="eyebrow">{location.city}</p><h2>{location.name}</h2><p>{location.description}</p><p className="muted">{location.hours}</p>
  </article>)}</div>;
}
