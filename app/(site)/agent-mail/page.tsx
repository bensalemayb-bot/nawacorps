import type { Metadata } from "next";
import FooterContact from "@/components/FooterContact";
import SchemaPage from "@/components/SchemaPage";
import VideoDemo from "@/components/VideoDemo";
import { SITE_NAME, alternatesPage, openGraphPage } from "@/lib/site";

/**
 * /agent-mail — LA PAGE DE LA VIDEO DE L AGENT MAIL (demande d Ayoub du
 * 26.11.2026 : le closer envoie ce lien aux patrons dans ses relances).
 *
 * Une page courte : le titre, la video de 26 s (scene fictive, voix off),
 * ce que fait l agent en quatre lignes, un bouton WhatsApp/contact. AUCUN
 * chiffre de temps gagne : rien n est encore mesure chez un client.
 * La video vit dans public/video/agent-mail-laptop.mp4 (720 px, 1,4 Mo),
 * elle ne demarre pas seule : elle a du son.
 */

const CHEMIN = "/agent-mail";
/** Le calendrier d'Ayoub (30.11.2026) : le visiteur réserve son appel ici. */
const RESERVER = "https://calendly.com/bensalem-ayb/new-meeting";
const SEO_TITRE = "Agent mail pour PME à Genève : il trie, il prépare les réponses";
const SEO_DESCRIPTION =
  "L'agent mail de Nawa Corps trie vos mails, prépare les réponses avec le bon document et se souvient de chaque client. Infomaniak, Outlook et Gmail. Vous relisez, vous envoyez.";

export const metadata: Metadata = {
  title: { absolute: SEO_TITRE },
  description: SEO_DESCRIPTION,
  alternates: alternatesPage(CHEMIN),
  openGraph: openGraphPage({
    titre: `${SEO_TITRE} — ${SITE_NAME}`,
    description: SEO_DESCRIPTION,
    chemin: CHEMIN,
  }),
  twitter: {
    card: "summary_large_image",
    title: `${SEO_TITRE} — ${SITE_NAME}`,
    description: SEO_DESCRIPTION,
  },
};

const CE_QU_IL_FAIT = [
  ["Il trie", "Devis, urgent, clients, factures : chaque mail est rangé dès qu'il arrive."],
  ["Il prépare les réponses", "Un client demande un devis ? La réponse est prête, avec le bon document."],
  ["Il se souvient de tout", "Il connaît vos clients et retrouve l'historique de chaque échange."],
  ["Il se branche à vos outils", "Infomaniak, Outlook ou Gmail, et votre CRM si vous en avez un."],
];

export default function AgentMail() {
  return (
    <>
      <SchemaPage
        fil={[
          { nom: "Accueil", chemin: "/" },
          { nom: "Agent mail", chemin: CHEMIN },
        ]}
      />

      <section>
        <div className="wrap">
          <div className="sec-head">
            <span className="meta" data-reveal>
              Agent mail · Genève, Suisse romande
            </span>
            <div data-reveal>
              <h1 className="t">
                Votre boîte mail
                <br />
                se trie toute seule
              </h1>
            </div>
          </div>
          <p className="lede" data-reveal>
            Les relances, les devis à renvoyer, les clients qui attendent. L&apos;agent mail lit vos
            mails, les trie et prépare les réponses. Vous relisez, et c&apos;est vous qui envoyez.
          </p>

          <figure
            data-reveal
            style={{ margin: "40px auto 0", maxWidth: 380, width: "100%" }}
          >
            <video
              controls
              playsInline
              preload="metadata"
              poster="/video/agent-mail-laptop-poster.webp"
              aria-label="Vidéo de 26 secondes : l'agent mail trie une boîte de 214 mails et prépare les réponses"
              width={720}
              height={1280}
              style={{ width: "100%", height: "auto", borderRadius: 12, display: "block", background: "#121212" }}
            >
              <source src="/video/agent-mail-laptop.mp4" type="video/mp4" />
            </video>
            <figcaption className="petit" style={{ marginTop: 10, textAlign: "center", opacity: 0.7 }}>
              26 secondes, avec le son. Scène fictive : les noms et les mails sont inventés.
            </figcaption>
          </figure>

          {/* 30.11.2026 (Ayoub) : sous sa vidéo, la démonstration filmée du vrai agent mail
              (la même que /demonstrations, components/VideoDemo.tsx). */}
          <h2 data-reveal style={{ fontSize: "1.4rem", margin: "64px 0 0" }}>
            Le vrai agent, en action
          </h2>
          <VideoDemo
            legende="Une demande arrive. L'agent la classe et prépare la réponse. Vous la relisez, vous l'envoyez. Noms et adresses floutés."
            libelle="Agent mail en service : une boîte mail triée par catégories, un mail de client ouvert, l'assistant prépare un brouillon de réponse que le patron relit puis envoie."
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 24,
              marginTop: 56,
            }}
          >
            {CE_QU_IL_FAIT.map(([titre, phrase]) => (
              <div key={titre} data-reveal>
                <h2 style={{ fontSize: "1.15rem", margin: "0 0 6px" }}>{titre}</h2>
                <p style={{ margin: 0 }}>{phrase}</p>
              </div>
            ))}
          </div>

          {/* 30.11.2026 (Ayoub) : la page sert à réserver un appel avec lui (pas une page de vente). */}
          <div id="reserver" data-reveal style={{ marginTop: 72 }}>
            <h2 style={{ fontSize: "1.6rem", margin: "0 0 12px" }}>Réservez un appel avec Ayoub</h2>
            <p className="lede" style={{ margin: 0 }}>
              Je vous montre l&apos;assistant sur vos propres mails, en courte visio. Vous choisissez
              le créneau qui vous arrange.
            </p>
            <p style={{ marginTop: 24 }}>
              <a
                className="btn"
                href={RESERVER}
                target="_blank"
                rel="noopener noreferrer"
              >
                Choisir un créneau
              </a>
            </p>
            <p className="petit" style={{ marginTop: 12, opacity: 0.7 }}>
              Rien ne part sans vous. On l&apos;installe dans votre bureau et on le règle avec vous.
            </p>
          </div>
        </div>
      </section>

      <FooterContact indexSection="02" />
    </>
  );
}
