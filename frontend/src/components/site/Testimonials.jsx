import { Star, Quote } from "lucide-react";
import { testimonials } from "../../lib/menuData";
import { useReveal } from "../../lib/useReveal";

export const Testimonials = () => {
    const ref = useReveal();
    return (
        <section
            id="testimonials"
            data-testid="testimonials-section"
            ref={ref}
            className="reveal relative py-24 md:py-32"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="text-center max-w-3xl mx-auto mb-14">
                    <span className="text-xs tracking-[0.3em] uppercase text-ink-600">— Loved by Neemrana</span>
                    <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.05] tracking-tight text-ink-900">
                        4.6 stars, <span className="italic text-[#E0A995]">439 stories.</span>
                    </h2>
                </div>

                <div
                    data-testid="testimonials-grid"
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
                >
                    {testimonials.map((t, i) => (
                        <article
                            key={t.name}
                            data-testid={`testimonial-${i}`}
                            className="relative bg-cream-50 rounded-3xl p-8 md:p-10 border border-cream-400 hover:-translate-y-1 transition-transform duration-500"
                        >
                            <Quote className="w-8 h-8 text-[#E0A995] mb-5" strokeWidth={1.2} />
                            <p className="font-serif italic text-lg md:text-xl leading-relaxed text-ink-900">
                                &ldquo;{t.text}&rdquo;
                            </p>
                            <div className="mt-8 flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-pastel-sand/70 flex items-center justify-center font-serif text-xl text-ink-900">
                                    {t.name.charAt(0)}
                                </div>
                                <div>
                                    <div className="text-sm font-medium text-ink-900">{t.name}</div>
                                    <div className="text-xs text-ink-600">{t.role}</div>
                                </div>
                                <div className="ml-auto flex">
                                    {[...Array(t.rating)].map((_, j) => (
                                        <Star key={j} className="w-3.5 h-3.5 fill-[#E0A995] text-[#E0A995]" />
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};
