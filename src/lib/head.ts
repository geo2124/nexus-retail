export const meta = (title: string, description: string) => ({
  meta: [
    { title: `${title} · Vescio Nexus` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} · Vescio Nexus` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ],
});
