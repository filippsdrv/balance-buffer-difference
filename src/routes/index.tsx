import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Мои финансы — распределение дохода" },
      {
        name: "description",
        content: "Персональная финансовая система: буфер, счета, распределение дохода и цели.",
      },
      { property: "og:title", content: "Мои финансы — распределение дохода" },
      {
        property: "og:description",
        content: "Персональная финансовая система: буфер, счета, распределение дохода и цели.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/app.html"
      title="Мои финансы — распределение дохода"
      className="block h-dvh w-screen border-0"
    />
  );
}
