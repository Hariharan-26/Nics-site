import { useState } from "react";
import BulletList from "../components/BulletList";
import Button from "../components/Button";
import Card from "../components/Card";
import FormField from "../components/FormField";
import Section from "../components/Section";
import SectionHeading from "../components/SectionHeading";
import { roles } from "../roles";
import PageIntro from "./PageIntro";

// The site has no server, so the form opens the visitor's email app with the application filled in.
// A CV cannot be attached by a web page this way, so the form asks for a link and the email asks the visitor to attach it.
// Replace this with a form service that takes uploads when one is chosen (see HANDOFF.md).
const EMAIL = "hello@nics.co.in";

const toForm = () => document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" });

export default function RolePage({ id }: { id: string }) {
  const role = roles.find((item) => item.id === id);
  const [sent, setSent] = useState(false);

  if (!role) {
    return (
      <PageIntro label="Career" title="That role" accent="is not open">
        <a className="border-b border-current pb-0.5 font-medium text-accent" href="#/career">
          See all open roles
        </a>
      </PageIntro>
    );
  }

  const words = role.title.split(" ");
  const split = Math.max(words.length - 2, 1);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const body = [
      `Role: ${role.title} (${role.location})`,
      `Name: ${get("name")}`,
      `Email: ${get("email")}`,
      `Phone: ${get("phone")}`,
      `Current city: ${get("city") || "-"}`,
      `Years of experience: ${get("experience") || "-"}`,
      `Notice period: ${get("notice") || "-"}`,
      `CV or LinkedIn link: ${get("link") || "-"}`,
      "",
      get("note") || "(no cover note)",
      "",
      "(Please attach your CV to this email before sending.)",
    ].join("\n");
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Application: ${role.title}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <>
      <PageIntro
        label={role.team}
        title={words.slice(0, split).join(" ")}
        accent={words.slice(split).join(" ")}
        actions={
          <>
            <Button variant="dark" href="#apply" onClick={toForm}>
              Apply now
            </Button>
            <Button variant="outline" href="#/career">
              All open roles
            </Button>
          </>
        }
      >
        {role.summary}
      </PageIntro>

      <div className="border-b border-line bg-white safe-x">
        <dl className="mx-auto grid max-w-[1520px] grid-cols-2 gap-x-6 gap-y-4 py-5 sm:grid-cols-4">
          {[
            ["Team", role.team],
            ["Location", role.location],
            ["Type", role.type],
            ["Experience", role.experience],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="mt-0.5 font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Section>
        <div className="reveal grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <SectionHeading label="About the role">
              The <em className="text-accent">role</em>
            </SectionHeading>
            <p className="mt-5 text-lg leading-[1.5] text-muted">{role.about}</p>
          </div>
          <div className="space-y-10">
            <div>
              <h3 className="text-[24px] leading-8 sm:text-[32px] sm:leading-10">What you will do</h3>
              <BulletList items={role.doing} className="mt-5 space-y-3 text-lg" />
            </div>
            <div>
              <h3 className="text-[24px] leading-8 sm:text-[32px] sm:leading-10">What we look for</h3>
              <BulletList items={role.looking} className="mt-5 space-y-3 text-lg" />
            </div>
          </div>
        </div>
      </Section>

      <Section id="apply" bg="bg-paper" className="scroll-mt-20">
        <div className="reveal grid gap-10 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-14">
          <div>
            <SectionHeading label="Apply">
              Apply for <em className="text-accent">this role</em>
            </SectionHeading>
            <p className="mt-5 text-lg leading-[1.5] text-muted">
              Fill in your details and submit. Your email app opens with the application ready, addressed to the NICS team. Attach your CV
              to that email before you send it.
            </p>
          </div>
          <Card className="p-6 sm:p-8">
            <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
              <FormField label="Full name" name="name" required autoComplete="name" />
              <FormField label="Email" name="email" type="email" required autoComplete="email" />
              <FormField label="Phone" name="phone" type="tel" required autoComplete="tel" />
              <FormField label="Current city" name="city" autoComplete="address-level2" />
              <FormField label="Years of experience" name="experience" />
              <FormField label="Notice period" name="notice" />
              <div className="sm:col-span-2">
                <FormField label="Link to your CV or LinkedIn profile" name="link" type="url" />
              </div>
              <div className="sm:col-span-2">
                <FormField label="Why this role? (optional)" name="note" as="textarea" />
              </div>
              <div className="sm:col-span-2">
                <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-muted">
                  <input type="checkbox" name="consent" required className="mt-1 h-5 w-5 shrink-0 accent-[#067282]" />
                  <span>
                    I agree that NICS may use these details to consider my application, as described in the{" "}
                    <a className="font-medium text-accent underline underline-offset-4" href="#/privacy">
                      privacy policy
                    </a>
                    .
                  </span>
                </label>
              </div>
              <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                <button type="submit" className="cta cta-dark cursor-pointer">
                  <span>Submit application</span>
                </button>
                <p role="status" aria-live="polite" className="text-sm text-muted">
                  {sent && `Your email app should open with the application ready. Attach your CV and send it. If it does not open, write to ${EMAIL}.`}
                </p>
              </div>
            </form>
          </Card>
        </div>
      </Section>
    </>
  );
}
