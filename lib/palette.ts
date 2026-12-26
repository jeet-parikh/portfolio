// Yale blue: New Haven, and the tie in the portrait. Every color in the redesign
// comes from here. The layout turns this into CSS variables, and the system page
// prints the same values.
export const palette = {
  page: "#fbfcfb",
  stone: "#dfe3e2",
  ink: "#0c1220",
  brand: "#0a3d9c",
  accent: "#ff5b22",
};

export const paletteCss = `:root{${Object.entries(palette)
  .map(([name, value]) => `--${name}:${value}`)
  .join(";")}}`;

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
