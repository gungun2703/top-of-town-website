import { useState } from "react";
import { menuCategories, BUSINESS } from "../../lib/menuData";
import { useReveal } from "../../lib/useReveal";
import { ArrowUpRight } from "lucide-react";

export const Menu = () => {
    const ref = useReveal();
    const [active, setActive] = useState(menuCategories[0].id);
    const current = menuCategories.find((c) => c.id === active);

    return (
        <section
            id="menu"
            data-testid="menu-section"
            ref={ref}
            className="reveal relative py-24 md:py-32"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12">
                    <div className="lg:col-span-7">
                        <span className="text-xs tracking-[0.3em] uppercase text-ink-600">
                            — The menu
                        </span>
                        <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.05] tracking-tight text-ink-900">
                            From the tandoor, the wok and the brew.
                        </h2>
                    </div>
                    <div className="lg:col-span-5 lg:pt-4">
                        <p className="text-base text-ink-600 font-light leading-relaxed">
                            A curated tasting tour of our signatures. The full menu lives at
                            your table — and is far longer than this page deserves.
                        </p>
                        <div className="mt-5 flex flex-wrap gap-3">
                            <a
                                href={BUSINESS.swiggy}
                                target="_blank"
                                rel="noreferrer"
                                data-testid="menu-swiggy-btn"
                                className="inline-flex items-center gap-2 bg-pastel-peach/70 hover:bg-pastel-peach text-ink-900 px-5 py-2.5 rounded-full text-sm transition"
                            >
                                Order on Swiggy <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                            </a>
                            <a
                                href={BUSINESS.zomato}
                                target="_blank"
                                rel="noreferrer"
                                data-testid="menu-zomato-btn"
                                className="inline-flex items-center gap-2 bg-pastel-terracotta/50 hover:bg-pastel-terracotta/70 text-ink-900 px-5 py-2.5 rounded-full text-sm transition"
                            >
                                Order on Zomato <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Category Tabs */}
                <div
                    data-testid="menu-tabs"
                    className="flex flex-wrap gap-2 md:gap-3 mb-14 border-b border-cream-400 pb-4 overflow-x-auto no-scrollbar"
                >
                    {menuCategories.map((c) => (
                        <button
                            key={c.id}
                            onClick={() => setActive(c.id)}
                            data-testid={`menu-tab-${c.id}`}
                            className={`relative px-5 py-2.5 rounded-full text-sm whitespace-nowrap transition-all ${
                                active === c.id
                                    ? "bg-ink-900 text-cream-100"
                                    : "text-ink-600 hover:text-ink-900 hover:bg-cream-200"
                            }`}
                        >
                            {c.name}
                        </button>
                    ))}
                </div>

                {/* Category content */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-4">
                        <span className="text-xs tracking-[0.3em] uppercase text-[#E0A995]">
                            {current.tagline}
                        </span>
                        <h3 className="mt-3 font-serif text-4xl md:text-5xl text-ink-900 leading-tight">
                            {current.name}
                        </h3>
                        <div className="hidden lg:block mt-8 aspect-square rounded-3xl overflow-hidden">
                            <img
                                src={
                                    current.id === "biryani"
                                        ? "https://images.pexels.com/photos/35539329/pexels-photo-35539329.jpeg"
                                        : current.id === "pizza"
                                        ? "https://images.pexels.com/photos/19786235/pexels-photo-19786235.jpeg"
                                        : current.id === "brewery"
                                        ? "https://images.pexels.com/photos/27623973/pexels-photo-27623973.jpeg"
                                        : current.id === "starters"
                                        ? "https://images.pexels.com/photos/7563033/pexels-photo-7563033.jpeg"
                                        : current.id === "desserts"
                                        ? "https://images.unsplash.com/photo-1551024506-0bccd828d307"
                                        : "https://images.pexels.com/photos/10135116/pexels-photo-10135116.jpeg"
                                }
                                alt={current.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    <div className="lg:col-span-8">
                        <ul className="divide-y divide-cream-400/80">
                            {current.items.map((item, i) => (
                                <li
                                    key={item.name}
                                    data-testid={`menu-item-${current.id}-${i}`}
                                    className="py-6 md:py-7 group"
                                >
                                    <div className="flex items-baseline gap-2">
                                        <div className="flex items-center gap-3 flex-wrap">
                                            <h4 className="font-serif text-xl md:text-2xl text-ink-900">
                                                {item.name}
                                            </h4>
                                            <span className={`inline-block w-2.5 h-2.5 border ${item.veg ? "border-green-700 bg-green-700/20" : "border-red-700 bg-red-700/20"}`} aria-label={item.veg ? "Vegetarian" : "Non-vegetarian"} />
                                            {item.signature && (
                                                <span className="text-[10px] tracking-[0.2em] uppercase bg-pastel-peach/60 text-ink-900 px-2.5 py-1 rounded-full">
                                                    Signature
                                                </span>
                                            )}
                                        </div>
                                        <span className="dotted-leader hidden md:block" />
                                        <span className="font-serif text-xl md:text-2xl text-ink-900 whitespace-nowrap">
                                            {item.price ? `₹${item.price}` : item.label}
                                        </span>
                                    </div>
                                    <p className="mt-2 text-ink-600 text-sm md:text-base font-light leading-relaxed max-w-2xl">
                                        {item.desc}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};
