import { createFileRoute } from "@tanstack/react-router";
import { Deck } from "@/components/deck/Deck";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Diwali Game Night" },
      { name: "description", content: "A festive full-screen party game deck for Diwali night." },
      { property: "og:title", content: "Diwali Game Night" },
      { property: "og:description", content: "A festive full-screen party game deck for Diwali night." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Deck,
});
