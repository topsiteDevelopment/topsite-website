import { defineEnableDraftMode } from "next-sanity/draft-mode";
import { client } from "@/sanity/client";
import { token } from "@/sanity/token";

// Presentation calls this with a one-time secret; it validates it, sets the
// draft-mode cookie and redirects to the requested page.
export const { GET } = defineEnableDraftMode({
  client: client.withConfig({ token }),
});
