import { useEffect, useRef } from "react";

// Adds 'in-view' class once element scrolls into view.
export function useReveal(threshold = 0.15) {
    const ref = useRef(null);

    useEffect(() => {
        const node = ref.current;
        if (!node) return;

        const obs = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("in-view");
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold }
        );

        obs.observe(node);
        return () => obs.disconnect();
    }, [threshold]);

    return ref;
}
