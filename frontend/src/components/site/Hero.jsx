import { ArrowUpRight, Star, MapPin } from "lucide-react";
import { BUSINESS } from "../../lib/menuData";

export const Hero = () => {
    return (
        <section
            id="top"
            data-testid="hero-section"
            className="relative min-h-[100svh] pt-24 md:pt-28 pb-12 overflow-hidden"
        >
            {/* Editorial header line */}
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="flex items-center gap-3 mb-8 md:mb-10">
                    <span className="text-xs tracking-[0.3em] uppercase text-ink-600">
                        Est. Neemrana · 8th Floor · Regent Square Mall
                    </span>
                    <span className="hidden md:block flex-1 h-px bg-cream-400" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
                    {/* Headline */}
                    <div className="lg:col-span-7">
                        <h1
                            data-testid="hero-heading"
                            className="font-serif text-[44px] sm:text-6xl lg:text-[88px] leading-[0.95] tracking-tight text-ink-900 font-light"
                        >
                            Rooftop nights,<br />
                            <span className="italic font-light text-[#E0A995]">freshly brewed</span><br />
                            Neemrana memories.
                        </h1>
                        <p className="mt-7 max-w-xl text-base md:text-lg text-ink-600 font-light leading-relaxed">
                            A brewery, restaurant and skybar perched eight floors above
                            Neemrana — pouring American craft beer, plating multi-cuisine
                            comfort, and bottling sundowner views you will keep returning for.
                        </p>

                        <div className="mt-9 flex flex-wrap items-center gap-3">
                            <a
                                href="#reserve"
                                data-testid="hero-reserve-btn"
                                className="group inline-flex items-center gap-3 bg-ink-900 hover:bg-[#3D3A38] text-cream-100 px-7 py-4 rounded-full text-sm tracking-wide transition-all hover:-translate-y-0.5"
                            >
                                Reserve a table
                                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" strokeWidth={1.5} />
                            </a>
                            <a
                                href="#menu"
                                data-testid="hero-menu-btn"
                                className="inline-flex items-center gap-2 border border-ink-900/80 hover:bg-pastel-peach/60 text-ink-900 px-7 py-4 rounded-full text-sm tracking-wide transition-all"
                            >
                                Explore the menu
                            </a>
                            <a
                                href={BUSINESS.swiggy}
                                target="_blank"
                                rel="noreferrer"
                                data-testid="hero-order-btn"
                                className="text-sm underline underline-offset-4 text-ink-600 hover:text-ink-900 transition"
                            >
                                Order online →
                            </a>
                        </div>

                        {/* Rating row */}
                        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                            <div className="flex items-center gap-2">
                                <div className="flex">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-[#E0A995] text-[#E0A995]" />
                                    ))}
                                </div>
                                <span className="text-sm text-ink-600">
                                    <span className="text-ink-900 font-medium">{BUSINESS.rating}</span> · {BUSINESS.reviews} Google reviews
                                </span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-ink-600">
                                <MapPin className="w-4 h-4" strokeWidth={1.5} />
                                Regent Square Mall, Neemrana
                            </div>
                        </div>
                    </div>

                    {/* Image stack */}
                    <div className="lg:col-span-5 relative">
                        <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_30px_60px_-20px_rgba(28,27,26,0.25)]">
                            <img
                                src="https://customer-assets.emergentagent.com/job_craft-beer-bistro-1/artifacts/r7glhf9y_TOT1.jpeg"
                                alt="Top of The Town rooftop pool, outdoor seating with sky view"
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/30 via-transparent to-transparent" />
                            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                                <span className="font-serif italic text-cream-100 text-lg">
                                    Sundowner hour, 8th floor
                                </span>
                            </div>
                        </div>
                        <div className="hidden md:block absolute -bottom-10 -left-12 w-44 h-44 rounded-3xl overflow-hidden border-[6px] border-cream-100 shadow-xl">
                            <img
                                src="https://customer-assets.emergentagent.com/job_craft-beer-bistro-1/artifacts/uo61clvs_TOT4.jpeg"
                                alt="In-house brewery bar with hanging glasses"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom marquee strip */}
            <div className="mt-20 md:mt-28 border-y border-cream-400 bg-cream-200/60 py-5 overflow-hidden">
                <div className="marquee-track flex gap-10 whitespace-nowrap">
                    {[...Array(2)].map((_, dup) => (
                        <div key={dup} className="flex items-center gap-10 shrink-0">
                            {[
                                "Fresh in-house brewery",
                                "Rooftop skybar",
                                "Live music nights",
                                "Outdoor seating",
                                "Multi-cuisine kitchen",
                                "Corporate parties",
                                "Open 11 am – 11 pm"
                            ].map((t) => (
                                <span key={t + dup} className="font-serif italic text-2xl md:text-3xl text-ink-900/80 flex items-center gap-10">
                                    {t}
                                    <span className="text-[#E0A995]">✦</span>
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
