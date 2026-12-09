import Button from "../components/Button";
import Card from "../components/Card";
import PageIntro from "./PageIntro";

// SAMPLE content until the client supplies the real text and any open positions.
const reasons = [
  ["Learn on real work", "Work across accounting, compliance, people and technology from your first month."],
  ["Work as one team", "Four offices, one team, and clear ownership of what you deliver."],
  ["Grow with the firm", "Take on more responsibility as the firm and its clients grow."],
];

export default function CareerPage() {
  return (
    <>
      <PageIntro label="Career" title="Build your career with" accent="an accountable team">
        We are always glad to hear from capable people who care about getting the numbers right.
      </PageIntro>
      <div className="safe-x py-16 sm:py-20">
        <div className="mx-auto max-w-[1520px]">
          <h2 className="text-[30px] leading-9 tracking-[-0.5px]">Why work with us</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {reasons.map(([name, text]) => (
              <Card key={name} className="reveal p-6">
                <h3 className="text-xl">{name}</h3>
                <p className="mt-2 text-[15px] leading-6 text-muted">{text}</p>
              </Card>
            ))}
          </div>

          <h2 className="mt-20 text-[30px] leading-9 tracking-[-0.5px]">Open positions</h2>
          <div className="mt-8 rounded-card border border-dashed border-line bg-paper p-8">
            <p className="max-w-[560px] text-lg leading-7 text-muted">
              There are no openings listed right now. Send us your profile and tell us which team
              you would like to join, and we will be in touch when a suitable role opens.
            </p>
            <div className="mt-6">
              <Button variant="dark" href="mailto:hello@nics.co.in">
                Send your profile
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
