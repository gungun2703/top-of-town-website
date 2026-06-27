import { useReveal } from "../../lib/useReveal";

export const About = () => {
    const ref = useReveal();
    return (
        <section
            id="about"
            data-testid="about-section"
            ref={ref}
            className="reveal relative py-24 md:py-32"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                    <div className="lg:col-span-5 order-2 lg:order-1 relative">
                        <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
                            <img
                                src="https://customer-assets.emergentagent.com/job_craft-beer-bistro-1/artifacts/uo61clvs_TOT4.jpeg"
                                alt="Top of The Town in-house brewery and bar"
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-10 -right-4 md:-right-12 bg-cream-100 px-7 py-6 rounded-2xl shadow-xl border border-cream-400 max-w-[260px]">
                            <div className="font-serif text-4xl text-ink-900 leading-none">439+</div>
                            <div className="mt-2 text-xs tracking-[0.2em] uppercase text-ink-600">
                                Five-star moments shared
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-7 order-1 lg:order-2">
                        <span className="text-xs tracking-[0.3em] uppercase text-ink-600">
                            — Our story
                        </span>
                        <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.05] tracking-tight text-ink-900">
                            Where the <span className="italic text-[#E0A995]">skyline</span> meets a slow Sunday plate.
                        </h2>
                        <p className="mt-7 text-lg text-ink-600 font-light leading-relaxed">
                            <span className="font-serif text-5xl float-left mr-2 leading-none text-ink-900">T</span>
                            op of The Town began with a simple idea — that great food, fresh
                            beer and a rooftop view should not be reserved for the metro.
                            Eight floors above Regent Square Mall, we brew our own American
                            craft beer in-house, light the tandoor at sunset, and let the
                            Neemrana breeze do the rest.
                        </p>
                        <p className="mt-5 text-lg text-ink-600 font-light leading-relaxed">
                            From corporate offsites to anniversary dinners, weekend live music
                            to lazy outdoor brunches — we have built a home for moments worth
                            looking up for.
                        </p>

                        <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
                            <div>
                                <div className="font-serif text-3xl text-ink-900">4.6★</div>
                                <div className="text-xs tracking-wider uppercase text-ink-600 mt-1">Rating</div>
                            </div>
                            <div>
                                <div className="font-serif text-3xl text-ink-900">8F</div>
                                <div className="text-xs tracking-wider uppercase text-ink-600 mt-1">Rooftop</div>
                            </div>
                            <div>
                                <div className="font-serif text-3xl text-ink-900">11–11</div>
                                <div className="text-xs tracking-wider uppercase text-ink-600 mt-1">Open daily</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
