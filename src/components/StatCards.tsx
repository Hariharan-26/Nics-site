// Four key figures as soft cards on a dark background. Same figures as the Figures band.
const figures = [
  ["50+", "Professionals"],
  ["4", "Cities across India"],
  ["50+", "Active clients across sectors"],
  ["2013", "Established"],
];

export default function StatCards({ className = "" }: { className?: string }) {
  return (
    <dl className={`grid grid-cols-2 gap-4 md:grid-cols-4 ${className}`.trim()}>
      {figures.map(([value, label], index) => (
        <div
          className="reveal rounded-card border border-white/10 bg-white/5 px-4 py-8 text-center sm:py-10"
          style={{ transitionDelay: `${index * 80}ms` }}
          key={label}
        >
          <dd className="text-4xl leading-none text-accent-light sm:text-[56px]">{value}</dd>
          <dt className="mt-3 text-sm text-muted-dark">{label}</dt>
        </div>
      ))}
    </dl>
  );
}
