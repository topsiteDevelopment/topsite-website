import preview from "../../../.storybook/preview";
import { expect, fn, screen, type userEvent as UserEventApi, type within } from "storybook/test";
import { FORM_MESSAGES } from "@/lib/actions/formAction";
import ContactForm from "./ContactForm";

/**
 * Stories pass `action` so nothing reaches the real server action; each one
 * stubs the response that state needs.
 */
const meta = preview.meta({
  component: ContactForm,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: {
    privacyPolicyHref: "/privacy-policy",
    action: fn(async () => ({ ok: true as const, data: undefined, message: "Thanks!" })),
  },
  decorators: [
    (Story) => (
      // Cancels the -my-32 the form uses to overlap the sections around it.
      <div className="py-32">
        <Story />
      </div>
    ),
  ],
});

type UserEvent = ReturnType<typeof UserEventApi.setup>;

async function fillRequired(canvas: ReturnType<typeof within>, userEvent: UserEvent) {
  await userEvent.type(canvas.getByRole("textbox", { name: /Company Name/ }), "Acme Inc.");
  await userEvent.click(canvas.getByRole("button", { name: /Employees/ }));
  await userEvent.click(await screen.findByRole("option", { name: "11–50" }));
  await userEvent.click(canvas.getByRole("button", { name: /Annual Revenue/ }));
  await userEvent.click(await screen.findByRole("option", { name: "$1M–$5M" }));
  await userEvent.type(canvas.getByRole("textbox", { name: /Your Name/ }), "John Smith");
  await userEvent.type(canvas.getByRole("textbox", { name: /E-mail/ }), "johnsmith@acmeinc.com");
  await userEvent.type(canvas.getByRole("textbox", { name: /Phone Number/ }), "(123) 456-7890");
}

export const Empty = meta.story({});

export const ClientValidationErrors = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Submit" }));
    await expect(await canvas.findByText("Enter your company name")).toBeVisible();
    await expect(canvas.getByText("Select the number of employees")).toBeVisible();
    await expect(args.action).not.toHaveBeenCalled();
  },
});

export const Success = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await fillRequired(canvas, userEvent);
    await userEvent.click(canvas.getByRole("button", { name: "Submit" }));
    await expect(await canvas.findByRole("status")).toHaveTextContent("Thanks!");
    await expect(args.action).toHaveBeenCalledOnce();
  },
});

export const ServerFieldErrors = meta.story({
  args: {
    action: fn(async () => ({
      ok: false as const,
      message: FORM_MESSAGES.invalid,
      fieldErrors: { email: ["This email address is blocked"] },
    })),
  },
  play: async ({ canvas, userEvent }) => {
    await fillRequired(canvas, userEvent);
    await userEvent.click(canvas.getByRole("button", { name: "Submit" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent(FORM_MESSAGES.invalid);
    await expect(canvas.getByText("This email address is blocked")).toBeVisible();
  },
});

export const ServerUnavailable = meta.story({
  args: { action: fn(async () => Promise.reject(new TypeError("Failed to fetch"))) },
  play: async ({ canvas, userEvent }) => {
    await fillRequired(canvas, userEvent);
    await userEvent.click(canvas.getByRole("button", { name: "Submit" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent(FORM_MESSAGES.network);
  },
});
