import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { BUSINESS } from "../../lib/menuData";

const links = [
    { href: "#about", label: "About" },
    { href: "#menu", label: "Menu" },
    { href: "#services", label: "Experience" },
    { href: "#gallery", label: "Gallery" },
    { href: "#contact", label: "Contact" }
];

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            data-testid="site-navbar"
            className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
                scrolled
                    ? "bg-[#FBF9F6]/85 backdrop-blur-xl border-b border-cream-400/50 py-3"
                    : "bg-transparent py-5"
            }`}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
                <a
                    href="#top"
                    data-testid="navbar-logo"
                    className="flex flex-col leading-tight"
                >
                    <span className="font-serif text-2xl md:text-[28px] font-medium tracking-tight text-ink-900">
                        Top of The Town
                    </span>
                    <span className="text-[10px] md:text-xs tracking-[0.25em] uppercase text-ink-600">
                        Neemrana · Skybar
                    </span>
                </a>

                <nav className="hidden md:flex items-center gap-9">
                    {links.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            data-testid={`nav-link-${l.label.toLowerCase()}`}
                            className="text-sm tracking-wide text-ink-900 hover:text-[#E0A995] transition-colors font-normal"
                        >
                            {l.label}
                        </a>
                    ))}
                </nav>

                <div className="hidden md:flex items-center gap-3">
                    <a
                        href={BUSINESS.phoneLink}
                        data-testid="navbar-call-btn"
                        className="flex items-center gap-2 text-sm text-ink-900 hover:text-[#E0A995] transition"
                    >
                        <Phone className="w-4 h-4" strokeWidth={1.5} />
                        <span className="hidden lg:inline">{BUSINESS.phone}</span>
                    </a>
                    <a
                        href="#reserve"
                        data-testid="navbar-reserve-btn"
                        className="bg-ink-900 hover:bg-[#3D3A38] text-cream-100 text-sm tracking-wide px-5 py-2.5 rounded-full transition-all hover:-translate-y-0.5"
                    >
                        Reserve a table
                    </a>
                </div>

                <button
                    onClick={() => setOpen(true)}
                    data-testid="navbar-mobile-open"
                    aria-label="Open menu"
                    className="md:hidden p-2 text-ink-900"
                >
                    <Menu className="w-6 h-6" strokeWidth={1.5} />
                </button>
            </div>

            {/* Mobile menu */}
            {open && (
                <div
                    data-testid="navbar-mobile-panel"
                    className="md:hidden fixed inset-0 z-50 bg-[#FBF9F6] flex flex-col"
                >
                    <div className="flex items-center justify-between px-6 py-5 border-b border-cream-400/60">
                        <span className="font-serif text-2xl">Top of The Town</span>
                        <button
                            data-testid="navbar-mobile-close"
                            onClick={() => setOpen(false)}
                            aria-label="Close menu"
                            className="p-2"
                        >
                            <X className="w-6 h-6" strokeWidth={1.5} />
                        </button>
                    </div>
                    <div className="flex-1 flex flex-col justify-center px-8 gap-6">
                        {links.map((l) => (
                            <a
                                key={l.href}
                                href={l.href}
                                onClick={() => setOpen(false)}
                                data-testid={`mobile-nav-${l.label.toLowerCase()}`}
                                className="font-serif text-4xl text-ink-900 hover:text-[#E0A995] transition"
                            >
                                {l.label}
                            </a>
                        ))}
                        <a
                            href="#reserve"
                            onClick={() => setOpen(false)}
                            data-testid="mobile-nav-reserve"
                            className="mt-6 inline-flex items-center justify-center bg-ink-900 text-cream-100 px-6 py-4 rounded-full text-base"
                        >
                            Reserve a table
                        </a>
                        <a
                            href={BUSINESS.phoneLink}
                            data-testid="mobile-nav-call"
                            className="inline-flex items-center justify-center gap-2 border border-ink-900 text-ink-900 px-6 py-4 rounded-full text-base"
                        >
                            <Phone className="w-4 h-4" strokeWidth={1.5} /> {BUSINESS.phone}
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
};
