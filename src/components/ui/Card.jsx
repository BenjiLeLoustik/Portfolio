export default function Card({ children, className = "", hover = true, style }) {
    return (
        <div
            style={style}
            className={`bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 ${hover ? "transition-all duration-300 hover:border-zinc-400 dark:hover:border-zinc-600 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-black/30" : ""} ${className}`}
        >
            {children}
        </div>
    );
}