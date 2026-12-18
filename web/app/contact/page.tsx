import type { Metadata } from "next";
import { stegaClean } from "@sanity/client/stega";
import { buildMetadata } from "@/sanity/metadata";
import { renderWithDraftMode } from "@/sanity/draft";
import {
  cachedSanity,
  getDynamicFetchOptions,
  sanityFetchMetadata,
  type DynamicFetchOptions,
} from "@/sanity/live";
import { CONTACT_PAGE_QUERY } from "@/sanity/queries";
import ContactForm from "@/components/forms/contact-form/ContactForm";
import { SanityHeadingBody } from "@/components/sanity/text-content/SanityHeadingBody";
import Section from "@/components/sections/section/Section";
import { Link } from "@/components/ui/link/Link";

export async function generateMetadata(): Promise<Metadata> {
  const { perspective } = await getDynamicFetchOptions();
  const { data } = await sanityFetchMetadata({ query: CONTACT_PAGE_QUERY, perspective });
  return buildMetadata(data?.seo);
}

export default function ContactPage() {
  return renderWithDraftMode((options) => <ContactContent {...options} />);
}

/** "519-837-3878" or "(519) 837-3878" → "tel:+15198373878". North American numbers. */
function telHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return `tel:+${digits.length === 10 ? `1${digits}` : digits}`;
}

/**
 * The contact page: a fixed layout fed by the `contactPage` singleton. The form
 * always renders, so the page works before the document exists; the text around
 * it is left out until it's written.
 */
async function ContactContent(options: DynamicFetchOptions) {
  const { data } = await cachedSanity({ query: CONTACT_PAGE_QUERY, ...options });
  const { intro, nextSteps, talk, phone, privacyPolicyHref } = data ?? {};

  return (
    <main>
      {intro?.heading && (
        <Section top={false} bottom={false} background="background" className="lg:pt-24">
          <div className="max-w-3xl text-balance">
            <SanityHeadingBody content={intro} headingLevel={1} />
          </div>
        </Section>
      )}

      {/* The form card overlaps the navy band's curves (its negative margins). */}
      <Section top="right" bottom="left">
        {/* Stega markers would corrupt the URL. */}
        <ContactForm privacyPolicyHref={stegaClean(privacyPolicyHref) ?? undefined} />
      </Section>

      {(nextSteps?.heading || talk?.heading) && (
        <Section top={false} bottom={false} background="background" className="lg:py-24">
          <div className="grid gap-12 md:grid-cols-2 md:gap-10">
            {nextSteps?.heading && <SanityHeadingBody content={nextSteps} />}
            {talk?.heading && (
              <SanityHeadingBody content={talk}>
                {phone && (
                  <Link href={telHref(stegaClean(phone))} className="text-xl font-semibold">
                    {phone}
                  </Link>
                )}
              </SanityHeadingBody>
            )}
          </div>
        </Section>
      )}
    </main>
  );
}
