import { HeadingBody } from "@/components/sanity/text-content/HeadingBody";
import Section from "@/components/sections/section/Section";
import ContactForm from "@/components/forms/contact-form/ContactForm";

export default function ContactPage() {
  return (
    <>
      <Section className="lg:pt-24 " top={false} bottom={false} background="background">
        <div className="max-w-3xl mr-auto ml-[unset] text-balanced">
          <HeadingBody
            heading="Marketing Services for Organizations in Guelph and Across Ontario"
            body="Our team works from our office in the historic Granary Building in the heart of downtown Guelph but serves businesses across Ontario. Tell us a bit about you, what you're looking for, or anything we should know before the call."
          />
        </div>
      </Section>

      <Section top={"right"} bottom={"left"}>
        <ContactForm />
      </Section>

      <Section top={false} bottom={false} background="background">
        <div className="flex flex-wrap gap-8">
          <div className="flex-1">
            <HeadingBody
              heading="Next Steps"
              body="We get in touch with a short call to confirm we're the right fit and agree on what's included."
            />
          </div>
          <div className="flex-1">
            <HeadingBody
              heading="Prefer to Talk?"
              body="Give us a call and we can start the conversation."
            />
          </div>
        </div>
      </Section>
    </>
  );
}
