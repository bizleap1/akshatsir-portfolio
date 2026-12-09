import { absoluteUrl } from "@/data/site";

/** /robots.txt — search engines and AI answer engines are all welcome. */
const AI_BOTS = [
    "OAI-SearchBot",
    "ChatGPT-User",
    "GPTBot",
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    "PerplexityBot",
    "Perplexity-User",
    "Google-Extended",
    "Applebot-Extended",
];

export default function robots() {
    return {
        rules: [
            { userAgent: "*", allow: "/" },
            ...AI_BOTS.map((userAgent) => ({ userAgent, allow: "/" })),
        ],
        sitemap: absoluteUrl("/sitemap.xml"),
    };
}