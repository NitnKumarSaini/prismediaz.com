import settings from "@/data/settings.json";
import services from "@/data/services.json";
import locations from "@/data/locations.json";
import blogs from "@/data/blogs.json";

export const dynamic = "force-static";

export default function sitemap() {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || settings.siteUrl).replace(/\/$/, "");
  const lastMod = new Date(settings.lastUpdated);

  const staticRoutes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/about/", priority: 0.85, changeFrequency: "monthly" },
    { path: "/services/", priority: 0.9, changeFrequency: "weekly" },
    { path: "/portfolio/", priority: 0.9, changeFrequency: "weekly" },
    { path: "/gallery/", priority: 0.85, changeFrequency: "weekly" },
    { path: "/packages/", priority: 0.9, changeFrequency: "monthly" },
    { path: "/testimonials/", priority: 0.8, changeFrequency: "monthly" },
    { path: "/faq/", priority: 0.8, changeFrequency: "monthly" },
    { path: "/blog/", priority: 0.85, changeFrequency: "weekly" },
    { path: "/contact/", priority: 0.85, changeFrequency: "monthly" },
    { path: "/privacy-policy/", priority: 0.3, changeFrequency: "yearly" },
    { path: "/terms/", priority: 0.3, changeFrequency: "yearly" },
  ].map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified: lastMod,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const serviceRoutes = services.map((service) => ({
    url: `${siteUrl}/services/${service.slug}/`,
    lastModified: new Date(service.seo?.lastUpdated || settings.lastUpdated),
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const locationRoutes = locations.map((loc) => ({
    url: `${siteUrl}/${loc.slug}/`,
    lastModified: new Date(loc.seo?.lastUpdated || settings.lastUpdated),
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const blogRoutes = blogs.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}/`,
    lastModified: new Date(post.updatedAt || post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes, ...locationRoutes, ...blogRoutes];
}
