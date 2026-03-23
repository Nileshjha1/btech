export default function AnimatedTitle({ children, className = "hero-title" }) {
    const words = String(children).trim().split(/\s+/);

    return (
        <h1 className={className}>
            {words.map((word, index) => (
                <span
                    key={`${word}-${index}`}
                    className="word"
                    style={{ "--word-delay": `${index * 0.06}s` }}
                >
                    {word}
                    {index < words.length - 1 ? " " : ""}
                </span>
            ))}
        </h1>
    );
}
