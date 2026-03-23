import AppShell from "../components/AppShell";
import PageHero from "../components/PageHero";
import SmartLink from "../components/SmartLink";
import { creditSources } from "../data/siteData";
import usePageMeta from "../hooks/usePageMeta";

export default function CreditPage() {
    usePageMeta(
        "BTech CSE Orbit | Credit",
        "Dedicated credit route for BTech CSE Orbit with full website credit to Ritesh Jha and source attribution for free study and visual resources."
    );

    const hero = (
        <PageHero
            pageHero
            eyebrow="Credit Page"
            title="Full website credit belongs to Ritesh Jha."
            summary="This route keeps ownership and source attribution separate from the rest of the experience so the project credit stays clear while the learning resources remain properly referenced."
            actions={[
                { label: "Return Home", to: "/", variant: "primary" },
                { label: "Open Resources Page", to: "/resources", variant: "secondary" }
            ]}
            visualLabel="Page Focus"
            visualValue="Ownership credit, public sources, free learning attribution"
            visualItems={[
                { label: "Owner", title: "Ritesh Jha" },
                { label: "Visuals", title: "NASA public media" },
                { label: "Syllabus", title: "Official IKGPTU links" },
                { label: "Learning", title: "Free public resources" }
            ]}
        />
    );

    return (
        <AppShell
            hero={hero}
            footerHeading="Separate credit route so ownership and attribution stay visible and clear."
            footerDescription="The study links remain attributed to their original official or public sources while the website credit stays clearly assigned here."
        >
            <section className="section shell">
                <div className="credit-band glass-card" data-reveal="up">
                    <div>
                        <p className="mini-label">Full Website Credit</p>
                        <h3>Website concept, structure, and credit are assigned to <strong>Ritesh Jha</strong>.</h3>
                    </div>
                    <div>
                        <p>This portal was assembled as a separate-route B.Tech CSE study experience with free learning links, official syllabus references, and public visual media.</p>
                        <p>The original sources behind those visuals and learning materials are listed below for clarity and attribution.</p>
                    </div>
                </div>

                <div className="page-grid" data-reveal="up">
                    {creditSources.map((source) => (
                        <article key={source.title} className="field-card tilt-card">
                            <div className="field-topline">
                                <span>{source.topline[0]}</span>
                                <span>{source.topline[1]}</span>
                            </div>
                            <h3>{source.title}</h3>
                            <p>{source.description}</p>
                            <div className="field-links">
                                {source.links.map((link) => (
                                    <SmartLink key={`${source.title}-${link.label}`} to={link.url}>
                                        {link.label}
                                    </SmartLink>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            </section>
        </AppShell>
    );
}
