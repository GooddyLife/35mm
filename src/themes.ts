// Keep the existing profile IDs compatible with other Stremio clients.
const palettes = [
    ['blueberry', '35mm', '#090909', '#211915', '#a85823'],
    ['night', '35mm · OLED', '#000000', '#090909', '#08655c'],
    ['lime', '35mm · Brasa', '#120e0c', '#281b14', '#b73d16'],
    ['ocean', '35mm · Aço', '#101214', '#202428', '#235e81'],
    ['paper', '35mm · Grafite', '#1a1a1a', '#292929', '#506177'],
    ['vulcano', '35mm · Rubi', '#110b0b', '#351416', '#cc1332'],
];

export default {
    default: palettes[0][0],
    list: () => palettes.map(([id, name]) => ({ manifest: { id, name, scheme: 'dark' } })),
    set(id: string) {
        const [, , base, shade, accent] = palettes.find(([key]) => key === id) ?? palettes[0];
        const { style } = document.documentElement;
        style.setProperty('--background-color-primary', base);
        style.setProperty('--background-color-secondary', shade);
        style.setProperty('--accent-background-color', accent);
    },
};
/* Modified by Horizonte contributors, 2026-12-17. See NOTICES.md. */
