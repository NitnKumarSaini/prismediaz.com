import settings from "@/data/settings.json";

export const dynamic = "force-static";

export default function manifest() {
  return {
    name: `${settings.siteName} — ${settings.tagline}`,
    short_name: "Karan Studios",
    description: settings.description,
    start_url: "/",
    display: "standalone",
    background_color: "#faf8f5",
    theme_color: "#171412",
    icons: [
      {
        src: "/favicon/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
