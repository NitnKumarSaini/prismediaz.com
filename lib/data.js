import settings from "@/data/settings.json";
import services from "@/data/services.json";
import locations from "@/data/locations.json";
import portfolio from "@/data/portfolio.json";
import videos from "@/data/videos.json";
import packagesData from "@/data/packages.json";
import testimonials from "@/data/testimonials.json";
import faqCategories from "@/data/faq.json";
import blogs from "@/data/blogs.json";

export function getSettings() {
  return settings;
}

export function getServices() {
  return services;
}

export function getServiceBySlug(slug) {
  return services.find((item) => item.slug === slug) || null;
}

export function getLocations() {
  return locations;
}

export function getLocationBySlug(slug) {
  return locations.find((item) => item.slug === slug) || null;
}

export function getPortfolio(category = null) {
  if (!category || category === "All") return portfolio;
  return portfolio.filter((item) => item.category === category);
}

export function getFeaturedPortfolio() {
  return portfolio.filter((item) => item.featured);
}

export function getVideos(category = null) {
  if (!category || category === "All") return videos;
  return videos.filter((item) => item.category === category);
}

export function getPackages() {
  return packagesData;
}

export function getTestimonials() {
  return testimonials;
}

export function getFaqCategories() {
  return faqCategories;
}

export function getAllFlattenedFaqs() {
  return faqCategories.flatMap((group) => group.items);
}

export function getBlogs() {
  return blogs;
}

export function getBlogBySlug(slug) {
  return blogs.find((post) => post.slug === slug) || null;
}
