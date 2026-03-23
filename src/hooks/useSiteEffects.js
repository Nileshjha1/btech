import { useEffect } from "react";

function supportsMotion() {
    return typeof window !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function useSiteEffects({ routeKey, progressRef, backToTopRef, canvasRef }) {
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "auto" });
    }, [routeKey]);

    useEffect(() => {
        const progressBar = progressRef.current;
        const backToTop = backToTopRef.current;

        if (!progressBar && !backToTop) {
            return undefined;
        }

        const updateScrollUi = () => {
            const scrollTop = window.scrollY;
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            const progress = maxScroll <= 0 ? 0 : Math.min(scrollTop / maxScroll, 1);

            if (progressBar) {
                progressBar.style.transform = `scaleX(${progress})`;
            }

            if (backToTop) {
                backToTop.classList.toggle("is-visible", scrollTop > 420);
            }
        };

        updateScrollUi();
        window.addEventListener("scroll", updateScrollUi, { passive: true });
        window.addEventListener("resize", updateScrollUi);

        return () => {
            window.removeEventListener("scroll", updateScrollUi);
            window.removeEventListener("resize", updateScrollUi);
        };
    }, [backToTopRef, progressRef, routeKey]);

    useEffect(() => {
        const revealed = Array.from(document.querySelectorAll("[data-reveal]"));
        if (!revealed.length) {
            return undefined;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.18,
                rootMargin: "0px 0px -8% 0px"
            }
        );

        revealed.forEach((element) => {
            element.classList.remove("is-visible");
            observer.observe(element);
        });

        return () => observer.disconnect();
    }, [routeKey]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || !supportsMotion()) {
            return undefined;
        }

        const context = canvas.getContext("2d");
        if (!context) {
            return undefined;
        }

        const pointer = { x: -9999, y: -9999 };
        let particles = [];
        let width = 0;
        let height = 0;
        let frameId = 0;

        const createParticles = () => {
            const count = Math.min(42, Math.max(18, Math.floor(width / 52)));
            particles = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.45,
                vy: (Math.random() - 0.5) * 0.45,
                size: Math.random() * 2.2 + 1
            }));
        };

        const resizeCanvas = () => {
            const dpr = window.devicePixelRatio || 1;
            width = window.innerWidth;
            height = window.innerHeight;

            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            context.setTransform(dpr, 0, 0, dpr, 0, 0);

            createParticles();
        };

        const drawGlow = () => {
            const gradientOne = context.createRadialGradient(width * 0.18, height * 0.22, 0, width * 0.18, height * 0.22, width * 0.35);
            gradientOne.addColorStop(0, "rgba(83, 225, 200, 0.13)");
            gradientOne.addColorStop(1, "rgba(83, 225, 200, 0)");

            const gradientTwo = context.createRadialGradient(width * 0.82, height * 0.18, 0, width * 0.82, height * 0.18, width * 0.28);
            gradientTwo.addColorStop(0, "rgba(255, 184, 92, 0.10)");
            gradientTwo.addColorStop(1, "rgba(255, 184, 92, 0)");

            context.fillStyle = gradientOne;
            context.fillRect(0, 0, width, height);
            context.fillStyle = gradientTwo;
            context.fillRect(0, 0, width, height);
        };

        const animate = () => {
            context.clearRect(0, 0, width, height);
            drawGlow();

            particles.forEach((particle, index) => {
                particle.x += particle.vx;
                particle.y += particle.vy;

                if (particle.x < 0 || particle.x > width) {
                    particle.vx *= -1;
                }

                if (particle.y < 0 || particle.y > height) {
                    particle.vy *= -1;
                }

                const dxPointer = particle.x - pointer.x;
                const dyPointer = particle.y - pointer.y;
                const distanceToPointer = Math.hypot(dxPointer, dyPointer);

                if (distanceToPointer < 140) {
                    particle.x += dxPointer * 0.008;
                    particle.y += dyPointer * 0.008;
                }

                context.beginPath();
                context.fillStyle = "rgba(144, 196, 255, 0.5)";
                context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                context.fill();

                for (let otherIndex = index + 1; otherIndex < particles.length; otherIndex += 1) {
                    const other = particles[otherIndex];
                    const distance = Math.hypot(particle.x - other.x, particle.y - other.y);

                    if (distance < 120) {
                        context.beginPath();
                        context.strokeStyle = `rgba(114, 168, 255, ${0.15 - distance / 900})`;
                        context.lineWidth = 1;
                        context.moveTo(particle.x, particle.y);
                        context.lineTo(other.x, other.y);
                        context.stroke();
                    }
                }
            });

            frameId = window.requestAnimationFrame(animate);
        };

        const handlePointerMove = (event) => {
            pointer.x = event.clientX;
            pointer.y = event.clientY;
        };

        const handlePointerOut = (event) => {
            if (event.relatedTarget === null) {
                pointer.x = -9999;
                pointer.y = -9999;
            }
        };

        resizeCanvas();
        animate();

        window.addEventListener("resize", resizeCanvas);
        window.addEventListener("pointermove", handlePointerMove);
        document.addEventListener("pointerout", handlePointerOut);

        return () => {
            window.cancelAnimationFrame(frameId);
            window.removeEventListener("resize", resizeCanvas);
            window.removeEventListener("pointermove", handlePointerMove);
            document.removeEventListener("pointerout", handlePointerOut);
        };
    }, [canvasRef]);
}
