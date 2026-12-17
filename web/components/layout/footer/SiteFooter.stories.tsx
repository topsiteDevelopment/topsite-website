import preview from "../../../.storybook/preview";
import { expect } from "storybook/test";
import { sampleImage } from "../../sanity/page-builder/fixtures";
import { footerFixture, settingsFixture } from "../fixtures";
import { SiteFooter } from "./SiteFooter";

const meta = preview.meta({
  component: SiteFooter,
  parameters: { layout: "fullscreen" },
  // A fixed year, so visual snapshots don't change every January.
  args: { settings: settingsFixture, menu: footerFixture, year: 2026 },
});

export default meta;

// Everything filled in: logo, contact info, footer menu and sub menu.
export const Default = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Contact Info" })).toBeVisible();
    await expect(canvas.getByText("Guelph, ON N1H 3N4")).toBeVisible();
    await expect(canvas.getByRole("link", { name: "519-837-3878" })).toHaveAttribute(
      "href",
      "tel:5198373878",
    );
    const services = canvas.getByRole("navigation", { name: "Marketing Services" });
    await expect(services).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Google Ads" })).toHaveAttribute(
      "href",
      "/services/google-ads",
    );
    await expect(canvas.getByRole("link", { name: "Privacy Policy" })).toHaveAttribute(
      "href",
      "/privacy-policy",
    );
    await expect(
      canvas.getByText("Copyright © 2026 Topsite Development. All Rights Reserved."),
    ).toBeVisible();
  },
});

// The secondary logo shows in place of the site name.
export const WithSecondaryLogo = meta.story({
  args: {
    settings: {
      ...settingsFixture,
      secondaryLogo: { ...sampleImage, alt: "Topsite" },
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "Topsite" })).toBeVisible();
  },
});

// No secondary logo: the main site logo is used instead.
export const FallsBackToSiteLogo = meta.story({
  args: {
    settings: { ...settingsFixture, logo: { ...sampleImage, alt: "Topsite logo" } },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("img", { name: "Topsite logo" })).toBeVisible();
  },
});

// An email address shows under the phone number, as a mailto link.
export const WithEmail = meta.story({
  args: {
    settings: {
      ...settingsFixture,
      contactInfo: { ...settingsFixture.contactInfo!, email: "hello@topsite.ca" },
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "hello@topsite.ca" })).toHaveAttribute(
      "href",
      "mailto:hello@topsite.ca",
    );
  },
});

// Only a phone number: no address block, and no stray commas.
export const PhoneOnly = meta.story({
  args: {
    settings: {
      ...settingsFixture,
      contactInfo: {
        name: null,
        streetAddress: null,
        city: null,
        province: null,
        postalCode: null,
        phone: "519-837-3878",
        email: null,
      },
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "519-837-3878" })).toBeVisible();
    await expect(canvas.queryByText(/Guelph/)).not.toBeInTheDocument();
  },
});

// Links whose page was deleted (href null) are left out.
export const MissingPages = meta.story({
  args: {
    menu: {
      menu: {
        label: "Marketing Services",
        links: [
          { _key: "gone", _type: "navLink", label: "Old service", href: null },
          { _key: "seo", _type: "navLink", label: "SEO", href: "/services/seo" },
        ],
      },
      subMenu: [{ _key: "gone", _type: "navLink", label: "Old page", href: null }],
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByText("Old service")).not.toBeInTheDocument();
    await expect(canvas.queryByText("Old page")).not.toBeInTheDocument();
    await expect(canvas.getByRole("link", { name: "SEO" })).toBeVisible();
  },
});

// Before the Menus document exists: logo, contact info and copyright only.
export const NoMenu = meta.story({
  args: { menu: null },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("navigation")).not.toBeInTheDocument();
    await expect(canvas.getByRole("heading", { name: "Contact Info" })).toBeVisible();
  },
});

// Before Site settings has contact info or a legal name: the copyright uses the site title.
export const NoContactInfo = meta.story({
  args: { settings: { ...settingsFixture, contactInfo: null, legalName: null } },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("heading", { name: "Contact Info" })).not.toBeInTheDocument();
    await expect(canvas.getByText("Copyright © 2026 Topsite. All Rights Reserved.")).toBeVisible();
  },
});
