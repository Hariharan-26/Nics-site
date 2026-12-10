import { useState } from "react";
import Card from "../components/Card";
import FormField from "../components/FormField";
import Select from "../components/Select";
import OfficeCards from "../components/OfficeCards";
import SectionHeading from "../components/SectionHeading";
import PageIntro from "./PageIntro";
import { services } from "../services";

// The site has no server, so the form opens the visitor's email app with the message filled in.
// Replace this with a form service when one is chosen (see HANDOFF.md).
const EMAIL = "hello@nics.co.in";
const topics = [...services.map((service) => service.name), "Career", "Something else"];

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const body = [
      `Name: ${get("name")}`,
      `Email: ${get("email")}`,
      `Phone: ${get("phone") || "-"}`,
      `Company: ${get("company") || "-"}`,
      `Topic: ${get("topic")}`,
      "",
      get("message"),
    ].join("\n");
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Website enquiry: ${get("topic")}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <>
      <PageIntro label="Contact" title="Let's talk about your" accent="numbers and people">
        Tell us what you need help with, and the right team will get back to you.
      </PageIntro>

      <div className="safe-x py-14 sm:py-16">
        <div className="mx-auto grid max-w-[1520px] gap-12 lg:grid-cols-[380px_minmax(0,1fr)] lg:gap-14">
          <div className="reveal">
            <SectionHeading>
              Reach us <em className="text-accent">directly</em>
            </SectionHeading>
            <dl className="mt-6 space-y-5">
              <div>
                <dt className="text-sm text-muted">Email</dt>
                <dd className="mt-1">
                  <a className="font-medium text-accent underline-offset-4 hover:underline" href={`mailto:${EMAIL}`}>
                    {EMAIL}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted">Phone</dt>
                <dd className="mt-1 text-muted">Phone number to be added</dd>
              </div>
            </dl>
          </div>

          <Card className="reveal p-6 sm:p-8">
            <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
              <FormField label="Name" name="name" required autoComplete="name" />
              <FormField label="Email" name="email" type="email" required autoComplete="email" />
              <FormField label="Phone" name="phone" type="tel" autoComplete="tel" />
              <FormField label="Company" name="company" autoComplete="organization" />
              <div className="sm:col-span-2">
                <Select label="What do you need help with?" name="topic" options={topics} placeholder="Choose a topic" required />
              </div>
              <div className="sm:col-span-2">
                <FormField label="Message" name="message" as="textarea" required />
              </div>
              <div className="sm:col-span-2">
                <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-muted">
                  <input type="checkbox" name="consent" required className="mt-1 h-5 w-5 shrink-0 accent-[#067282]" />
                  <span>
                    I agree that NICS may use these details to reply to my enquiry, as described in the{" "}
                    <a className="font-medium text-accent underline underline-offset-4" href="#/privacy">
                      privacy policy
                    </a>
                    .
                  </span>
                </label>
              </div>
              <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
                <button type="submit" className="cta cta-dark cursor-pointer">
                  <span>Send message</span>
                </button>
                <p role="status" aria-live="polite" className="text-sm text-muted">
                  {sent && `Your email app should open with the message ready. If it does not, write to ${EMAIL}.`}
                </p>
              </div>
            </form>
          </Card>
        </div>

        <div className="mx-auto mt-20 max-w-[1520px]">
          <SectionHeading>
            Our <em className="text-accent">branches</em>
          </SectionHeading>
          <div className="mt-8">
            <OfficeCards />
          </div>
        </div>
      </div>
    </>
  );
}
