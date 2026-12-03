import type { MetadataRoute } from "next";
const slugs = ["drenazh-uchastka", "drenazh-fundamenta", "livnevaya-kanalizaciya", "vodoponizhenie", "septiki-i-kolodcy", "krasnodar", "adygeya", "novorossiysk", "gelendzhik", "anapa", "krymsk", "temryuk"];
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...slugs].map((slug) => ({
    url: `https://xn--80ahdf7adgic.xn--p1ai/${slug}`,
    lastModified: new Date(),
    changeFrequency: slug === "" ? "weekly" : "monthly",
    priority: slug === "" ? 1 : 0.8,
  }));
}
