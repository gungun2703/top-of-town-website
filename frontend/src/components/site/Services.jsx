import { Beer, Sunset, Utensils, Music, Users, Trees } from "lucide-react";
import { services } from "../../lib/menuData";
import { useReveal } from "../../lib/useReveal";

const iconMap = { Beer, Sunset, Utensils, Music, Users, Trees };

export const Services = () => {
    const ref = useReveal();
    return (
        <section
            id="services"
            data-testid="services-section"
            ref={ref}
            className="reveal relative py-24 md:py-32 bg-cream-200/70"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
                    <div>
                        <span className="text-xs tracking-[0.3em] uppercase text-ink-600">
                            — The experience
                        </span>
                        <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.05] tracking-tight text-ink-900 max-w-2xl">
                            Six reasons people come back, <span className="italic text-[#E0A995]">twice a week.</span>
                        </h2>
                    </div>
                    <p className="text-base text-ink-600 max-w-xs">
                        Every floor up here was designed for a different kind of evening.
                        Choose yours.
                    </p>
                </div>

                <div
                    data-testid="services-grid"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
                >
                    {services.map((s, i) => {
                        const Icon = iconMap[s.icon];
                        return (
                            <div
                                key={s.title}
                                data-testid={`service-card-${i}`}
                                className={`group relative ${s.color} rounded-3xl p-8 md:p-10 border border-cream-400/60 hover:-translate-y-1 transition-all duration-500 overflow-hidden`}
                            >
                                <div className="w-14 h-14 rounded-full bg-cream-100 flex items-center justify-center mb-6 shadow-sm">
                                    <Icon className="w-6 h-6 text-ink-900" strokeWidth={1.4} />
                                </div>
                                <h3 className="font-serif text-2xl text-ink-900 mb-3 leading-tight">
                                    {s.title}
                                </h3>
                                <p className="text-ink-600 text-sm leading-relaxed font-light">
                                    {s.desc}
                                </p>
                                <span className="absolute top-6 right-6 font-serif italic text-2xl text-ink-900/30">
                                    0{i + 1}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
