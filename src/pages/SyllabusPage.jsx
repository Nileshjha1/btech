import AppShell from "../components/AppShell";
import PageHero from "../components/PageHero";
import SmartLink from "../components/SmartLink";
import { semesterData, syllabusLinks } from "../data/siteData";
import usePageMeta from "../hooks/usePageMeta";

export default function SyllabusPage() {
    usePageMeta(
        "BTech CSE Orbit | Syllabus",
        "Separate syllabus route for BTech CSE Orbit with official IKGPTU links and semester-wise planning for B.Tech CSE students."
    );

    const hero = (
        <PageHero
            pageHero
            eyebrow="Syllabus Page"
            title="Plan the degree from the official scheme outward."
            summary="Keep the official IKGPTU links, semester progression, and high-level subject distribution on a dedicated page before you move into resources or revision."
            actions={[
                { label: "Open Official Syllabus", to: "https://mohali.ptu.ac.in/syllabus", variant: "primary" },
                { label: "Go to Resources", to: "/resources", variant: "secondary" }
            ]}
            visualLabel="Page Focus"
            visualValue="Official links, semesters, planning"
            visualItems={[
                { label: "Scheme", title: "IKGPTU references" },
                { label: "Flow", title: "Sem 1 to Sem 8" },
                { label: "Use", title: "Units and labs" },
                { label: "Next", title: "Resource routes" }
            ]}
        />
    );

    return (
        <AppShell
            hero={hero}
            footerHeading="Separate syllabus route for official references and semester planning."
            footerDescription="After mapping the semester scheme here, continue into the resources and quiz routes for actual revision."
        >
            <section className="section shell syllabus">
                <div className="section-heading" data-reveal="up">
                    <p className="eyebrow">Official Structure</p>
                    <h2>Semester guide aligned to the IKGPTU CSE scheme.</h2>
                    <p>Start with the official syllabus, then use the semester map below to focus on the most important concepts, labs, and exam-heavy subjects across the degree.</p>
                </div>

                <div className="syllabus-layout">
                    <article className="syllabus-anchor glass-card" data-reveal="left">
                        <div className="card-head">
                            <p className="mini-label">Official links</p>
                            <h3>Use these before every semester starts</h3>
                        </div>
                        <div className="link-stack">
                            {syllabusLinks.map((link) => (
                                <SmartLink
                                    key={link.label}
                                    className={`resource-link${link.primary ? " primary-link" : ""}`}
                                    to={link.url}
                                >
                                    {link.label}
                                </SmartLink>
                            ))}
                        </div>
                        <p className="support-copy">Use the official PDF to mark units, internal weightage, labs, and elective choices before building your revision plan.</p>
                    </article>

                    <div className="semester-grid" data-reveal="right">
                        {semesterData.map((item) => (
                            <article key={item.semester} className="semester-card tilt-card">
                                <div className="semester-topline">
                                    <span>{item.semester}</span>
                                    <span>{item.title}</span>
                                </div>
                                <h3>{item.title}</h3>
                                <p>{item.focus}</p>
                                <ul>
                                    {item.subjects.map((subject) => (
                                        <li key={subject}>{subject}</li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </AppShell>
    );
}
