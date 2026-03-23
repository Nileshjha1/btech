import AppShell from "../components/AppShell";
import PageHero from "../components/PageHero";
import SmartLink from "../components/SmartLink";
import { vaultItems } from "../data/siteData";
import usePageMeta from "../hooks/usePageMeta";

export default function VaultPage() {
    usePageMeta(
        "BTech CSE Orbit | Vault",
        "Dedicated vault route for BTech CSE Orbit with evergreen free platforms for notes, labs, lectures, and project skills."
    );

    const hero = (
        <PageHero
            pageHero
            eyebrow="Vault Page"
            title="Keep your evergreen free learning platforms in one orbit."
            summary="This route is the long-term vault for the sites you will reopen again and again for lectures, labs, practice, notes, and portfolio-building across the full B.Tech CSE journey."
            actions={[
                { label: "Open Resources Page", to: "/resources", variant: "primary" },
                { label: "Open Field Map", to: "/field-map", variant: "secondary" }
            ]}
            visualLabel="Page Focus"
            visualValue="Evergreen platforms, labs, notes, project skills"
            visualItems={[
                { label: "Lectures", title: "NPTEL and SWAYAM" },
                { label: "Labs", title: "Virtual experiments" },
                { label: "Notes", title: "Programiz and MDN" },
                { label: "Career", title: "Skills and projects" }
            ]}
        />
    );

    return (
        <AppShell
            hero={hero}
            footerHeading="Separate vault route for evergreen free learning platforms and study infrastructure."
            footerDescription="Use this vault as your repeat-entry route when you want stable platforms without hunting across the whole site."
        >
            <section className="section shell">
                <div className="section-heading" data-reveal="up">
                    <p className="eyebrow">Study Vault</p>
                    <h2>Bookmark these once and keep returning to them all semester.</h2>
                    <p>The vault is for stable, high-value platforms that support multiple subjects and keep helping even when your syllabus changes.</p>
                </div>

                <div className="vault-grid" data-reveal="up">
                    {vaultItems.map((item) => (
                        <article key={item.title} className="vault-card tilt-card">
                            <p className="mini-label">{item.label}</p>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                            <SmartLink to={item.url}>{item.linkLabel}</SmartLink>
                        </article>
                    ))}
                </div>

                <article className="glass-card page-note" data-reveal="up">
                    <p className="mini-label">Use It Well</p>
                    <p>Visit the resources route for subject-by-subject study links, then come back to the vault whenever you need a reliable platform that stays useful across multiple semesters.</p>
                </article>
            </section>
        </AppShell>
    );
}
