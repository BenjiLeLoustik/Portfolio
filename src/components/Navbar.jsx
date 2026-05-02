import { useEffect, useState } from "react";
import { useTheme } from "../hooks/useTheme";

const links = [
    { label: "À propos", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projets", href: "#projects" },
    { label: "Expérience", href: "#experience" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const { dark, toggle } = useTheme();
    const [scrolled, setScrolled] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 40);
            const docH = document.documentElement.scrollHeight - window.innerHeight;
            setProgress(docH > 0 ? (window.scrollY / docH) * 100 : 0);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <>
            {/* Progress bar */}
            <div
                className="fixed top-0 left-0 z-50 h-[2px] bg-indigo-500 transition-all duration-100"
                style={{ width: `${progress}%` }}
            />

            <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
                scrolled
                    ? "bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-zinc-200/80 dark:border-zinc-800/60"
                    : "bg-transparent"
            }`}>
                <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
                    {/* Logo */}
                    <a
                        href="#hero"
                        className="font-mono text-sm font-bold text-zinc-900 dark:text-white tracking-wider hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors"
                    >
                        BB<span className="text-indigo-500">.</span>dev
                    </a>

                    {/* Links */}
                    <ul className="hidden md:flex items-center gap-8">
                        {links.map((l) => (
                            <li key={l.href}>
                                <a
                                    href={l.href}
                                    className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors duration-200 font-medium"
                                >
                                    {l.label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="flex items-center gap-3">
                        {/* Theme toggle */}
                        <button
                            onClick={toggle}
                            className="p-2 rounded-lg text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors duration-200"
                            aria-label="Changer le thème"
                        >
                            {dark ? (
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <circle cx="12" cy="12" r="4" strokeWidth={2} strokeLinecap="round" />
                                    <path strokeLinecap="round" strokeWidth={2} d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                                </svg>
                            ) : (
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                </svg>
                            )}
                        </button>

                        {/* CTA */}
                        <a
                            href="#contact"
                            className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors duration-200"
                        >
                            Me contacter
                        </a>
                    </div>
                </div>
            </nav>
        </>
    );
}