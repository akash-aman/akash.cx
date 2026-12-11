import localFont from "next/font/local";

/**
 * Self-hosted fonts (SIL OFL, see src/assets/fonts/OFL-*.txt).
 * next/font inlines the @font-face rules, preloads the files and adds a
 * size-adjusted fallback, so there is no third-party request and no layout shift.
 */
export const figtree = localFont({
    src: [
        { path: "../assets/fonts/Figtree-Regular.woff2", weight: "400", style: "normal" },
        { path: "../assets/fonts/Figtree-Medium.woff2", weight: "500", style: "normal" },
        { path: "../assets/fonts/Figtree-SemiBold.woff2", weight: "600", style: "normal" },
        { path: "../assets/fonts/Figtree-Bold.woff2", weight: "700", style: "normal" },
    ],
    variable: "--font-figtree",
    display: "swap",
    fallback: ["system-ui", "sans-serif"],
});

/**
 * Headings. Static 900 instance cut from the Albert Sans variable font: prod's Typekit
 * kit only had greycliff-cf Black, so every heading rendered at 900 regardless of class.
 */
export const albertSans = localFont({
    src: [{ path: "../assets/fonts/AlbertSans-Black.woff2", weight: "900", style: "normal" }],
    variable: "--font-albert-sans",
    display: "swap",
    fallback: ["system-ui", "sans-serif"],
});

export const jetbrainsMono = localFont({
    src: [
        { path: "../assets/fonts/JetBrainsMono-Regular.woff2", weight: "400", style: "normal" },
        { path: "../assets/fonts/JetBrainsMono-Medium.woff2", weight: "500", style: "normal" },
    ],
    variable: "--font-jetbrains-mono",
    display: "swap",
    preload: false,
    fallback: ["ui-monospace", "monospace"],
});
