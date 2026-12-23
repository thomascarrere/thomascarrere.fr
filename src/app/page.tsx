import type { Metadata } from "next";
import { IMAGE_OG } from "@/lib/seo";
import { AccueilClient } from "./accueil-client";
import { TEMOIGNAGES } from "@/lib/temoignages";

const DESCRIPTION =
  "Directeur marketing externalisé pour dirigeants de PME : stratégie, pilotage des prestataires et coaching d'équipe, à La Réunion et à distance.";

export const metadata: Metadata = {
  description: DESCRIPTION,
  alternates: { canonical: "https://thomascarrere.fr" },
  openGraph: {
    title: "Thomas Carrère : directeur marketing externalisé, TPE et PME",
    description: DESCRIPTION,
    url: "https://thomascarrere.fr",
    siteName: "Thomas Carrère : Directeur Marketing Externalisé",
    locale: "fr_FR",
    type: "website",
    images: [IMAGE_OG],
  },
};

const LOGOS_CLIENTS = [
  { nom: "GEM Formation", image: "/images/logo-gem.webp" },
  { nom: "Gaia", image: "/images/logo-gaia.webp" },
  { nom: "AJ Promotion", image: "/images/logo-ajp.jpg" },
  { nom: "ETAP-Santé", image: "/images/logo-etap-sante.png" },
  { nom: "SAPMER", image: "/images/logo-sapmer.png" },
  { nom: "Marbrerie SITA", image: "/images/logo-sita.svg", symbole: true },
  { nom: "Isautier", image: "/images/logo-isautier.webp" },
  { nom: "ASDR", image: "/images/logo-asdr.jpeg" },
  { nom: "SEDRE", image: "/images/logo-sedre.jpg" },
];

const FAQ = [
  {
    question: "Qu'est-ce qu'un directeur marketing externalisé ?",
    reponse:
      "C'est un directeur marketing qui travaille pour votre entreprise à temps partagé, sans être salarié. Il prend la place du directeur marketing que vous n'avez pas encore : vous gardez la décision, il traduit votre vision en plan, coordonne ceux qui exécutent (votre équipe, vos prestataires, vos outils) et vous rend des comptes chaque mois.",
  },
  {
    question: "Combien coûte un directeur marketing externalisé ?",
    reponse:
      "Ma Direction Marketing Externalisée coûte de 1 600 à 4 500 € HT par mois, selon le temps consacré : 2 à 5 jours par mois. Au-delà, c'est sur devis. On commence par le Diagnostic et plan d'action : 2 900 € HT, 15 jours.",
  },
  {
    question:
      "Quelle différence entre la Direction Marketing Externalisée et le Coaching Hebdo ?",
    reponse:
      "Avec la Direction Marketing Externalisée, je prends les commandes : 2 à 5 jours par mois pour fixer les priorités, piloter vos prestataires et lire les chiffres avec vous (1 600 à 4 500 € HT par mois). Avec le Coaching Hebdo, votre équipe garde les commandes : 1 h par semaine pour cadencer et faire progresser votre responsable marketing (800 € HT par mois).",
  },
  {
    question: "Travaillez-vous à distance ?",
    reponse:
      "Oui. Je suis basé à L'Étang-Salé, à La Réunion, et je travaille avec des entreprises à La Réunion comme en métropole, en visio, avec un espace de pilotage dédié, construit sur mesure pour votre entreprise. Le Coaching Hebdo se fait entièrement à distance.",
  },
  {
    question: "Par quoi commencer ?",
    reponse:
      "Par un échange de 30 minutes : vous me dites où vous en êtes et ce qui coince, je vous dis franchement si je peux vous aider, et comment. Si on travaille ensemble, on commence par le Diagnostic et plan d'action : en 15 jours, votre positionnement clarifié, un diagnostic complet et un plan sur 90 jours. Il vous reste, même si on s'arrête là.",
  },
  {
    question: "Je fais du B2C, c'est pour moi ?",
    reponse:
      "Oui, si vous vendez des produits ou services à forte valeur ajoutée (immobilier, santé, services premium). Si votre vente demande de la réflexion et de la réassurance, mon système fonctionne.",
  },
];

const jsonLdFaq = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.reponse,
    },
  })),
};

export default function Accueil() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <AccueilClient
        logoClients={LOGOS_CLIENTS}
        faq={FAQ}
        temoignages={TEMOIGNAGES}
      />
    </>
  );
}
