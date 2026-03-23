import AnimatedTitle from "./AnimatedTitle";
import InteractivePanel from "./InteractivePanel";
import SmartLink from "./SmartLink";

export default function PageHero({
    eyebrow,
    title,
    summary,
    actions = [],
    metrics = [],
    pageHero = false,
    visualLabel,
    visualValue,
    visualItems = [],
    visualContent
}) {
    return (
        <section className={`hero shell${pageHero ? " page-hero" : ""}`}>
            <div className="hero-copy" data-reveal="left">
                <p className="eyebrow">{eyebrow}</p>
                <AnimatedTitle>{title}</AnimatedTitle>
                <p className="hero-summary">{summary}</p>

                {actions.length > 0 ? (
                    <div className="hero-actions">
                        {actions.map((action) => (
                            <SmartLink key={action.label} className={`button ${action.variant}`} to={action.to}>
                                {action.label}
                            </SmartLink>
                        ))}
                    </div>
                ) : null}

                {metrics.length > 0 ? (
                    <div className="hero-metrics">
                        {metrics.map((metric) => (
                            <article key={metric.title} className="metric-card glass-card">
                                <strong>{metric.title}</strong>
                                <span>{metric.description}</span>
                            </article>
                        ))}
                    </div>
                ) : null}
            </div>

            <InteractivePanel className="hero-visual glass-card">
                <div data-reveal="right">
                    {visualContent ?? (
                        <>
                            <div className="visual-chip">
                                <span className="chip-label">{visualLabel}</span>
                                <strong>{visualValue}</strong>
                            </div>
                            <div className="visual-grid">
                                {visualItems.map((item) => (
                                    <article key={item.title}>
                                        <span>{item.label}</span>
                                        <strong>{item.title}</strong>
                                    </article>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </InteractivePanel>
        </section>
    );
}
