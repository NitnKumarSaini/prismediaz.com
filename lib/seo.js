import settings from "@/data/settings.json";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || settings.siteUrl).replace(/\/$/, "");

export function getAbsoluteUrl(path = "/") {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (normalized === "/") return `${SITE_URL}/`;
  return normalized.endsWith("/") ? `${SITE_URL}${normalized}` : `${SITE_URL}${normalized}/`;
}

export function buildMetadata({
  title,
  description,
  path = "/",
  image = settings.defaultOgImage,
  type = "website",
  keywords = [],
  publishedTime,
  modifiedTime,
  noindex = false,
}) {
  const canonicalUrl = getAbsoluteUrl(path);
  const absoluteImage = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return {
    title,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    authors: [{ name: settings.founder.name, url: getAbsoluteUrl("/about") }],
    creator: settings.founder.name,
    publisher: settings.siteName,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noindex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: settings.siteName,
      locale: settings.locale,
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: absoluteImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteImage],
    },
  };
}
