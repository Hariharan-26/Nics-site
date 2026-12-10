import CityArt from "./CityArt";

// The five branch cities, each with its own illustration in public/offices/.
// No addresses or phone numbers are shown: these are branches, not offices to visit.
// (CityArt is only a fallback when `image` is missing.)
type Office = { city: string; image?: string };

const offices: Office[] = [
  { city: "Chennai", image: "/offices/chennai.png" },
  { city: "Bengaluru", image: "/offices/bengaluru.png" },
  { city: "Kochi", image: "/offices/kochi.png" },
  { city: "Hubballi", image: "/offices/hubballi.png" },
  { city: "Delhi", image: "/offices/delhi.png" },
];

export default function OfficeCards() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {offices.map((office) => (
        <li key={office.city} className="reveal">
          <article className="office-card">
            <h3 className="office-name">{office.city}</h3>
            <div className="office-art">
              {office.image ? <img src={office.image} alt="" className="h-full w-full object-contain object-bottom" /> : <CityArt city={office.city} />}
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
