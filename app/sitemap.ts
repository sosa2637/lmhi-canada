import type { MetadataRoute } from "next";
import { settings } from "@/lib/store";

export const dynamic = "force-dynamic";

const BASE_URL = "https://www.longlamarine.com";

const publicRoutes = [
  "a-propos",
  "direction",
  "maritime",
  "industrie-lourde",
  "signalisation",
  "securite",
  "remorquage",
  "main-doeuvre",
  "projets",
  "carrieres",
  "partenaires",
  "contact",
  "soumission",
  "confidentialite",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let customDivisions: string[] = [];

  try {
    customDivisions =
      (await settings()).divisions?.map(
        (division: { slug: string }) => division.slug,
      ) || [];
  } catch {
    // Les divisions personnalisées restent facultatives.
  }

  const routes = [...new Set([...publicRoutes, ...customDivisions])];
  const entries: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          fr: BASE_URL,
          en: `${BASE_URL}/en`,
          "x-default": BASE_URL,
        },
      },
    },
    {
      url: `${BASE_URL}/en`,
      changeFrequency: "weekly",
      priority: 1,
      alternates: {
        languages: {
          fr: BASE_URL,
          en: `${BASE_URL}/en`,
          "x-default": BASE_URL,
        },
      },
    },
  ];

  for (const route of routes) {
    const frenchUrl = `${BASE_URL}/${route}`;
    const englishUrl = `${BASE_URL}/en/${route}`;
    const languages = {
      fr: frenchUrl,
      en: englishUrl,
      "x-default": frenchUrl,
    };

    entries.push(
      {
        url: frenchUrl,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: { languages },
      },
      {
        url: englishUrl,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: { languages },
      },
    );
  }

  return entries;
}
