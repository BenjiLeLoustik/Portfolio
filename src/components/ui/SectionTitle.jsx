export default function SectionTitle({ label, title, subtitle }) {
    return (
        <div className="mb-14">
            <span className="inline-block font-mono text-xs text-indigo-500 dark:text-indigo-400 tracking-widest uppercase mb-3">
                {label}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white leading-tight">
                {title}
            </h2>
            {subtitle && (
                <p className="mt-3 text-zinc-500 dark:text-zinc-400 text-base max-w-xl">{subtitle}</p>
            )}
        </div>
    );
}