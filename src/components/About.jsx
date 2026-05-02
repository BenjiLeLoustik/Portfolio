import Badge from "./ui/Badge";
import SectionTitle from "./ui/SectionTitle";
import { useScrollFadeIn } from "../hooks/useScrollFadeIn";
import { about } from "../data/portfolioData";

export default function About() {
    const { ref, visible } = useScrollFadeIn();

    return (
        <section id="about" className="py-28 px-6">
            <div className="max-w-5xl mx-auto">
                <div
                    ref={ref}
                    className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                >
                    <SectionTitle label="// 001 — À propos" title="Qui suis-je ?" />

                    <div className="grid md:grid-cols-2 gap-12 items-start">
                        {/* Bio */}
                        <div>
                            <p className="text-zinc-600 dark:text-zinc-300 text-lg leading-relaxed mb-6">
                                {about.bio}
                            </p>
                            <div className="flex items-center gap-2 text-zinc-400 dark:text-zinc-500 text-sm font-mono">
                                <span className="text-indigo-500 dark:text-indigo-400">📍</span>
                                {about.location}
                            </div>
                        </div>

                        {/* Info card */}
                        <div className="space-y-6">
                            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-zinc-400 dark:text-zinc-500 text-sm font-mono">Statut</span>
                                    <Badge variant="available">
                                        <span className="mr-1">●</span> Disponible
                                    </Badge>
                                </div>
                                <div className="h-px bg-zinc-100 dark:bg-zinc-800" />
                                <div className="flex items-start justify-between">
                                    <span className="text-zinc-400 dark:text-zinc-500 text-sm font-mono">Ouvert à</span>
                                    <div className="flex flex-wrap gap-2 justify-end max-w-[200px]">
                                        {about.openTo.map((o) => (
                                            <Badge key={o} variant="accent">{o}</Badge>
                                        ))}
                                    </div>
                                </div>
                                <div className="h-px bg-zinc-100 dark:bg-zinc-800" />
                                <div className="flex items-center justify-between">
                                    <span className="text-zinc-400 dark:text-zinc-500 text-sm font-mono">Niveau</span>
                                    <span className="text-zinc-700 dark:text-zinc-300 text-sm">Junior++ / Intermédiaire</span>
                                </div>
                                <div className="h-px bg-zinc-100 dark:bg-zinc-800" />
                                <div className="flex items-center justify-between">
                                    <span className="text-zinc-400 dark:text-zinc-500 text-sm font-mono">Spécialité</span>
                                    <span className="text-zinc-700 dark:text-zinc-300 text-sm">PHP & Ecosystème Web</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}