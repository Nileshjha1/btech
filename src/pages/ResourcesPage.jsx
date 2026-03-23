import { useState } from "react";
import AppShell from "../components/AppShell";
import PageHero from "../components/PageHero";
import SmartLink from "../components/SmartLink";
import { resourceData } from "../data/siteData";
import usePageMeta from "../hooks/usePageMeta";

const tracks = [
    { label: "All", value: "all" },
    { label: "Foundation", value: "foundation" },
    { label: "Core CS", value: "core" },
    { label: "Systems", value: "systems" },
    { label: "AI / Data", value: "ai" },
    { label: "Career", value: "career" }
];

export default function ResourcesPage() {
    const [activeTrack, setActiveTrack] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");

    usePageMeta(
        "BTech CSE Orbit | Resources",
        "Dedicated resources route for BTech CSE Orbit with free notes, videos, practice links, and search filters."
    );

    const filteredResources = resourceData.filter((resource) => {
        const query = searchTerm.trim().toLowerCase();
        const matchesTrack = activeTrack === "all" || resource.track === activeTrack;
        const haystack = [
            resource.title,
            resource.semester,
            resource.category,
            resource.description,
            resource.track,
            resource.focus.join(" ")
        ]
            .join(" ")
            .toLowerCase();

        return matchesTrack && haystack.includes(query);
    });

    const hero = (
        <PageHero
            pageHero
            eyebrow="Resources Page"
            title="Search free notes, videos, and practice without distractions."
            summary="This route only focuses on subject-wise resources, so you can filter by track, search topics quickly, and move straight into study material."
            actions={[
                { label: "Open Vault Page", to: "/vault", variant: "primary" },
                { label: "Go to Quiz Page", to: "/quiz", variant: "secondary" }
            ]}
            visualLabel="Page Focus"
            visualValue="Filtering, search, notes, videos"
            visualItems={[
                { label: "Tracks", title: "Foundation to AI" },
                { label: "Search", title: "Subject lookup" },
                { label: "Practice", title: "DSA and SQL links" },
                { label: "Next", title: "Vault and quiz" }
            ]}
        />
    );

    return (
        <AppShell
            hero={hero}
            footerHeading="Separate resources route for free notes, videos, labs, and practice links."
            footerDescription="Use the vault route for evergreen platforms and the quiz route for quick recall after studying here."
        >
            <section className="section shell resources">
                <div className="section-heading" data-reveal="up">
                    <p className="eyebrow">Free Prep Stack</p>
                    <h2>Curated notes, videos, labs, and practice routes.</h2>
                    <p>Filter by track, search by subject, and jump straight into notes, lecture paths, and practice resources that stay free.</p>
                </div>

                <div className="resource-toolbar glass-card" data-reveal="up">
                    <div className="filter-row">
                        {tracks.map((track) => (
                            <button
                                key={track.value}
                                className={`filter-chip${activeTrack === track.value ? " is-active" : ""}`}
                                data-track={track.value}
                                type="button"
                                onClick={() => setActiveTrack(track.value)}
                            >
                                {track.label}
                            </button>
                        ))}
                    </div>

                    <label className="search-box" htmlFor="resource-search">
                        <span>Search a subject</span>
                        <input
                            id="resource-search"
                            type="search"
                            placeholder="Try DBMS, OS, Python, AI..."
                            value={searchTerm}
                            onChange={(event) => setSearchTerm(event.target.value)}
                        />
                    </label>

                    <p className="toolbar-meta">Showing <span>{filteredResources.length}</span> curated free resources for B.Tech CSE students.</p>
                </div>

                <div className="resource-grid">
                    {filteredResources.length === 0 ? (
                        <article className="resource-empty glass-card">
                            <h3>No subject matched that search.</h3>
                            <p>Try clearing the search field or switch back to the All filter to see the full study stack.</p>
                        </article>
                    ) : (
                        filteredResources.map((resource) => (
                            <article key={resource.title} className="resource-card tilt-card">
                                <div className="resource-topline">
                                    <span>{resource.semester}</span>
                                    <span>{resource.category}</span>
                                </div>
                                <h3>{resource.title}</h3>
                                <p>{resource.description}</p>
                                <div className="resource-meta">
                                    <span className="tag">{resource.track.toUpperCase()}</span>
                                    <span className="tag">{resource.category}</span>
                                </div>
                                <div className="focus-list">
                                    {resource.focus.map((item) => (
                                        <span key={item}>{item}</span>
                                    ))}
                                </div>
                                <div className="resource-actions">
                                    {resource.links.map((link) => (
                                        <SmartLink key={`${resource.title}-${link.label}`} to={link.url}>
                                            {link.label}
                                        </SmartLink>
                                    ))}
                                </div>
                            </article>
                        ))
                    )}
                </div>
            </section>
        </AppShell>
    );
}
