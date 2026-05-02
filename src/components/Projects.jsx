import SectionTitle from "./ui/SectionTitle";
import Badge from "./ui/Badge";
import { useScrollFadeIn } from "../hooks/useScrollFadeIn";
import { projects } from "../data/portfolioData";

function ProjectCard({ project, index }) {
    const { ref, visible } = useScrollFadeIn();

    const colorMap = {
        indigo: {
            glow: "group-hover:bg-indigo-500/5 dark:group-hover:bg-indigo-600/10",
            border: "group-hover:border-indigo-400/50 dark:group-hover:border-indigo-500/40",
            badge: "accent",
            dot: "bg-indigo-500",
            link: "text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300",
        },
        emerald: {
            glow: "group-hover:bg-emerald-500/5 dark:group-hover:bg-emerald-600/10",
            border: "group-hover:border-emerald-400/50 dark:group-hover:border-emerald-500/40",
            badge: "emerald",
            dot: "bg-emerald-500",
            link: "text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300",
        },
        yellow: {
            glow: "group-hover:bg-yellow-500/5 dark:group-hover:bg-yellow-600/10",
            border: "group-hover:border-yellow-400/50 dark:group-hover:border-yellow-500/40",
            badge: "yellow",
            dot: "bg-yellow-500",
            link: "text-yellow-600 dark:text-yellow-400 hover:text-yellow-500 dark:hover:text-yellow-300",
        },
    };

    const c = colorMap[project.color] || colorMap.indigo;

    return (
        <div
            ref={ref}
            className={`group relative bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/10 dark:hover:shadow-black/40 ${c.border} ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: `${index * 120}ms` }}
        >
            {/* Hover glow overlay */}
            <div className={`absolute inset-0 rounded-2xl transition-colors duration-500 pointer-events-none ${c.glow}`} />

            <div className="relative z-10">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <span className={`w-2.5 h-2.5 rounded-full ${c.dot} shadow-lg`} />
                        <h3 className="text-zinc-900 dark:text-white font-bold text-xl">{project.name}</h3>
                    </div>
                    {project.featured && (
                        <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500 border border-zinc-200 dark:border-zinc-700 px-2 py-0.5 rounded-full">
                            Featured
                        </span>
                    )}
                </div>

                {/* Tagline */}
                <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium mb-3">{project.tagline}</p>

                {/* Description */}
                <p className="text-zinc-400 dark:text-zinc-500 text-sm leading-relaxed mb-6">
                    {project.description}
                </p>

                {/* Tech */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t) => (
                        <Badge key={t} variant={c.badge}>{t}</Badge>
                    ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-6 text-sm font-mono">
                    {project.links.github && (
                        <a
                            href={project.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex items-center gap-2 transition-colors duration-200 ${c.link}`}
                        >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                            </svg>
                            GitHub
                        </a>
                    )}
                    {project.links.demo && (
                        <a
                            href={project.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex items-center gap-2 transition-colors duration-200 ${c.link}`}
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                            Démo live
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function Projects() {
    const { ref, visible } = useScrollFadeIn();

    return (
        <section id="projects" className="py-28 px-6">
            <div className="max-w-5xl mx-auto">
                <div
                    ref={ref}
                    className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                >
                    <SectionTitle
                        label="// 003 — Projets"
                        title="Ce que j'ai construit"
                        subtitle="Des projets réels, conçus pour durer et évoluer."
                    />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {projects.map((project, i) => (
                        <ProjectCard key={project.id} project={project} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}