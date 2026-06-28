import { useState } from "react";
import axios from "axios";
import { CheckCircle2, ArrowUpRight, Loader2 } from "lucide-react";
import { useReveal } from "../../lib/useReveal";
import { BUSINESS } from "../../lib/menuData";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const initialForm = {
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "19:00",
    guests: 2,
    notes: ""
};

export const Reservation = () => {
    const ref = useReveal();
    const [form, setForm] = useState(initialForm);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState("idle"); // idle | loading | success | error

    const update = (k, v) => {
        setForm((f) => ({ ...f, [k]: v }));
        setErrors((e) => ({ ...e, [k]: "" }));
    };

    const validate = () => {
        const e = {};
        if (!form.name || form.name.trim().length < 2) e.name = "Please enter your name.";
        if (!form.phone || !/^[0-9+\-\s()]{7,20}$/.test(form.phone)) e.phone = "Enter a valid phone number.";
        if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email.";
        if (!form.date) e.date = "Pick a date.";
        if (!form.time) e.time = "Pick a time.";
        if (!form.guests || form.guests < 1) e.guests = "At least 1 guest.";
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const onSubmit = async (ev) => {
        ev.preventDefault();
        if (!validate()) return;
        setStatus("loading");
        try {
            await axios.post(`${API}/reservations`, {
                ...form,
                guests: Number(form.guests),
                email: form.email || null,
                notes: form.notes || null
            });
            setStatus("success");
            setForm(initialForm);
            setTimeout(() => setStatus("idle"), 6000);
        } catch (err) {
            console.error(err);
            setStatus("error");
            setTimeout(() => setStatus("idle"), 5000);
        }
    };

    return (
        <section
            id="reserve"
            data-testid="reservation-section"
            ref={ref}
            className="reveal relative py-24 md:py-32 bg-cream-300/40"
        >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                    <div className="lg:col-span-5">
                        <span className="text-xs tracking-[0.3em] uppercase text-ink-600">— Reservations</span>
                        <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.05] tracking-tight text-ink-900">
                            Save your <span className="italic text-[#E0A995]">favourite table.</span>
                        </h2>
                        <p className="mt-6 text-base md:text-lg text-ink-600 font-light leading-relaxed">
                            Tell us when and how many. We will reserve the right spot — rooftop
                            edge, indoor lounge or beside the brewery — and confirm shortly.
                        </p>

                        <div className="mt-10 space-y-5 border-l border-cream-400 pl-6">
                            <div>
                                <div className="text-xs tracking-[0.25em] uppercase text-ink-600">Open daily</div>
                                <div className="font-serif text-xl text-ink-900 mt-1">11:00 AM – 11:00 PM</div>
                            </div>
                            <div>
                                <div className="text-xs tracking-[0.25em] uppercase text-ink-600">Phone</div>
                                <a href={BUSINESS.phoneLink} className="font-serif text-xl text-ink-900 mt-1 hover:text-[#E0A995] transition block">{BUSINESS.phone}</a>
                                <a href={BUSINESS.phone2Link} className="font-serif text-xl text-ink-900 hover:text-[#E0A995] transition block">{BUSINESS.phone2}</a>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-7 relative">
                        {status === "success" ? (
                            <div
                                data-testid="reservation-success"
                                className="bg-cream-50 border border-cream-400 rounded-3xl p-10 md:p-14 text-center"
                            >
                                <div className="w-16 h-16 rounded-full bg-pastel-sage/40 flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle2 className="w-8 h-8 text-ink-900" strokeWidth={1.5} />
                                </div>
                                <h3 className="font-serif text-3xl md:text-4xl text-ink-900 mb-3">
                                    Your table is on its way to being saved.
                                </h3>
                                <p className="text-ink-600 max-w-md mx-auto">
                                    Thank you for choosing Top of The Town. Our team will reach
                                    out shortly on the number you shared to confirm. For instant
                                    bookings, call <a href="tel:+919116003099" className="underline">+91 91160 03099</a>.
                                </p>
                            </div>
                        ) : (
                            <form
                                onSubmit={onSubmit}
                                data-testid="reservation-form"
                                className="bg-cream-50 border border-cream-400 rounded-3xl p-8 md:p-12 space-y-6"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="text-xs tracking-[0.2em] uppercase text-ink-600">Full name</label>
                                        <input
                                            data-testid="form-name"
                                            type="text"
                                            className="underline-input"
                                            placeholder="Your name"
                                            value={form.name}
                                            onChange={(e) => update("name", e.target.value)}
                                        />
                                        {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name}</p>}
                                    </div>
                                    <div>
                                        <label className="text-xs tracking-[0.2em] uppercase text-ink-600">Phone</label>
                                        <input
                                            data-testid="form-phone"
                                            type="tel"
                                            className="underline-input"
                                            placeholder="+91 ..."
                                            value={form.phone}
                                            onChange={(e) => update("phone", e.target.value)}
                                        />
                                        {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone}</p>}
                                    </div>
                                </div>

                                <div>
                                    <label className="text-xs tracking-[0.2em] uppercase text-ink-600">Email (optional)</label>
                                    <input
                                        data-testid="form-email"
                                        type="email"
                                        className="underline-input"
                                        placeholder="you@example.com"
                                        value={form.email}
                                        onChange={(e) => update("email", e.target.value)}
                                    />
                                    {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div>
                                        <label className="text-xs tracking-[0.2em] uppercase text-ink-600">Date</label>
                                        <input
                                            data-testid="form-date"
                                            type="date"
                                            className="underline-input"
                                            min={new Date().toISOString().split("T")[0]}
                                            value={form.date}
                                            onChange={(e) => update("date", e.target.value)}
                                        />
                                        {errors.date && <p className="text-xs text-red-700 mt-1">{errors.date}</p>}
                                    </div>
                                    <div>
                                        <label className="text-xs tracking-[0.2em] uppercase text-ink-600">Time</label>
                                        <input
                                            data-testid="form-time"
                                            type="time"
                                            className="underline-input"
                                            value={form.time}
                                            onChange={(e) => update("time", e.target.value)}
                                        />
                                        {errors.time && <p className="text-xs text-red-700 mt-1">{errors.time}</p>}
                                    </div>
                                    <div>
                                        <label className="text-xs tracking-[0.2em] uppercase text-ink-600">Guests</label>
                                        <input
                                            data-testid="form-guests"
                                            type="number"
                                            min={1}
                                            max={30}
                                            className="underline-input"
                                            value={form.guests}
                                            onChange={(e) => update("guests", e.target.value)}
                                        />
                                        {errors.guests && <p className="text-xs text-red-700 mt-1">{errors.guests}</p>}
                                    </div>
                                </div>

                                <div>
                                    <label className="text-xs tracking-[0.2em] uppercase text-ink-600">Special requests (optional)</label>
                                    <input
                                        data-testid="form-notes"
                                        type="text"
                                        className="underline-input"
                                        placeholder="Anniversary, window seat, allergy notes..."
                                        value={form.notes}
                                        onChange={(e) => update("notes", e.target.value)}
                                    />
                                </div>

                                {status === "error" && (
                                    <p data-testid="reservation-error" className="text-sm text-red-700">
                                        Something went wrong. Please try again or call us at +91 91160 03099.
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    data-testid="reservation-submit-btn"
                                    disabled={status === "loading"}
                                    className="mt-4 inline-flex items-center gap-3 bg-ink-900 hover:bg-[#3D3A38] disabled:opacity-60 text-cream-100 px-8 py-4 rounded-full text-sm tracking-wide transition-all hover:-translate-y-0.5"
                                >
                                    {status === "loading" ? (
                                        <>
                                            <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
                                        </>
                                    ) : (
                                        <>
                                            Confirm reservation
                                            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};
