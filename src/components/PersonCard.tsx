import { useId, useState } from "react";

// A leadership profile: photo (or a plain silhouette until there is one), social icons, name, role and a short bio.
// The photo is 292 x 432.58 px. Hovering it (or focusing it with the keyboard) shows "Show more"; clicking opens the bio.
// Social icons are plain grey placeholders until a URL is given in `links`.
type Links = { linkedin?: string; x?: string; email?: string };

const icons = {
  linkedin: {
    label: "LinkedIn",
    path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.82-1.95 3.74-1.95 4 0 4.75 2.5 4.75 5.75V21h-4v-5.1c0-1.2-.02-2.8-1.75-2.8-1.75 0-2.02 1.35-2.02 2.7V21h-4V9.75Z",
  },
  x: {
    label: "X",
    path: "M17.75 3h3.1l-6.77 7.74L22 21h-6.24l-4.9-6.4L5.27 21H2.17l7.24-8.28L1.75 3h6.4l4.43 5.85L17.75 3Zm-1.09 16.15h1.72L7.17 4.76H5.33l11.33 14.39Z",
  },
  email: {
    label: "Email",
    path: "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1.4 2 7.6 5.4L19.6 7H4.4Zm15.6 1.9-8 5.7-8-5.7V17h16V8.9Z",
  },
} as const;

export default function PersonCard({
  name,
  role,
  bio,
  image,
  links = {},
}: {
  name: string;
  role: string;
  bio: string;
  image?: string;
  links?: Links;
}) {
  const [open, setOpen] = useState(false);
  const bioId = useId();

  return (
    <article className="reveal w-full max-w-[292px]">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={bioId}
        className="group relative block h-[clamp(240px,calc(100svh-340px),432.58px)] w-full cursor-pointer overflow-hidden rounded-card bg-tint text-left"
      >
        {image ? (
          <img src={image} alt={name} className="h-full w-full object-cover" />
        ) : (
          <svg aria-hidden="true" viewBox="0 0 100 148" preserveAspectRatio="xMidYMax slice" className="h-full w-full text-accent/30">
            <circle cx="50" cy="56" r="20" fill="currentColor" />
            <path d="M12 148c0-32 17-52 38-52s38 20 38 52z" fill="currentColor" />
          </svg>
        )}
        <span className="absolute inset-x-0 bottom-0 flex flex-col items-center bg-gradient-to-t from-ink/85 via-ink/55 to-transparent px-4 pb-5 pt-24 text-center">
          <span className="font-['IBM_Plex_Serif:Italic',Georgia,serif] text-2xl leading-8 text-white">{name}</span>
          <span className="mt-1 text-sm font-medium text-white/80">{role}</span>
          <span className="max-h-0 overflow-hidden opacity-0 transition-all duration-300 group-hover:mt-4 group-hover:max-h-12 group-hover:opacity-100 group-focus-visible:mt-4 group-focus-visible:max-h-12 group-focus-visible:opacity-100 motion-reduce:transition-none [@media(hover:none)]:mt-4 [@media(hover:none)]:max-h-12 [@media(hover:none)]:opacity-100">
            <span className="block rounded-full bg-white px-5 py-2 text-sm font-medium text-ink">{open ? "Show less" : "Show more"}</span>
          </span>
        </span>
      </button>

      <ul className="mt-4 flex gap-2" aria-label={`${name}: social links`}>
        {(Object.keys(icons) as (keyof Links)[]).map((key) => {
          const { label, path } = icons[key];
          const url = links[key];
          const svg = (
            <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d={path} />
            </svg>
          );
          return (
            <li key={key}>
              {url ? (
                <a href={url} target={key === "email" ? undefined : "_blank"} rel="noreferrer" aria-label={`${name} on ${label}`} className="flex size-10 items-center justify-center rounded-full border border-line text-ink hover:border-accent hover:text-accent">
                  {svg}
                </a>
              ) : (
                <span title={`${label} link to be added`} className="flex size-10 items-center justify-center rounded-full border border-line text-muted/50">
                  <span className="sr-only">{label} link to be added</span>
                  {svg}
                </span>
              )}
            </li>
          );
        })}
      </ul>

      <div id={bioId} className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <p className="pt-3 text-[15px] leading-6 text-muted">{bio}</p>
        </div>
      </div>
    </article>
  );
}
