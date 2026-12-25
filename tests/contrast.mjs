// Runs inside the page: every visible text that has less contrast than 4.5:1 with what is behind it.
export function lowContrast() {
  const canvas = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const rgba = (colour) => {
    canvas.clearRect(0, 0, 1, 1);
    canvas.fillStyle = colour;
    canvas.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data;
    return [r, g, b, a / 255];
  };
  const over = ([r, g, b, a], [R, G, B]) => [r * a + R * (1 - a), g * a + G * (1 - a), b * a + B * (1 - a), 1];
  const light = ([r, g, b]) => {
    const [x, y, z] = [r, g, b].map((v) => (v / 255 <= 0.03928 ? v / 3294.6 : ((v / 255 + 0.055) / 1.055) ** 2.4));
    return 0.2126 * x + 0.7152 * y + 0.0722 * z;
  };
  const ratio = (a, b) => (Math.max(light(a), light(b)) + 0.05) / (Math.min(light(a), light(b)) + 0.05);

  // All colours that can be behind an element: a gradient counts with each of its colours.
  const behind = (element) => {
    if (!element) return [[255, 255, 255, 1]];
    const style = getComputedStyle(element);
    const stops = style.backgroundImage.includes("gradient(")
      ? (style.backgroundImage.match(/(?:rgba?|oklch|oklab|lab|color)\([^()]*\)|#[0-9a-f]+/gi) ?? [])
      : [];
    const own = [style.backgroundColor, ...stops].map(rgba).filter((c) => c[3] > 0);
    if (stops.length === 0 && own.length === 1 && own[0][3] === 1) return own;
    const under = behind(element.parentElement);
    if (own.length === 0) return under;
    return own.flatMap((c) => (c[3] === 1 ? [c] : under.map((u) => over(c, u))));
  };

  const found = new Map();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const text = walker.currentNode.textContent.trim();
    const element = walker.currentNode.parentElement;
    if (!text || !/[\p{L}\p{N}]/u.test(text) || !element.checkVisibility() || element.closest("script,style")) continue;
    const colour = rgba(getComputedStyle(element).color);
    const worst = Math.min(...behind(element).map((b) => ratio(over(colour, b), b)));
    if (worst < 4.5) found.set(`${element.className}`.slice(0, 140), `${worst.toFixed(2)} "${text.slice(0, 40)}"`);
  }
  return [...found].map(([name, value]) => `${value} .${name}`);
}
