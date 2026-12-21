// Shared data and helpers for the research-topic visuals on the home page.
// Five prototypes are compared in a slider; after the choice, the unused ones are deleted.

// Colour per research topic (file name in src/content/research/).
// From Karolinska Institutet's palette, plus the light blue of the lab logo.
export const topicColors: Record<string, string> = {
  'inner-ear-regeneration': '#4db5bc', // KI blue
  'in-utero-genetics': '#ff876f', // KI orange
  'lineage-tracing': '#f59a00', // KI dark yellow
  'alagille-notch': '#54b986', // KI green
  'mirna-mrna-targeting': '#549cd8', // logo blue
};
export const unannotatedColor = '#b3bac2';
export const unannotatedLabel = 'Not annotated yet · stay tuned';

// Methods and the topics that use them.
// DRAFT compiled by the agent from the lab's publications, news and bios: to be checked by the lab.
export const methods = [
  { id: 'in-utero', label: 'In utero nano-injection (NEPTUNE)' },
  { id: 'imaging', label: 'Ultrasound imaging & robotics' },
  { id: 'barcoding', label: 'Barcoding & lineage tracing' },
  { id: 'omics', label: 'Single-cell & spatial omics' },
  { id: 'cross-species', label: 'Cross-species comparison' },
  { id: 'mouse', label: 'Mouse genetics' },
  { id: 'variants', label: 'Functional variant testing' },
  { id: 'organoids', label: '3D cultures & organoids' },
  { id: 'microct', label: 'Micro-CT resin casting' },
  { id: 'rna', label: 'RNA structure & chemical probing' },
];
export const topicMethods: Record<string, string[]> = {
  'in-utero-genetics': ['in-utero', 'imaging', 'barcoding'],
  'lineage-tracing': ['in-utero', 'barcoding', 'omics'],
  'inner-ear-regeneration': ['barcoding', 'omics', 'cross-species'],
  'alagille-notch': ['mouse', 'variants', 'organoids', 'microct'],
  'mirna-mrna-targeting': ['rna'],
};
export const methodLabel = (id: string) => methods.find((m) => m.id === id)?.label ?? id;

// Random numbers from a fixed seed (mulberry32), so a picture is the same on every build
export function makeRandom(seed: number) {
  let a = seed;
  const random = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const gaussian = () => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
  return { random, gaussian };
}

export type Point = { x: number; y: number };

// Many dots drawn as ONE path: each dot is a zero-length line with round ends.
// Much lighter for the browser than thousands of separate circles.
export function dotsPath(points: Point[]): string {
  return points.map((p) => `M${p.x.toFixed(1)} ${p.y.toFixed(1)}h0`).join('');
}

// CSS that shows an element while a matching element inside the same visual is hovered or focused.
// Example: hovering [data-topic="x"] inside .viz-umap shows [data-detail="x"].
export function hoverRules(root: string, ids: string[], trigger: string, target: string, css: string): string {
  return ids
    .map((id) => `.${root}:has([${trigger}="${id}"]:is(:hover,:focus-visible)) [${target}="${id}"]{${css}}`)
    .join('\n');
}
