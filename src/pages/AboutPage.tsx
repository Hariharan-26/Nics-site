import ContourBackground from "../ContourBackground.jsx";
import Button from "../components/Button";
import Card from "../components/Card";
import Figures from "../components/Figures";
import PersonCard from "../components/PersonCard";
import SectionLabel from "../components/SectionLabel";

// SAMPLE content until the client supplies the real text. The story uses only facts already on the site.
// No names, quotes or milestones are invented: placeholders say so.
// Photos: the hero uses /about/hero.jpg. Add "image: '/about/leader-1.jpg'" (and 2, 3) to a leader when the file exists.
const parts = [
  ["story", "Story"],
  ["vision", "Vision & Mission"],
  ["values", "Values & Differentiators"],
  ["journey", "Journey"],
  ["management", "Management"],
  ["team", "Team"],
] as const;

const story = [
  [
    "Who we are",
    "NI Consulting Services Private Limited is a multi-disciplinary company. Since 2013, one team has kept our clients' numbers accurate, their reports timely and their people systems compliant.",
  ],
  [
    "What we do",
    "We advise startups, run finance and people operations for growing companies, support big business decisions, handle tax, and automate routine reporting. For clients in Australia and New Zealand we also run a finance and accounting KPO.",
  ],
  [
    "How we work",
    "More than 50 professionals in Chennai, Bengaluru, Kochi and Hubballi work as one accountable team, with strong regulatory grounding and a practical, business-first approach.",
  ],
];

const values = [
  ["Accuracy", "Numbers that are right, checked and ready when you need them."],
  ["Accountability", "One team that owns the outcome from start to finish."],
  ["Clarity", "Plain reports and plain advice, without jargon."],
  ["Integrity", "Honest guidance, including when it is not what you hoped to hear."],
];

const differentiators = [
  "One accountable team across accounting, compliance, people and technology",
  "Strong regulatory grounding in Indian and foreign requirements",
  "A practical, business-first approach",
  "Technology that removes manual work",
  "Offices in Chennai, Bengaluru, Kochi and Hubballi",
];

const leaders = [
  { name: "Name to be added", role: "Role to be added", bio: "A short profile with qualifications and experience will be added here.", image: undefined },
  { name: "Name to be added", role: "Role to be added", bio: "A short profile with qualifications and experience will be added here.", image: undefined },
  { name: "Name to be added", role: "Role to be added", bio: "A short profile with qualifications and experience will be added here.", image: undefined },
];

const team = [
  ["Our team", "More than 50 professionals across four cities in finance, compliance, people operations and technology."],
  ["Network partners", "Specialists we work with for legal, valuation and other expertise beyond our core team."],
  ["Advisors", "Experienced advisors who guide how we serve clients and grow the firm."],
];

