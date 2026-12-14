import { createFileRoute } from "@tanstack/react-router";
import { TourismPage } from "@/components/travel/TourismPage";

const title = "Tourism & Travel Services — AÝRATYN HYZMAT";
const description = "Your trusted travel partner in Turkmenistan. Turkish Airlines ticketing, local tours, international journeys and hotel reservations with Ayratyn Hyzmat.";

export const Route = createFileRoute("/travel")({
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
  component: TourismPage,
});
