import { Phone, MapPin, Clock, Instagram, ArrowUpRight, Mail } from "lucide-react";
import { BUSINESS } from "../../lib/menuData";
import { useReveal } from "../../lib/useReveal";

export const Contact = () => {
    const ref = useReveal();
    return (
        <section
            id="contact"
            data-testid="contact-section"
            ref={ref}
            className="reveal relative py-24 md:py-32"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
                    <div className="lg:col-span-5">
                        <span className="text-xs tracking-[0.3em] uppercase text-ink-600">— Find us</span>
                        <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.05] tracking-tight text-ink-900">
                            Eight floors up,<br />
                            <span className="italic text-[#E0A995]">always open arms.</span>
                        </h2>

                        <div className="mt-10 space-y-7">
                            <div className="flex items-start gap-4">
                                <div className="w-11 h-11 rounded-full bg-pastel-sand/50 flex items-center justify-center shrink-0">
                                    <MapPin className="w-5 h-5 text-ink-900" strokeWidth={1.4} />
                                </div>
                                <div>
                                    <div className="text-xs tracking-[0.25em] uppercase text-ink-600">Address</div>
                                    <div className="font-serif text-xl text-ink-900 mt-1 leading-snug">{BUSINESS.location}</div>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-11 h-11 rounded-full bg-pastel-peach/50 flex items-center justify-center shrink-0">
                                    <Phone className="w-5 h-5 text-ink-900" strokeWidth={1.4} />
                                </div>
                                <div>
                                    <div className="text-xs tracking-[0.25em] uppercase text-ink-600">Phone</div>
                                    <a
                                        href={BUSINESS.phoneLink}
                                        data-testid="contact-phone"
                                        className="font-serif text-xl text-ink-900 mt-1 hover:text-[#E0A995] transition block"
                                    >
                                        {BUSINESS.phone}
                                    </a>
                                    <a
                                        href={BUSINESS.phone2Link}
                                        data-testid="contact-phone-2"
                                        className="font-serif text-xl text-ink-900 hover:text-[#E0A995] transition block"
                                    >
                                        {BUSINESS.phone2}
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-11 h-11 rounded-full bg-pastel-sage/50 flex items-center justify-center shrink-0">
                                    <Clock className="w-5 h-5 text-ink-900" strokeWidth={1.4} />
                                </div>
                                <div>
                                    <div className="text-xs tracking-[0.25em] uppercase text-ink-600">Hours</div>
                                    <div className="font-serif text-xl text-ink-900 mt-1">{BUSINESS.hours}</div>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-11 h-11 rounded-full bg-pastel-terracotta/40 flex items-center justify-center shrink-0">
                                    <Mail className="w-5 h-5 text-ink-900" strokeWidth={1.4} />
                                </div>
                                <div className="min-w-0">
                                    <div className="text-xs tracking-[0.25em] uppercase text-ink-600">Email</div>
                                    <a
                                        href={BUSINESS.emailLink}
                                        data-testid="contact-email"
                                        className="font-serif text-xl text-ink-900 mt-1 hover:text-[#E0A995] transition block break-all"
                                    >
                                        {BUSINESS.email}
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="mt-10 flex flex-wrap gap-3">
                            <a
                                href={BUSINESS.instagram}
                                target="_blank"
                                rel="noreferrer"
                                data-testid="contact-instagram-btn"
                                className="inline-flex items-center gap-2 border border-ink-900/80 hover:bg-pastel-peach/50 text-ink-900 px-5 py-2.5 rounded-full text-sm transition"
                            >
                                <Instagram className="w-4 h-4" strokeWidth={1.5} /> Instagram
                            </a>
                            <a
                                href={BUSINESS.zomato}
                                target="_blank"
                                rel="noreferrer"
                                data-testid="contact-zomato-btn"
                                className="inline-flex items-center gap-2 bg-pastel-terracotta/60 hover:bg-pastel-terracotta text-ink-900 px-5 py-2.5 rounded-full text-sm transition"
                            >
                                Order on Zomato <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                            </a>
                        </div>
                    </div>

                    <div className="lg:col-span-7">
                        <div
                            data-testid="contact-map"
                            className="rounded-3xl overflow-hidden border border-cream-400 shadow-[0_30px_60px_-20px_rgba(28,27,26,0.15)] aspect-[4/3] lg:aspect-[5/4]"
                        >
                            <iframe
                                title="Top of The Town location"
                                src={BUSINESS.mapEmbed}
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="strict-origin-when-cross-origin"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
