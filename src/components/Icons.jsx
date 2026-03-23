const icons = {
    home: (
        <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <path d="M4 11.5 12 4l8 7.5V20H4z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
    ),
    syllabus: (
        <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <path d="M6 4h11a3 3 0 0 1 3 3v11H9a3 3 0 0 0-3 3V4Zm0 0a2 2 0 0 0-2 2v13.5A2.5 2.5 0 0 1 6.5 17H20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    resources: (
        <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <path d="M12 3v18M3 12h18M5.5 5.5l13 13M18.5 5.5l-13 13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
    ),
    vault: (
        <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <path d="M4 7h16v11H4zM8 7V5h8v2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
    ),
    fields: (
        <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <path d="M4 18h16M6 16V8m6 8V4m6 12v-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    quiz: (
        <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <path d="M9.5 9a2.5 2.5 0 1 1 4.1 1.93c-.83.67-1.6 1.2-1.6 2.57M12 17h.01M5 5h14v14H5z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    roadmap: (
        <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <path d="M5 19V9l5-4 4 3 5-3v10" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
    credit: (
        <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <path d="M12 3l2.8 5.67L21 9.58l-4.5 4.38 1.06 6.2L12 17.3l-5.56 2.86 1.06-6.2L3 9.58l6.2-.91L12 3Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
    )
};

export function NavIcon({ name }) {
    return icons[name] ?? null;
}
