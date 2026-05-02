import SectionTitle from "./ui/SectionTitle";
import Badge from "./ui/Badge";
import { useScrollFadeIn } from "../hooks/useScrollFadeIn";
import { experiences } from "../data/portfolioData";

function ExpItem({ exp, index }) {
    const { ref, visible } = useScrollFadeIn();

    return (
        <div
            ref={ref}
            className={`relative pl-8 transition-all duration-700 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-6"}`}
            style={{ transitionDelay: `${index * 120}ms` }}
        >
            {/* Timeline line */}
            <div className="absolute left-0 top-0 bottom-0 w-px bg-zinc-200 dark:bg-zinc-800" />
            {/* Timeline dot */}
            <div className="absolute left-[-5px] top-2 w-2.5 h-2.5 rounded-full bg-indigo-500 border-2 border-white dark:border-zinc-950" />

            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-300 mb-6">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                    <div>
                        <h3 className="text-zinc-900 dark:text-white font-bold text-lg">{exp.role}</h3>
                        <p className="text-zinc-400 dark:text-zinc-500 text-sm font-mono">{exp.company}</p>
                    </div>
                    <span className="text-xs font-mono text-indigo-500 dark:text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full">
                        {exp.period}
                    </span>
                </div>

                <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed mb-4">
                    {exp.description}
                </p>

                <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                        <Badge key={t} variant="default">{t}</Badge>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function Experience() {
    const { ref, visible } = useScrollFadeIn();

    return (
        <section id="experience" className="py-28 px-6">
            <div className="max-w-5xl mx-auto">
                <div
                    ref={ref}
                    className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                >
                    <SectionTitle
                        label="// 004 — Expérience"
                        title="Mon parcours"
                        subtitle="Autodidacte, curieux, déterminé."
                    />
                </div>

                <div className="max-w-2xl">
                    {experiences.map((exp, i) => (
                        <ExpItem key={exp.id} exp={exp} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}