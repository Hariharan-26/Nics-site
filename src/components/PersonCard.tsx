// A leadership profile: photo (or a plain silhouette until there is one), name, role and a short bio.
export default function PersonCard({
  name,
  role,
  bio,
  image,
}: {
  name: string;
  role: string;
  bio: string;
  image?: string;
}) {
  return (
    <article className="reveal">
      <div className="aspect-[4/5] overflow-hidden rounded-card bg-tint">
        {image ? (
          <img src={image} alt={name} className="h-full w-full object-cover" />
        ) : (
          <svg aria-hidden="true" viewBox="0 0 100 125" className="h-full w-full text-accent/30">
            <circle cx="50" cy="46" r="18" fill="currentColor" />
            <path d="M14 125c0-26 16-42 36-42s36 16 36 42z" fill="currentColor" />
          </svg>
        )}
      </div>
      <h3 className="mt-4 text-xl">{name}</h3>
      <p className="mt-1 text-sm font-medium text-accent">{role}</p>
      <p className="mt-3 text-[15px] leading-6 text-muted">{bio}</p>
    </article>
  );
}
