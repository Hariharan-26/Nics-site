// The four key figures, each centred over its label. One row from 768 px, two by two below.
const figures = [
  ["50+", "Professionals"],
  ["4", "Cities across India"],
  ["50+", "Active clients across sectors"],
  ["2013", "Established"],
];

export default function Figures({ className = "" }: { className?: string }) {
  return (
    <dl className={`grid grid-cols-2 border-t border-line md:grid-cols-4 ${className}`.trim()}>
      {figures.map(([value, label], index) => (
        <div
          className="reveal border-b border-line py-7 text-center sm:py-8"
          style={{ transitionDelay: `${index * 80}ms` }}
          key={label}
        >
          <dd className="text-4xl leading-none text-blue sm:text-[56px]">{value}</dd>
          <dt className="mt-2 text-sm text-muted">{label}</dt>
        </div>
      ))}
    </dl>
  );
}
