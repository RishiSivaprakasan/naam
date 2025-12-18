export function extractEmbedSrc(input) {
    if (!input) return null;

    const match = input.match(/src="([^"]+)"/);
    if (!match) return null;

    const src = match[1];

    if (!src.startsWith("https://www.youtube.com/embed/")) {
        return null;
    }

    return src;
}
