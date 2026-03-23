import AppShell from "../components/AppShell";
import PageHero from "../components/PageHero";
import SmartLink from "../components/SmartLink";
import { fieldData } from "../data/siteData";
import usePageMeta from "../hooks/usePageMeta";

export default function FieldMapPage() {
    usePageMeta(
        "BTech CSE Orbit | Field Map",
        "Dedicated field map route for BTech CSE Orbit showing major computer science directions, role ideas, and free starting links."
    );

    const hero = (
        <PageHero
            pageHero
            eyebrow="Field Map Page"
            title="See where each computer science track can take you."
            summary="This route separates career direction from raw study resources so you can understand what each major CS path looks like before picking projects and electives."
            actions={[
                { label: "Open Roadmap Page", to: "/roadmap", variant: "primary" },
                { label: "Back to Resources", to: "/resources", variant: "secondary" }
            ]}
            visualLabel="Page Focus"
            visualValue="Tracks, role ideas, subjects, starter links"
            visualItems={[
                { label: "Software", title: "Products and apps" },
                { label: "AI", title: "Data and models" },
                { label: "Security", title: "Defense and systems" },
                { label: "Cloud", title: "Deploy and scale" }
            ]}
        />
    );

    return (
        <AppShell
            hero={hero}
            footerHeading="Separate field map route for career clarity, role direction, and project ideas."
            footerDescription="After choosing a track here, move to the roadmap and resources routes to actually build depth in that direction."
        >
            <section className="section shell">
                <div className="section-heading" data-reveal="up">
                    <p className="eyebrow">Career Directions</p>
                    <h2>Match your subjects to the kind of work you want to do.</h2>
                    <p>Use the field map below to understand which core subjects support each track, what entry-level roles look like, and what kind of projects will help you stand out.</p>
                </div>

                <div className="field-grid" data-reveal="up">
                    {fieldData.map((field) => (
                        <article key={field.title} className="field-card tilt-card">
                            <div className="field-topline">
                                <span>{field.tag}</span>
                                <span>CSE track</span>
                            </div>
                            <h3>{field.title}</h3>
                            <p>{field.description}</p>
                            <ul>
                                {field.bullets.map((bullet) => (
                                    <li key={bullet}>{bullet}</li>
                                ))}
                            </ul>
                            <div className="field-links">
                                {field.links.map((link) => (
                                    <SmartLink key={`${field.title}-${link.label}`} to={link.url}>
                                        {link.label}
                                    </SmartLink>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>

                <article className="glass-card page-note" data-reveal="up">
                    <p className="mini-label">Pick One Direction First</p>
                    <p>Choose one primary field for the next semester, then use the roadmap route to turn that direction into weekly study, projects, and revision habits.</p>
                </article>
            </section>
        </AppShell>
    );
}
