import type { Metadata } from "next";
import Site from "@/components/site";

export const metadata: Metadata = {
  title: "LMHI Canada | Soudage industriel et services maritimes",
  description:
    "Entreprise basée à Québec, spécialisée en soudage industriel, fabrication métallique, maintenance et services maritimes pour des projets partout au Canada.",
  alternates: {
    canonical: "https://www.longlamarine.com/",
    languages: {
      fr: "https://www.longlamarine.com/",
      en: "https://www.longlamarine.com/en",
      "x-default": "https://www.longlamarine.com/",
    },
  },
  openGraph: {
    title: "LMHI Canada | Soudage industriel et services maritimes",
    description:
      "Soudage industriel, fabrication métallique, maintenance et services maritimes partout au Canada.",
    url: "https://www.longlamarine.com/",
    siteName: "LMHI Canada",
    locale: "fr_CA",
    type: "website",
  },
};

export default function Page() {
  return <Site route="accueil" lang="fr" />;
}
