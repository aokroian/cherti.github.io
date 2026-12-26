export const menuRoutes = [
    { path: "/", label: "CHERTI", title: "CHERTI | Independent Game Studio" },
    { path: "/team", label: "Team", title: "Team | CHERTI" },
    { path: "/games", label: "Games", title: "Games | CHERTI" },
    { path: "/contact", label: "Contact", title: "Contact | CHERTI" },
    { path: "/privacy", label: "Privacy", title: "Privacy Policy | CHERTI" },
] as const;

export const siteRoutes = [
    ...menuRoutes,
    { path: "/sleep-horizon", title: "Sleep Horizon: Privacy and Support | CHERTI" },
    { path: "/sleep-horizon/ru", title: "Горизонт сна: конфиденциальность и поддержка | CHERTI" },
] as const;

export const notFoundTitle = "Page Not Found | CHERTI";
