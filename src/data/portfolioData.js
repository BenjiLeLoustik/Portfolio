export const hero = {
    name: "Benjamin Boezio",
    tagline: "Je forge des outils que les développeurs adorent utiliser.",
    sub: "Développeur Full-stack · Créateur de NeoPHP & NeoAdmin",
    available: false,
};

export const about = {
    bio: "Développeur passionné, je construis des solutions qui allient puissance et simplicité. Autodidacte dans l'âme, j'ai créé NeoPHP pour réinventer la façon de coder en PHP — et NeoAdmin pour que gérer une app ne soit plus jamais une corvée.",
    location: "Lyon, FRANCE",
    openTo: ["Freelance", "CDI", "Open source"],
};

export const skills = [
    {
        category: "Backend",
        icon: "⚙️",
        items: ["PHP", "NeoPHP", "MySQL", "REST API", "Node.js"],
    },
    {
        category: "Frontend",
        icon: "🎨",
        items: ["React", "Tailwind CSS", "JavaScript", "TypeScript", "HTML/CSS"],
    },
    {
        category: "Mobile & Outils",
        icon: "📱",
        items: ["React Native", "Git", "Docker", "Linux", "Figma"],
    }
];

export const projects = [
    {
        id: 1,
        name: "NeoPHP",
        tagline: "Mon framework PHP maison — rapide, élégant, sans magie noire.",
        description: "NeoPHP est un framework MVC PHP conçu pour offrir la puissance de Laravel avec la légèreté d'un micro-framework. Il embarque un router expressif, un ORM fluide, une CLI et un système de templates.",
        tech: ["PHP", "MVC", "ORM", "CLI", "Composer"],
        links: { github: "https://github.com/BenjiLeLoustik/NeoPHP", demo: "" },
        featured: true,
        color: "indigo",
    },
    {
        id: 2,
        name: "NeoAdmin",
        tagline: "Un backoffice clé-en-main pour piloter n'importe quelle app.",
        description: "NeoAdmin est une interface d'administration modulaire construite sur NeoPHP et React. CRUD automatique, gestion des rôles, tableaux de bord et thèmes personnalisables inclus.",
        tech: ["PHP", "NeoPHP", "MySQL"],
        links: { github: "https://github.com/BenjiLeLoustik/NeoAdmin", demo: "" },
        featured: true,
        color: "emerald",
    },
    {
        id: 3,
        name: "PuzzleTech",
        tagline: "Un site B2B destiné à la construction sur mesure",
        description: "Projet de stage réalisé en full autonomie. De la rédaction du cahier des charges jusqu'au déploiement.",
        tech: ["PHP", "MVC", "API"],
        links: { demo: "https://puzzle-tech.com/" },
        featured: false,
        color: "yellow"
    }
];

export const experiences = [
    {
        id: 1,
        role: "Développement d'un framework PHP",
        company: "Indépendant",
        period: "2025 — présent",
        description: "Création d'un framework PHP 8 ultra modulaire avec système multi-projects.",
        tech: ["PHP"],
    },
    {
        id: 2,
        role: "Formation Développeur Web et Web Mobile",
        company: "M2I LYON",
        period: "2025 — 2026",
        description: "Apprentissage du développement web from scratch : PHP, JavaScript, bases de données, architecture logicielle et bonnes pratiques.",
        tech: ["PHP", "JavaScript", "HTML/CSS", "REACT", "ANGULAR", "MySQL", "NoSQL"],
    },
];

export const contact = {
    email: "boezio.benjamin.dev@gmail.com",
    github: "https://github.com/BenjiLeLoustik",
    linkedin: "https://www.linkedin.com/in/benjamin-boezio-abb592271/",
    twitter: "",
};