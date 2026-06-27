import { galleryImages } from "../../lib/menuData";
import { useReveal } from "../../lib/useReveal";

export const Gallery = () => {
    const ref = useReveal();
    return (
        <section
            id="gallery"
            data-testid="gallery-section"
            ref={ref}
            className="reveal relative py-24 md:py-32 bg-cream-200/60"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
                    <div>
                        <span className="text-xs tracking-[0.3em] uppercase text-ink-600">— Gallery</span>
                        <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.05] tracking-tight text-ink-900 max-w-2xl">
                            A few <span className="italic text-[#E0A995]">moments</span>, frozen in golden hour.
                        </h2>
                    </div>
                </div>

                <div
                    data-testid="gallery-grid"
                    className="grid grid-cols-2 md:grid-cols-8 lg:grid-cols-12 auto-rows-[180px] md:auto-rows-[200px] gap-3 md:gap-4"
                >
                    {galleryImages.map((img, i) => (
                        <div
                            key={i}
                            data-testid={`gallery-image-${i}`}
                            className={`relative overflow-hidden rounded-2xl group ${img.span}`}
                        >
                            <img
                                src={img.src}
                                alt={img.alt}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <span className="absolute bottom-4 left-4 text-cream-100 font-serif italic text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                {img.alt}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
