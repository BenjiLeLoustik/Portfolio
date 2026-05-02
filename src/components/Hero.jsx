import { useEffect, useState } from "react";
import Badge from "./ui/Badge";
import { hero } from "../data/portfolioData";

function Typewriter({ text, speed = 40 }) {
    const [displayed, setDisplayed] = useState("");
    const [done, setDone] = useState(false);

    useEffect(() => {
        let i = 0;
        setDisplayed("");
        setDone(false);
        const interval = setInterval(() => {
            setDisplayed(text.slice(0, i + 1));
            i++;
            if (i >= text.length) {
                clearInterval(interval);
                setDone(true);
            }
        }, speed);
        return () => clearInterval(interval);
    }, [text, speed]);

    return (
        <span>
            {displayed}
            {!done && (
                <span className="inline-block w-0.5 h-8 bg-indigo-500 dark:bg-indigo-400 ml-1 animate-pulse align-middle" />
            )}
        </span>
    );
}

export default function Hero() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        const t = setTimeout(() => setMounted(true), 100);
        return () => clearTimeout(t);
    }, []);

    return (
        <section
            id="hero"
            className="relative min-h-screen flex flex-col justify-center px-6 overflow-hidden"
        >
            {/* Background grid */}
            <div
                className="absolute inset-0 opacity-[0.03] dark:opacity-[0.04]"
                style={{
                    backgroundImage:
                        "linear-gradient(#6366f1 1px, transparent 1px), linear-gradient(90deg, #6366f1 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                }}
            />

            {/* Glow */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-400/10 dark:bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-5xl mx-auto w-full pt-24">
                {/* Available badge */}
                <div className={`transition-all duration-700 delay-100 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                    {hero.available && (
                        <div className="flex items-center gap-2 mb-8">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                            </span>
                            <Badge variant="available">Disponible pour de nouveaux projets</Badge>
                        </div>
                    )}
                </div>

                {/* Name */}
                <div className={`transition-all duration-700 delay-200 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                    <p className="font-mono text-indigo-500 dark:text-indigo-400 text-sm tracking-widest uppercase mb-4">
                        Bonjour, je suis
                    </p>
                    <h1 className="text-5xl md:text-7xl font-black text-zinc-900 dark:text-white leading-none tracking-tight mb-6">
                        {hero.name.split(" ").map((word, i) => (
                            <span key={i} className={i === 1 ? "text-indigo-500 dark:text-indigo-400" : ""}>
                                {word}{" "}
                            </span>
                        ))}
                    </h1>
                </div>

                {/* Tagline typewriter */}
                <div className={`transition-all duration-700 delay-300 ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                    <p className="text-xl md:text-2xl text-zinc-600 dark:text-zinc-300 font-medium max-w-2xl mb-3 min-h-[3rem]">
                        {mounted && <Typewriter text={hero.tagline} speed={35} />}
                    </p>
                    <p className="text-zinc-400 dark:text-zinc-500 text-base font-mono">{hero.sub}</p>
                </div>

                {/* CTAs */}
                <div className={`flex flex-wrap gap-4 mt-12 transition-all duration-700 delay-[500ms] ${mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                    <a
                        href="#projects"
                        className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/25"
                    >
                        Voir mes projets →
                    </a>
                    <a
                        href="#contact"
                        className="px-6 py-3 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-semibold rounded-xl border border-zinc-200 dark:border-zinc-700 transition-all duration-200 hover:-translate-y-0.5"
                    >
                        Me contacter
                    </a>
                </div>

                {/* Scroll hint */}
                <div className={`mt-24 flex items-center gap-3 text-zinc-400 dark:text-zinc-600 text-xs font-mono transition-all duration-700 delay-700 ${mounted ? "opacity-100" : "opacity-0"}`}>
                    <div className="w-px h-8 bg-zinc-300 dark:bg-zinc-700" />
                    scroll
                </div>
            </div>
        </section>
    );
}