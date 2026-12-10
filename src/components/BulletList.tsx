// The small teal dot used for list points.
export const Dot = () => <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />;

export default function BulletList({ items, className = "space-y-2" }: { items: string[]; className?: string }) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-6">
          <Dot />
          {item}
        </li>
      ))}
    </ul>
  );
}
