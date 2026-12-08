import settings from "@/data/settings.json";
import { getAbsoluteUrl } from "@/lib/seo";
import { parseYouTubeUrl } from "@/utils/youtube";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || settings.siteUrl).replace(/\/$/, "");

export function getOrganizationAndLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness", "ProfessionalService", "Photographer"],
        "@id": `${SITE_URL}/#organization`,
        name: settings.siteName,
        legalName: settings.legalName,
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          "@id": `${SITE_URL}/#logo`,
          url: `${SITE_URL}/icons/logo.svg`,
          contentUrl: `${SITE_URL}/icons/logo.svg`,
          caption: `${settings.siteName} Logo`,
        },
        image: `${SITE_URL}${settings.defaultOgImage}`,
        description: settings.description,
        telephone: settings.contact.phone,
        email: settings.contact.email,
        priceRange: settings.priceRange,
        foundingDate: String(settings.foundedYear),
        founder: {
          "@id": `${SITE_URL}/#founder`,
        },
        address: {
          "@type": "PostalAddress",
          ...settings.contact.address,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: settings.contact.geo.latitude,
          longitude: settings.contact.geo.longitude,
        },
        areaServed: settings.contact.serviceAreas.map((area) => ({
          "@type": "City",
          name: area,
        })),
        openingHoursSpecification: settings.contact.openingHours.map((oh) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: oh.dayOfWeek,
          opens: oh.opens,
          closes: oh.closes,
        })),
        sameAs: settings.founder.sameAs,
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: settings.aggregateRating.ratingValue,
          reviewCount: settings.aggregateRating.reviewCount,
          bestRating: settings.aggregateRating.bestRating,
          worstRating: settings.aggregateRating.worstRating,
        },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#founder`,
        name: settings.founder.name,
        jobTitle: settings.founder.jobTitle,
        description: settings.founder.bio,
        image: `${SITE_URL}${settings.founder.image}`,
        url: getAbsoluteUrl("/about"),
        worksFor: {
          "@id": `${SITE_URL}/#organization`,
        },
        sameAs: settings.founder.sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: settings.siteName,
        description: settings.description,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: settings.language,
      },
    ],
  };
}

export function getWebPageSchema({ title, description, path, type = "WebPage", lastUpdated = settings.lastUpdated }) {
  const url = getAbsoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: settings.language,
    dateModified: lastUpdated,
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    about: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function getBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: getAbsoluteUrl(item.href),
    })),
  };
}

export function getServiceSchema({ name, description, path, price, areaServed = settings.contact.serviceAreas, image }) {
  const url = getAbsoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType: name,
    description,
    url,
    image: image ? `${SITE_URL}${image}` : `${SITE_URL}${settings.defaultOgImage}`,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: areaServed.map((area) => ({
      "@type": "City",
      name: area,
    })),
    ...(price
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: settings.currency,
            price: String(price),
            availability: "https://schema.org/InStock",
            url,
          },
        }
      : {}),
  };
}

export function getFaqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function getImageObjectsSchema(images) {
  return {
    "@context": "https://schema.org",
    "@graph": images.map((img) => ({
      "@type": "ImageObject",
      contentUrl: `${SITE_URL}${img.src}`,
      name: img.title || img.alt,
      description: img.alt,
      width: img.width || 1200,
      height: img.height || 800,
      creator: {
        "@id": `${SITE_URL}/#founder`,
      },
      copyrightHolder: {
        "@id": `${SITE_URL}/#organization`,
      },
    })),
  };
}

export function getVideoObjectsSchema(videos) {
  return {
    "@context": "https://schema.org",
    "@graph": videos
      .map((video) => {
        const parsed = parseYouTubeUrl(video.youtubeUrl);
        if (!parsed) return null;
        return {
          "@type": "VideoObject",
          name: video.title,
          description: video.story,
          thumbnailUrl: `${SITE_URL}${video.posterImage}`,
          uploadDate: video.date,
          duration: video.duration,
          contentUrl: parsed.watchUrl,
          embedUrl: `https://www.youtube-nocookie.com/embed/${parsed.id}`,
          creator: {
            "@id": `${SITE_URL}/#founder`,
          },
          publisher: {
            "@id": `${SITE_URL}/#organization`,
          },
        };
      })
      .filter(Boolean),
  };
}

export function getReviewsSchema(testimonials) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#organization-reviews`,
    name: settings.siteName,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: settings.aggregateRating.ratingValue,
      reviewCount: settings.aggregateRating.reviewCount,
      bestRating: settings.aggregateRating.bestRating,
      worstRating: settings.aggregateRating.worstRating,
    },
    review: testimonials.map((rev) => ({
      "@type": "Review",
      author: {
        "@type": "Person",
        name: rev.author,
      },
      datePublished: rev.datePublished,
      reviewBody: rev.quote,
      reviewRating: {
        "@type": "Rating",
        ratingValue: String(rev.rating),
        bestRating: "5",
        worstRating: "1",
      },
    })),
  };
}

export function getBlogPostingSchema(post) {
  const url = getAbsoluteUrl(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": ["BlogPosting", "Article"],
    "@id": `${url}#article`,
    headline: post.title,
    description: post.excerpt,
    image: `${SITE_URL}${post.coverImage}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#founder`,
      name: post.author || settings.founder.name,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    keywords: post.keywords?.join(", "),
  };
}