function Block({ id, label, title, children }: { id: string; label: string; title: string; children: React.ReactNode }) {
  return (
    <section id={`about-${id}`} className="reveal scroll-mt-32 border-t border-line py-14 first:border-t-0 sm:py-16">
      <div className="grid gap-6 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-14">
        <div>
          <SectionLabel>{label}</SectionLabel>
          <h2 className="mt-3 text-[30px] leading-9 tracking-[-0.5px]">{title}</h2>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

const Placeholder = ({ children }: { children: React.ReactNode }) => (
  <div className="rounded-card border border-dashed border-line bg-paper p-6 text-muted">{children}</div>
);

export default function AboutPage() {
  const jump = (id: string) =>
    document.getElementById(`about-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <>
      {/* Hero: dark, like the home page, with the header see-through above it. */}
      <section className="hero relative isolate -mt-20 overflow-hidden safe-x pb-40 pt-36 text-white sm:pt-[152px] lg:pb-48">
        <ContourBackground />
        <div className="mx-auto w-full max-w-[1520px]">
          <div className="reveal max-w-[820px]">
            <p className="eyebrow text-accent-light">About us</p>
            <h1 className="mt-[18px] text-[42px] leading-[1.04] tracking-[-0.02em] sm:text-[52px] sm:leading-[54px]">
              <span className="block">A company built on</span>{" "}
              <em className="block text-accent-light">one point of accountability</em>
            </h1>
            <p className="mt-6 max-w-[620px] text-lg leading-[1.4] tracking-[-0.36px] text-muted-dark sm:text-lead">
              Since 2013, we have helped businesses keep their numbers accurate, their reports timely
              and their people systems compliant.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="#contact">Get in touch</Button>
              <Button variant="dark" href="#services">
                Explore our services
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* A large photo overlaps the bottom edge of the hero. Replace /about/hero.jpg with a real team photo. */}
      <div className="relative z-[5] -mt-28 safe-x lg:-mt-40">
        <div className="mx-auto max-w-[1520px] overflow-hidden rounded-card">
          <img src="/about/hero.jpg" alt="" className="h-[260px] w-full object-cover object-[50%_32%] sm:h-[380px] lg:h-[500px]" />
        </div>
      </div>

      <div className="safe-x">
        <div className="mx-auto max-w-[1520px]">
          <nav aria-label="On this page" className="sticky top-20 z-10 -mx-5 mt-8 flex gap-2 overflow-x-auto bg-white px-5 py-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">
            {parts.map(([id, name]) => (
              <button
                key={id}
                type="button"
                onClick={() => jump(id)}
                className="shrink-0 cursor-pointer rounded-full border border-line px-4 py-2 text-sm hover:bg-tint"
              >
                {name}
              </button>
            ))}
          </nav>

          <Block id="story" label="Our story" title="Numbers you can rely on, since 2013">
            <div className="space-y-8">
              {story.map(([heading, text]) => (
                <div key={heading}>
                  <h3 className="text-xl">{heading}</h3>
                  <p className="mt-2 text-lead leading-[30px] text-muted">{text}</p>
                </div>
              ))}
            </div>
          </Block>
          <Figures className="[&>div]:border-b-0" />

          <Block id="vision" label="Vision & Mission" title="Where we are headed">
            <div className="grid gap-4 sm:grid-cols-2">
              <Card variant="paper" className="p-8">
                <h3 className="text-2xl">Vision</h3>
                <p className="mt-3 text-lg leading-7 text-muted">
                  To be the finance, compliance and people partner that growing businesses trust
                  first.
                </p>
              </Card>
              <Card variant="paper" className="p-8">
                <h3 className="text-2xl">Mission</h3>
                <p className="mt-3 text-lg leading-7 text-muted">
                  To take on the recurring work of finance and compliance, so leadership can focus
                  on running the business.
                </p>
              </Card>
            </div>
          </Block>

          <Block id="values" label="Values & Differentiators" title="How we work, and what sets us apart">
            <div className="grid gap-4 sm:grid-cols-2">
              {values.map(([name, text]) => (
                <Card key={name} className="p-6">
                  <h3 className="text-xl text-blue">{name}</h3>
                  <p className="mt-2 text-[15px] leading-6 text-muted">{text}</p>
                </Card>
              ))}
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {differentiators.map((item, index) => (
                <li key={item} className="rounded-card bg-paper p-6">
                  <span aria-hidden="true" className="text-sm font-medium text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-2 leading-6">{item}</p>
                </li>
              ))}
            </ul>
          </Block>

          <Block id="journey" label="Journey" title="Milestones along the way">
            <ol className="grid gap-4 sm:grid-cols-3">
              <li className="rounded-card border border-line p-6">
                <p className="text-[40px] leading-none text-blue">2013</p>
                <p className="mt-3 text-muted">NICS is established.</p>
              </li>
              <li>
                <Placeholder>Next milestone to be added.</Placeholder>
              </li>
              <li>
                <Placeholder>Next milestone to be added.</Placeholder>
              </li>
            </ol>
          </Block>

          <Block id="management" label="Management" title="The people who lead the firm">
            <div className="grid gap-6 sm:grid-cols-3">
              {leaders.map((person, index) => (
                <PersonCard key={index} {...person} />
              ))}
            </div>
          </Block>

          <Block id="team" label="Team" title="Our team, partners and advisors">
            <div className="grid gap-4 sm:grid-cols-3">
              {team.map(([name, text]) => (
                <Card key={name} className="p-6">
                  <h3 className="text-xl">{name}</h3>
                  <p className="mt-2 text-[15px] leading-6 text-muted">{text}</p>
                </Card>
              ))}
            </div>
          </Block>
        </div>
      </div>

      {/* Closing band: the same full-width band as the footer banner. */}
      <section className="contact-banner mt-16 bg-ink px-8 py-20 text-white lg:pr-14">
        <div className="reveal mx-auto flex w-full max-w-[1520px] flex-col items-start gap-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <h2 className="contact-heading w-full max-w-[577px] shrink-0 text-h2-sm leading-[1.15] tracking-[-0.64px] sm:text-h2 sm:leading-[46px]">
            <span>Work with us, or</span> <em className="text-accent-light">join us.</em>
          </h2>
          <div className="flex flex-wrap gap-4">
            <Button href="#contact">Get in touch</Button>
            <Button variant="dark" href="#/career">
              See careers
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
