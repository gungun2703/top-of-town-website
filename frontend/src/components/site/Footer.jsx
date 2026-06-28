import { Instagram, Phone, MapPin, Mail, ArrowUpRight } from "lucide-react";
import { BUSINESS } from "../../lib/menuData";

export const Footer = () => {
    return (
        <footer
            data-testid="site-footer"
            className="relative bg-ink-900 text-cream-100"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-24">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                    <div className="md:col-span-6">
                        <h3 className="font-serif text-5xl md:text-7xl font-light leading-none tracking-tight">
                            Top of <br />
                            <span className="italic text-[#E0A995]">The Town.</span>
                        </h3>
                        <p className="mt-6 max-w-md text-cream-100/70 font-light text-base">
                            A brewery, restaurant and skybar perched eight floors above
                            Neemrana. Open every day, golden every sunset.
                        </p>
                    </div>

                    <div className="md:col-span-3">
                        <div className="text-xs tracking-[0.25em] uppercase text-cream-100/50 mb-5">Visit</div>
                        <div className="flex items-start gap-3 mb-3">
                            <MapPin className="w-4 h-4 mt-1 text-[#E0A995]" strokeWidth={1.5} />
                            <span className="text-sm text-cream-100/80">{BUSINESS.location}</span>
                        </div>
                        <a href={BUSINESS.phoneLink} className="flex items-center gap-3 text-sm text-cream-100/80 hover:text-[#E0A995] transition mb-2">
                            <Phone className="w-4 h-4 text-[#E0A995]" strokeWidth={1.5} />
                            {BUSINESS.phone}
                        </a>
                        <a href={BUSINESS.phone2Link} data-testid="footer-phone-2" className="flex items-center gap-3 text-sm text-cream-100/80 hover:text-[#E0A995] transition mb-3">
                            <Phone className="w-4 h-4 text-[#E0A995]" strokeWidth={1.5} />
                            {BUSINESS.phone2}
                        </a>
                        <a href={BUSINESS.emailLink} data-testid="footer-email" className="flex items-center gap-3 text-sm text-cream-100/80 hover:text-[#E0A995] transition break-all">
                            <Mail className="w-4 h-4 text-[#E0A995] shrink-0" strokeWidth={1.5} />
                            {BUSINESS.email}
                        </a>
                    </div>

                    <div className="md:col-span-3">
                        <div className="text-xs tracking-[0.25em] uppercase text-cream-100/50 mb-5">Follow & Order</div>
                        <div className="flex flex-col gap-3">
                            <a
                                href={BUSINESS.instagram}
                                target="_blank"
                                rel="noreferrer"
                                data-testid="footer-instagram"
                                className="inline-flex items-center gap-2 text-sm text-cream-100/80 hover:text-[#E0A995] transition"
                            >
                                <Instagram className="w-4 h-4" strokeWidth={1.5} /> @topofthetownneemrana
                            </a>
                            <a
                                href={BUSINESS.zomato}
                                target="_blank"
                                rel="noreferrer"
                                data-testid="footer-zomato"
                                className="inline-flex items-center gap-2 text-sm text-cream-100/80 hover:text-[#E0A995] transition"
                            >
                                Order on Zomato <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-cream-100/10 flex flex-col md:flex-row justify-between gap-4 text-xs text-cream-100/50">
                    <div>© {new Date().getFullYear()} Top of The Town — Neemrana. All rights reserved.</div>
                    <div className="flex gap-6">
                        <a href="#menu" className="hover:text-[#E0A995] transition">Menu</a>
                        <a href="#reserve" className="hover:text-[#E0A995] transition">Reservations</a>
                        <a href="#contact" className="hover:text-[#E0A995] transition">Contact</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
