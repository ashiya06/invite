import { createFileRoute } from "@tanstack/react-router";

import { Newspaper } from "@/components/newspaper/Newspaper";
import { formatDate } from "@/components/newspaper/language";
import { translations, wedding } from "@/config/wedding";

const title = `${translations.en.masthead} — ${wedding.bride.firstName} & ${wedding.groom.firstName} · Wedding Invitation`;
const description = `You are cordially invited to the wedding of ${wedding.bride.fullName} and ${wedding.groom.fullName} on ${formatDate(wedding.date, translations.en, "full")} at ${wedding.venue.name.en}.`;

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Newspaper,
});
