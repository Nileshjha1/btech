import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import useSiteEffects from "../hooks/useSiteEffects";
import NavBar from "./NavBar";

export default function AppShell({ hero, footerHeading, footerDescription, children }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();
    const progressRef = useRef(null);
    const backToTopRef = useRef(null);
    const canvasRef = useRef(null);

    useSiteEffects({
        routeKey: location.pathname,
        progressRef,
        backToTopRef,
        canvasRef
    });

    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);

    const handleBackToTop = () => {
        const canAnimate = typeof window !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        window.scrollTo({
            top: 0,
            behavior: canAnimate ? "smooth" : "auto"
        });
    };

    return (
        <>
            <div className="space-bg" aria-hidden="true">
                <video className="space-bg-video" autoPlay muted loop playsInline preload="metadata">
                    <source src="https://svs.gsfc.nasa.gov/vis/a000000/a005000/a005039/moon_to_earth_720p30.mp4" type="video/mp4" />
                </video>
                <video className="space-bg-video alt" autoPlay muted loop playsInline preload="metadata">
                    <source src="https://svs.gsfc.nasa.gov/vis/a030000/a030900/a030990/STScI-J-Andromeda_1x-1280x720.mp4" type="video/mp4" />
                </video>
                <div className="space-veil"></div>
            </div>
            <canvas ref={canvasRef} id="ambient-canvas" className="ambient-canvas" aria-hidden="true"></canvas>
            <div className="grain-layer" aria-hidden="true"></div>
            <div className="scroll-progress" aria-hidden="true">
                <span ref={progressRef}></span>
            </div>
            <button
                ref={backToTopRef}
                className="back-to-top"
                id="back-to-top"
                type="button"
                aria-label="Back to top"
                title="Back to top"
                onClick={handleBackToTop}
            >
                <span aria-hidden="true">&uarr;</span>
            </button>

            <header className="site-header" id="top">
                <NavBar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
                {hero}
            </header>

            <main>{children}</main>

            <footer className="site-footer">
                <div className="shell footer-layout">
                    <div>
                        <p className="mini-label">BTech CSE Orbit</p>
                        <h3>{footerHeading}</h3>
                    </div>
                    <div>
                        <p>Full website credit: <strong>Ritesh Jha</strong></p>
                        <p>{footerDescription}</p>
                    </div>
                </div>
            </footer>
        </>
    );
}
