// SAMPLE illustrations: simple original landmark shapes, one per office city, in our colours.
// Replace with the final illustrations (give OfficeCards an `image` for each office).
const stroke = "stroke-ink";

const art: Record<string, React.ReactNode> = {
  Chennai: (
    <>
      <path d="M10 130V104h80v26z" className="fill-accent" />
      <path d="M18 104V84h64v20z" className="fill-accent-light" />
      <path d="M26 84V66h48v18z" className="fill-accent" />
      <path d="M33 66V50h34v16z" className="fill-accent-light" />
      <path d="M39 50V36h22v14z" className="fill-accent" />
      <path d="M50 16l9 20H41z" className="fill-ink" />
      <path d="M43 130v-16h14v16z" className="fill-ink" />
    </>
  ),
  Bengaluru: (
    <>
      <path d="M8 130V98h84v32z" className="fill-accent" />
      <path d="M32 98V74h36v24z" className="fill-accent-light" />
      <path d="M34 74a16 16 0 0 1 32 0z" className="fill-accent" />
      <path d="M50 58V42" className="stroke-ink" fill="none" />
      <path d="M18 106v24M30 106v24M70 106v24M82 106v24" className="stroke-ink" fill="none" />
      <path d="M44 130v-14h12v14z" className="fill-ink" />
    </>
  ),
  Kochi: (
    <>
      <path d="M0 122c12-6 24 6 36 0s24 6 36 0 20 4 28 0v8H0z" className="fill-accent-light" />
      <path d="M16 130L54 46" className="stroke-ink" fill="none" strokeWidth="3" />
      <path d="M54 46l36 18" className="stroke-ink" fill="none" strokeWidth="3" />
      <path d="M62 62l30 6-8 30z" className="fill-accent" />
      <path d="M70 64l-2 30M78 66l-4 28M86 68l-6 26" className="stroke-ink" fill="none" strokeWidth="1" />
    </>
  ),
  Hubballi: (
    <>
      <path d="M34 60L50 34l16 26z" className="fill-ink" />
      <path d="M38 60h24v70H38z" className="fill-accent" />
      <circle cx="50" cy="80" r="9" className="fill-white" />
      <path d="M50 74v6l4 2" className="stroke-ink" fill="none" strokeWidth="1.5" />
      <path d="M30 130v-12h40v12z" className="fill-accent-light" />
      <path d="M45 130v-18h10v18z" className="fill-ink" />
    </>
  ),
};

export default function CityArt({ city }: { city: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 130" className={`h-full w-full overflow-visible ${stroke}`} strokeWidth="1.5" strokeLinejoin="round">
      {art[city]}
    </svg>
  );
}
