import { useRef } from "react";

function supportsInteractiveMotion() {
    if (typeof window === "undefined") {
        return false;
    }

    return window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function InteractivePanel({ className, children }) {
    const panelRef = useRef(null);

    const handlePointerMove = (event) => {
        if (!supportsInteractiveMotion() || !panelRef.current) {
            return;
        }

        const rect = panelRef.current.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        panelRef.current.style.transform = `perspective(1400px) rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg)`;
    };

    const handlePointerLeave = () => {
        if (!panelRef.current) {
            return;
        }

        panelRef.current.style.transform = "perspective(1400px) rotateX(0deg) rotateY(0deg)";
    };

    return (
        <div
            ref={panelRef}
            className={className}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
        >
            {children}
        </div>
    );
}
