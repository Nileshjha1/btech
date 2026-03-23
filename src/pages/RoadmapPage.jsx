import AppShell from "../components/AppShell";
import PageHero from "../components/PageHero";
import { roadmapSteps } from "../data/siteData";
import usePageMeta from "../hooks/usePageMeta";

export default function RoadmapPage() {
    usePageMeta(
        "BTech CSE Orbit | Roadmap",
        "Dedicated roadmap route for BTech CSE Orbit with a practical semester-by-semester study and career progression plan."
    );

    const hero = (
        <PageHero
            pageHero
            eyebrow="Roadmap Page"
            title="Turn the degree into a sequence you can actually follow."
            summary="This route separates execution from information. Use it to decide what to focus on semester by semester instead of trying to learn every topic at once."
            actions={[
                { label: "Open Field Map", to: "/field-map", variant: "primary" },
                { label: "Open Quiz Page", to: "/quiz", variant: "secondary" }
            ]}
            visualLabel="Page Focus"
            visualValue="Semester pacing, skills, projects, placement timing"
            visualItems={[
                { label: "Early", title: "Build fundamentals" },
                { label: "Middle", title: "Master core CS" },
                { label: "Later", title: "Pick a specialty" },
                { label: "Finish", title: "Ship projects and revise" }
            ]}
        />
    );

    return (
        <AppShell
            hero={hero}
            footerHeading="Separate roadmap route for sequencing your study, project work, and specialization decisions."
            footerDescription="Use the roadmap here with the field map and resources routes so your plan turns into concrete weekly action."
        >
            <section className="section shell">
                <div className="section-heading" data-reveal="up">
                    <p className="eyebrow">Action Sequence</p>
                    <h2>A practical roadmap for B.Tech CSE students from first year to placement season.</h2>
                    <p>Follow the four-phase route below so your exams, projects, and career prep strengthen each other instead of competing for time.</p>
                </div>

                <div className="roadmap-grid" data-reveal="up">
                    {roadmapSteps.map((step) => (
                        <article key={step.number} className="roadmap-card tilt-card">
                            <span>{step.number}</span>
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                        </article>
                    ))}
                </div>

                <article className="glass-card page-note" data-reveal="up">
                    <p className="mini-label">Simple Rule</p>
                    <p>Each semester should include three parallel lanes: one exam-heavy subject, one long-term placement subject, and one project or skill track that turns theory into visible work.</p>
                </article>
            </section>
        </AppShell>
    );
}
