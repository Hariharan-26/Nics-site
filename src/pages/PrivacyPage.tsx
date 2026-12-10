import SectionHeading from "../components/SectionHeading";
import PageIntro from "./PageIntro";

// SAMPLE DRAFT. This text must be reviewed by NICS (and ideally a lawyer) before launch.
const sections = [
  ["What we collect", "When you write to us through the contact form or by email, we receive the details you give: your name, email address, phone number, company and message.", "collect"],
  ["How we use it", "We use these details only to reply to your enquiry and to follow up on it. We do not sell them.", "use it"],
  ["Who sees it", "Your message is read by the NICS team that handles the topic you chose. We share it with others only when the law requires it, or with your agreement.", "sees it"],
  ["How long we keep it", "We keep enquiry emails for as long as they are needed to deal with your request and our records, and then delete them.", "keep it"],
  ["Your rights", "Under India's Digital Personal Data Protection Act you may ask what data we hold about you, ask us to correct or erase it, and withdraw your consent.", "rights"],
  ["Contact us", "To use any of these rights, or to ask a question about this policy, write to hello@nics.co.in.", "Contact us"],
];

export default function PrivacyPage() {
  return (
    <>
      <PageIntro label="Privacy policy" title="How we handle" accent="your details">
        This page explains what happens to the information you send us.
      </PageIntro>
      <div className="safe-x py-14 sm:py-16">
        <div className="mx-auto max-w-[760px]">
          <p className="rounded-card border border-dashed border-line bg-paper p-6 text-muted">
            Draft text. To be reviewed and confirmed by NICS before launch.
          </p>
          {sections.map(([heading, text, accent]) => (
            <section key={heading} className="reveal mt-10">
              <SectionHeading>
                {heading.slice(0, heading.length - accent.length)}
                <em className="text-accent">{accent}</em>
              </SectionHeading>
              <p className="mt-3 text-lg leading-7 text-muted">{text}</p>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
