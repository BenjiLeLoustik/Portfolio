export default function Badge({ children, variant = "default" }) {
    const variants = {
        default: "bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-700",
        accent: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30",
        emerald: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30",
        yellow: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border border-yellow-500/30",
        available: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/40",
    };

    return (
        <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-mono font-medium tracking-wide ${variants[variant]}`}>
            {children}
        </span>
    );
}