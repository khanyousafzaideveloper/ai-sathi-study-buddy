import { createFileRoute } from "@tanstack/react-router";
import standaloneHtml from "../../index.html?raw";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI Sathi — Study Best Friend" },
      {
        name: "description",
        content: "A friendly Roman Urdu study helper for Pakistani students.",
      },
      { property: "og:title", content: "AI Sathi — Study Best Friend" },
      {
        property: "og:description",
        content: "A friendly Roman Urdu study helper for Pakistani students.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      aria-label="AI Sathi study helper"
      srcDoc={standaloneHtml}
      title="AI Sathi — Study Best Friend"
      style={{ border: 0, display: "block", height: "100vh", width: "100%" }}
    />
  );
}