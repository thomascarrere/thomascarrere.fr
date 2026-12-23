"use client";

import { Section } from "@/components/section";
import { Bouton } from "@/components/bouton";
import { GrilleLogos } from "@/components/grille-logos";
import { LienTracker } from "@/components/lien-tracker";
import { AnimatedSection } from "@/components/animated-section";
import { Accordion } from "@/components/accordion";
import { CarteTemoignage } from "@/components/carte-temoignage";
import Image from "next/image";

const CALENDRIER = "https://calendar.app.google/xaB44wDhgrkCX8Rj8";

type DirectionClientProps = {
  logoClients: { nom: string; image?: string }[];
  faq: { question: string; reponse: string }[];
  temoignages: { nom: string; entreprise: string; texte: string; avatar?: string }[];
};

export function DirectionClient({ logoClients, faq, temoignages }: DirectionClientProps) {
  return (
    <>
      {/* Hero */}
      <Section bg="dark" className="!py-0 -mt-[88px] pt-[88px]">
        {/* Portrait à droite à partir de 1280 px (même gabarit que l'accueil) :
            donne à Google une vraie photo pour la carte de l'aperçu IA. */}
        <div className="pt-28 pb-20 md:py-28 xl:grid xl:grid-cols-[minmax(0,1fr)_340px] xl:gap-12 xl:items-center">
          <div className="max-w-[840px] mx-auto text-center xl:mx-0 xl:text-left">
            <p className="text-sm font-bold tracking-[0.12em] uppercase text-violet-light mb-4">
              Direction Marketing externalisée
            </p>
            <h1 className="mb-6 text-white">
              Directeur marketing externalisé (CMO) à temps partiel pour PME
            </h1>
            <p className="text-lg leading-8 text-white/60 mb-8 tracking-[-0.02em]">
              La{" "}
              <strong className="text-white/90">
                direction marketing externalisée
              </strong>{" "}
              consiste à confier le pilotage de sa stratégie marketing à un
              expert externe, à temps partiel, plutôt que de recruter un
              directeur ou un responsable marketing en interne. Je deviens
              votre bras droit stratégique pour piloter votre marketing
              (digital comme commercial), animer vos équipes et
              garantir l&apos;exécution de votre feuille de route. La puissance
              d&apos;un{" "}
              <strong className="text-white/90">
                CMO externalisé (Chief Marketing Officer)
              </strong>
              {" "}senior, ce que les Anglo-Saxons appellent un{" "}
              <em>fractional CMO</em>, la flexibilité en plus.
            </p>
            <Bouton href={CALENDRIER} externe variante="glow">
              Réserver un échange de 30 minutes →
            </Bouton>
            <div className="mt-8 flex items-center justify-center gap-3 xl:hidden">
              {/* alt vide : le nom est écrit juste à côté */}
              <Image
                src="/images/thomas-portrait.webp"
                alt=""
                width={104}
                height={104}
                loading="eager"
                className="w-[52px] h-[52px] rounded-full object-cover object-top ring-2 ring-white/25 shrink-0"
              />
              <p className="text-sm leading-snug text-white/70 text-left">
                <span className="block font-medium text-white">Thomas Carrère</span>
                Plus de 150 entreprises accompagnées
              </p>
            </div>
          </div>
          <div className="hidden xl:block relative aspect-[4/5] rounded-xl overflow-hidden ring-1 ring-white/15">
            <Image
              src="/images/thomas-portrait.webp"
              alt="Thomas Carrère, directeur marketing externalisé"
              fill
              sizes="340px"
              loading="eager"
              className="object-cover object-top"
            />
          </div>
        </div>
      </Section>

      {/* C'est pour qui */}
      <Section bg="alt">
        <AnimatedSection>
          <div className="max-w-[840px] mx-auto text-center mb-12">
            <h2 className="mb-4">
              Pourquoi choisir une Direction Marketing Externalisée ?
            </h2>
            <p className="text-text">
              Pour comprendre le métier de directeur marketing externalisé,
              consultez le{" "}
              <LienTracker
                href="/guide/directeur-marketing-externalise"
                event="offre"
                label="guide-dme"
                className="text-violet font-medium hover:text-violet-hover transition-colors"
              >
                guide complet
              </LienTracker>
              .
            </p>
          </div>
        </AnimatedSection>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              titre: "Expertise immédiate",
              texte:
                "15 ans d'expérience en direction d'agence et en conseil",
              icone: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-violet" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              ),
            },
            {
              titre: "Économie réelle",
              texte:
                "Le prix d'un profil junior pour le cerveau d'un profil senior",
              icone: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-violet" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              ),
            },
            {
              titre: "Priorité aux résultats",
              texte:
                "Je ne suis pas là pour \"occuper un poste\", mais pour faire avancer les chantiers",
              icone: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-violet" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
                </svg>
              ),
            },
            {
              titre: "Zéro engagement long terme",
              texte:
                "Une collaboration basée sur la confiance et renouvelable",
              icone: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-violet" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              ),
            },
          ].map((item, i) => (
            <AnimatedSection key={item.titre} delay={i * 80}>
              <div className="bg-white rounded-xl p-8 flex gap-4 border border-border hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(11,31,58,0.08)] transition-all duration-200">
                <div className="w-11 h-11 rounded-[10px] bg-gradient-to-br from-violet-bg to-violet-lighter flex items-center justify-center shrink-0">
                  {item.icone}
                </div>
                <div>
                  <h3 className="mb-2">{item.titre}</h3>
                  <p className="text-text">{item.texte}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
        <div className="text-center mt-8">
          <Bouton href={CALENDRIER} externe>
            Réserver un échange de 30 minutes →
          </Bouton>
        </div>
      </Section>

      {/* 3 niveaux */}
      <Section>
        <AnimatedSection>
          <div className="max-w-[840px] mx-auto text-center mb-12">
            <h2 className="mb-4">
              Une collaboration en 3 niveaux d&apos;intensité
            </h2>
            <p className="text-lg leading-8 text-text tracking-[-0.02em]">
              Chaque entreprise a des besoins différents. J&apos;ai structuré mes
              interventions selon l&apos;implication dont vous avez besoin.
            </p>
          </div>
        </AnimatedSection>
        <div className="space-y-6">
          {[
            {
              niveau: "Niveau 1",
              titre: "Pilotage \"Gouvernance\"",
              ideal:
                "Vous avez déjà une équipe interne ou des prestataires, mais ils manquent de direction.",
              role: "Je suis l'architecte. Je définis la stratégie, je fixe les priorités et je m'assure que tout le monde avance dans la même direction.",
              livrables:
                "1 session de travail hebdomadaire (1h), pilotage de vos prestataires, bilan mensuel des résultats, mise à jour de votre espace de pilotage.",
              tarif: "À partir de 1 600 € HT / mois",
            },
            {
              niveau: "Niveau 2",
              titre: "Pilotage \"Croissance\"",
              ideal:
                "Vous voulez que la stratégie avance, mais vous manquez de ressources pour produire.",
              role: "Je suis l'architecte ET le bâtisseur. En plus du pilotage, je prends en charge la création de vos actifs majeurs.",
              livrables:
                "Tout le Niveau 1 + La production d'un actif clé par mois (ex: rédaction d'un cas client, création d'une séquence email complexe, optimisation de vos campagnes publicitaires).",
              tarif: "À partir de 2 800 € HT / mois",
            },
            {
              niveau: "Niveau 3",
              titre: "Pilotage \"CMO complet\"",
              ideal:
                "Vous voulez déléguer l'intégralité du pôle marketing pour vous concentrer sur votre métier de dirigeant.",
              role: "Je gère votre marketing comme une entreprise à part entière.",
              livrables:
                "Tout le Niveau 2 + Présence renforcée, recrutement et formation de vos futurs collaborateurs internes, gestion globale du budget marketing et retour sur investissement consolidé.",
              tarif: "Sur devis, au-delà de 4 500 € HT / mois",
            },
          ].map((item, i) => (
            <AnimatedSection key={item.niveau} delay={i * 80}>
              <div className="bg-bg-alt rounded-xl p-8 md:p-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-bold tracking-[0.08em] uppercase text-violet bg-violet-bg px-3 py-1 rounded-full">
                    {item.niveau}
                  </span>
                  <h3>{item.titre}</h3>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-semibold text-heading mb-1">
                        Idéal si :
                      </p>
                      <p className="text-text">{item.ideal}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-heading mb-1">
                        Mon rôle :
                      </p>
                      <p className="text-text">{item.role}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-semibold text-heading mb-1">
                        Livrables récurrents :
                      </p>
                      <p className="text-text">{item.livrables}</p>
                    </div>
                    <p className="text-lg font-bold text-heading font-[family-name:var(--font-archivo)]">
                      {item.tarif}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </Section>

      {/* Témoignages */}
      <Section bg="alt">
        <AnimatedSection>
          <div className="text-center mb-12">
            <p className="text-sm font-bold tracking-[0.08em] uppercase text-text-muted mb-4">
              Témoignages
            </p>
            <h2>Ce qu&apos;en disent les dirigeants</h2>
          </div>
        </AnimatedSection>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {temoignages.map((t, i) => (
            <AnimatedSection key={t.nom} delay={i * 100}>
              <CarteTemoignage
                nom={t.nom}
                entreprise={t.entreprise}
                texte={t.texte}
                avatar={t.avatar}
              />
            </AnimatedSection>
          ))}
        </div>
      </Section>

      {/* CMO externalisé pour un SaaS */}
      <Section>
        <AnimatedSection>
          <div className="max-w-[840px] mx-auto text-center mb-12">
            <h2 className="mb-4">
              CMO externalisé pour un éditeur de logiciel ou un SaaS
            </h2>
            <p className="text-lg leading-8 text-text tracking-[-0.02em]">
              Dans un SaaS B2B, le marketing ne s&apos;arrête pas à
              l&apos;inscription. Le rôle du CMO externalisé reste le même :
              fixer le plan, piloter ceux qui exécutent, suivre les chiffres.
              Trois chantiers s&apos;y ajoutent.
            </p>
          </div>
        </AnimatedSection>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              titre: "Acquisition",
              texte:
                "Choisir les canaux qui amènent les bons comptes (contenu, partenaires, parrainage, publicité) et suivre ce que coûte chaque nouveau client.",
            },
            {
              titre: "Activation",
              texte:
                "Travailler l'essai et la prise en main avec l'équipe produit, pour que les inscrits deviennent des utilisateurs, puis des clients.",
            },
            {
              titre: "Canal partenaires",
              texte:
                "Construire l'offre et le discours de vente pour les agences, intégrateurs ou revendeurs qui apportent des clients.",
            },
          ].map((item, i) => (
            <AnimatedSection key={item.titre} delay={i * 80}>
              <div className="h-full bg-bg-alt rounded-xl p-8">
                <h3 className="mb-3">{item.titre}</h3>
                <p className="text-text">{item.texte}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
        <AnimatedSection>
          <p className="max-w-[840px] mx-auto text-center text-text mt-8">
            Je connais ce terrain de l&apos;intérieur : je suis associé d&apos;un
            éditeur de logiciel de gestion de formation, et j&apos;accompagne un
            éditeur SaaS dans la construction de son canal d&apos;acquisition.
          </p>
        </AnimatedSection>
      </Section>

      {/* Ma méthode */}
      <Section bg="alt">
        <AnimatedSection>
          <div className="max-w-[840px] mx-auto text-center mb-12">
            <p className="text-sm font-bold tracking-[0.08em] uppercase text-violet mb-4">
              Transparence totale
            </p>
            <h2 className="mb-4">Ma méthode</h2>
            <p className="text-lg leading-8 text-text tracking-[-0.02em]">
              Pas d&apos;effet &quot;boîte noire&quot;. Tout est accessible en
              temps réel :
            </p>
          </div>
        </AnimatedSection>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              titre: "Un espace de pilotage dédié",
              texte:
                "Un outil sur mesure, rien que pour votre entreprise. Vous y voyez l'avancement de chaque tâche, les ressources créées, les décisions prises et les comptes rendus de réunions.",
            },
            {
              titre: "Rythme hebdomadaire",
              texte:
                "Un point fixe pour débloquer les sujets, rester alignés et garder un rythme soutenu.",
            },
            {
              titre: "Bilan mensuel",
              texte:
                "On analyse les chiffres, on apprend de ce qui n'a pas fonctionné et on ajuste le plan pour la suite.",
            },
          ].map((item, i) => (
            <AnimatedSection key={item.titre} delay={i * 80}>
              <div className="h-full bg-white rounded-xl p-8 text-center border border-border hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(11,31,58,0.08)] transition-all duration-200">
                <h3 className="mb-3">{item.titre}</h3>
                <p className="text-text">{item.texte}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </Section>

      {/* Pré-requis */}
      <Section>
        <AnimatedSection>
          <div className="max-w-[840px] mx-auto">
            <div className="bg-violet-bg rounded-xl p-8 md:p-10 border border-violet-lighter">
              <h3 className="mb-4">
                Pré-requis : commencer sur des bases saines
              </h3>
              <p className="text-text leading-relaxed mb-4">
                Pour que mon pilotage soit efficace, je ne prends pas de mission
                de Direction Marketing sans être passé par le Diagnostic et plan
                d&apos;action (ou un audit approfondi équivalent).
              </p>
              <p className="text-text leading-relaxed mb-6">
                Pourquoi ? Parce que je refuse de piloter sur du flou. Nous devons
                d&apos;abord valider votre message, vos outils et votre feuille de route à
                90 jours pour que mon intervention mensuelle soit immédiatement
                rentable.
              </p>
              <LienTracker
                href="/diagnostic-plan-action"
                event="offre"
                label="Diagnostic et plan d'action"
                className="inline-flex min-h-[44px] items-center text-violet font-medium text-sm hover:text-violet-hover transition-colors"
              >
                Découvrir le Diagnostic et plan d&apos;action →
              </LienTracker>
              <p className="text-text leading-relaxed mt-6 mb-3">
                Pas encore prêt à déléguer l&apos;exécution ? On peut commencer
                par un accompagnement plus léger, où je cadence votre équipe une
                heure par semaine.
              </p>
              <LienTracker
                href="/coaching-hebdo"
                event="offre"
                label="Coaching Hebdo"
                className="inline-flex min-h-[44px] items-center text-violet font-medium text-sm hover:text-violet-hover transition-colors"
              >
                Découvrir Le Coaching Hebdo →
              </LienTracker>
            </div>
          </div>
        </AnimatedSection>
      </Section>

      {/* FAQ */}
      <Section bg="alt">
        <AnimatedSection>
          <div className="max-w-[840px] mx-auto">
            <div className="text-center mb-12">
              <h2>Questions fréquentes sur la direction marketing externalisée</h2>
            </div>
            <Accordion items={faq} />
          </div>
        </AnimatedSection>
      </Section>

      {/* CTA final */}
      <Section bg="dark">
        <AnimatedSection>
          <div className="max-w-[840px] mx-auto text-center py-8">
            <p className="text-sm font-bold tracking-[0.12em] uppercase text-violet-light mb-4">
              On y va ?
            </p>
            <h2 className="mb-6 text-white">
              Déléguez votre marketing à un expert
            </h2>
            <p className="text-lg leading-8 text-white/60 mb-8 tracking-[-0.02em]">
              Si vous sentez que votre marketing freine votre croissance,
              discutons-en. Nous évaluerons ensemble le niveau d&apos;intensité
              dont votre entreprise a besoin.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Bouton href={CALENDRIER} externe variante="glow">
                Réserver un échange de 30 minutes →
              </Bouton>
              <LienTracker
                href="/qui-suis-je"
                event="parcours"
                label="direction-marketing-externalise"
                className="inline-flex min-h-[44px] items-center text-violet-light font-medium text-sm hover:text-white transition-colors"
              >
                En savoir plus sur mon parcours →
              </LienTracker>
            </div>
          </div>
        </AnimatedSection>
      </Section>

      {/* Logos clients */}
      <Section>
        <AnimatedSection>
          <div className="max-w-[840px] mx-auto text-center mb-8">
            <p className="text-sm font-bold tracking-[0.08em] uppercase text-text-muted">
              Plus de 150 entreprises accompagnées, dont :
            </p>
          </div>
          <GrilleLogos logos={logoClients} />
        </AnimatedSection>
      </Section>
    </>
  );
}
