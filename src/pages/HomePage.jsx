import AppShell from "../components/AppShell";
import PageHero from "../components/PageHero";
import SmartLink from "../components/SmartLink";
import { homePageCards } from "../data/siteData";
import usePageMeta from "../hooks/usePageMeta";

export default function HomePage() {
    usePageMeta(
        "BTech CSE Orbit | Home",
        "BTech CSE Orbit is now a React-powered multi-page portal with separate destinations for syllabus, resources, vault, field map, quiz, roadmap, and credit."
    );

    const hero = (
        <PageHero
            eyebrow="One destination became many focused pages"
            title="Explore your B.Tech CSE prep one section at a time."
            summary="BTech CSE Orbit is now a React-powered portal, so syllabus planning, free resources, field guidance, quizzes, the study vault, roadmap, and website credit each have their own dedicated route."
            actions={[
                { label: "Open Syllabus Page", to: "/syllabus", variant: "primary" },
                { label: "Open Resources Page", to: "/resources", variant: "secondary" }
            ]}
            metrics={[
                { title: "7 focused pages", description: "Less clutter, faster navigation, and cleaner study sessions across the portal." },
                { title: "Shared design system", description: "The space theme, responsive layout, and motion style stay consistent everywhere." },
                { title: "Full credit intact", description: "The website still clearly credits Ritesh Jha across the experience." }
            ]}
            visualContent={
                <>
                    <div className="orbital-stage" aria-hidden="true">
                        <div className="orbit orbit-one"></div>
                        <div className="orbit orbit-two"></div>
                        <div className="orbit orbit-three"></div>
                        <div className="orbital-core">
                            <span>BTECH</span>
                            <strong>CSE</strong>
                            <small>ORBIT</small>
                        </div>
                    </div>

                    <div className="visual-stack">
                        <div className="visual-chip">
                            <span className="chip-label">Portal Mode</span>
                            <strong>Multi-page React navigation</strong>
                        </div>
                        <div className="visual-grid">
                            <article>
                                <span>Home</span>
                                <strong>Start here</strong>
                            </article>
                            <article>
                                <span>Syllabus</span>
                                <strong>Semester planning</strong>
                            </article>
                            <article>
                                <span>Resources</span>
                                <strong>Notes and videos</strong>
                            </article>
                            <article>
                                <span>Quiz</span>
                                <strong>Quick revision</strong>
                            </article>
                        </div>
                    </div>
                </>
            }
        />
    );

    return (
        <AppShell
            hero={hero}
            footerHeading="React-powered exam-prep, roadmap, and resource portal for B.Tech CSE students."
            footerDescription="Use the dedicated routes to move quickly between syllabus planning, learning resources, quizzes, and career guidance."
        >
            <section className="section shell">
                <div className="section-heading" data-reveal="up">
                    <p className="eyebrow">Choose a Page</p>
                    <h2>Every major section now lives on its own route.</h2>
                    <p>Jump directly into the part of the portal you need instead of scrolling through everything in one long layout.</p>
                </div>

                <div className="page-grid" data-reveal="up">
                    {homePageCards.map((card) => (
                        <SmartLink key={card.to} className="page-card-link" to={card.to}>
                            <article className="field-card tilt-card">
                                <div className="field-topline">
                                    <span>{card.topline[0]}</span>
                                    <span>{card.topline[1]}</span>
                                </div>
                                <h3>{card.title}</h3>
                                <p>{card.description}</p>
                            </article>
                        </SmartLink>
                    ))}
                </div>
            </section>

            <section className="section shell spotlight">
                <div className="credit-band glass-card" data-reveal="up">
                    <div>
                        <p className="mini-label">Website Credit</p>
                        <h3>Ritesh Jha</h3>
                    </div>
                    <p>This React version of the B.Tech CSE portal continues to present full visible credit for the website to Ritesh Jha.</p>
                </div>
            </section>
        </AppShell>
    );
}
