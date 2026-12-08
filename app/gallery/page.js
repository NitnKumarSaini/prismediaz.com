import { buildMetadata } from "@/lib/seo";
import { getPortfolio, getVideos } from "@/lib/data";
import { getWebPageSchema, getImageObjectsSchema, getVideoObjectsSchema } from "@/schemas/jsonLd";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import CtaBannerSection from "@/components/sections/CtaBannerSection";

export const metadata = buildMetadata({
  title: "Photography & Cinema Gallery — Wedding Photos & YouTube Films",
  description:
    "Browse high-resolution photography and 4K YouTube wedding & pre-wedding films across Haridwar, Rishikesh, and Dehradun with interactive lightbox viewing.",
  path: "/gallery",
  keywords: [
    "photography gallery",
    "wedding photos haridwar",
    "wedding cinema youtube",
    "pre wedding films rishikesh",
  ],
});

export default function GalleryPage() {
  const items = getPortfolio();
  const videos = getVideos();

  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: metadata.title,
          description: metadata.description,
          path: "/gallery",
          type: "ImageGallery",
        })}
      />
      <JsonLd
        data={getImageObjectsSchema(
          items.map((item) => ({
            src: item.coverImage,
            alt: item.coverAlt,
            title: item.title,
            width: item.width,
            height: item.height,
          }))
        )}
      />
      <JsonLd data={getVideoObjectsSchema(videos)} />

      <div className="py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Gallery", href: "/gallery/" },
            ]}
          />

          <header className="mb-10 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Visual & Cinema Archive
            </p>
            <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-ink sm:text-5xl">
              Photography & Film Gallery
            </h1>
            <p className="mt-4 text-base text-ink-muted sm:text-lg">
              Filter by photos or YouTube films and category. Videos load only when clicked so the gallery remains instant on mobile and desktop.
            </p>
          </header>

          <GalleryGrid items={items} videos={videos} />
        </div>
      </div>

      <CtaBannerSection />
    </>
  );
}
