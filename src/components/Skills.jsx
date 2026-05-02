import SectionTitle from "./ui/SectionTitle";
import Card from "./ui/Card";
import Badge from "./ui/Badge";
import { useScrollFadeIn } from "../hooks/useScrollFadeIn";
import { skills } from "../data/portfolioData";

export default function Skills() {
    const { ref, visible } = useScrollFadeIn();

    return (
        <section id="skills" className="py-28 px-6">
            <div className="max-w-5xl mx-auto">
                <div
                    ref={ref}
                    className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                >
                    <SectionTitle
                        label="// 002 — Stack"
                        title="Ce que je maîtrise"
                        subtitle="Une stack complète, du backend solide jusqu'à l'interface utilisateur."
                    />

                    <div className="grid md:grid-cols-3 gap-6">
                        {skills.map((group, i) => (
                            <Card
                                key={group.category}
                                style={{ transitionDelay: `${i * 100}ms` }}
                            >
                                <div className="mb-5">
                                    <span className="text-2xl">{group.icon}</span>
                                    <h3 className="text-zinc-900 dark:text-white font-bold text-lg mt-2">
                                        {group.category}
                                    </h3>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {group.items.map((item) => (
                                        <Badge key={item} variant="default">
                                            {item}
                                        </Badge>
                                    ))}
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}