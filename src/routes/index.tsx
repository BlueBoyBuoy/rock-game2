import { createFileRoute, ClientOnly } from "@tanstack/react-router";
import { Home } from "@/game/Home";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rock & Mineral ID — Specimen Identification Game" },
      {
        name: "description",
        content: "Identify rocks and minerals from clues, hints and field tests in normal, hard and detective modes.",
      },
      { property: "og:title", content: "Rock & Mineral ID — Specimen Identification Game" },
      {
        property: "og:description",
        content: "Identify rocks and minerals from clues, hints and field tests in normal, hard and detective modes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// Rounds are shuffled randomly, so render only in the browser to avoid hydration mismatches.
function Index() {
  return (
    <ClientOnly fallback={<main className="min-h-screen bg-background" />}>
      <Home />
    </ClientOnly>
  );
}
