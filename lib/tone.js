// Variantes estáticas literales para Tailwind CSS v4.

export const TONE = {
  mustard: {
    text: "text-mustard",
    bg: "bg-mustard",
    bgSoft: "bg-mustard/10",
    border: "border-mustard",
    borderSoft: "border-mustard/40",
    ring: "focus-visible:outline-mustard",
  },
  crimson: {
    text: "text-crimson",
    bg: "bg-crimson",
    bgSoft: "bg-crimson/10",
    border: "border-crimson",
    borderSoft: "border-crimson/40",
    ring: "focus-visible:outline-crimson",
  },
  vermilion: {
    text: "text-vermilion",
    bg: "bg-vermilion",
    bgSoft: "bg-vermilion/10",
    border: "border-vermilion",
    borderSoft: "border-vermilion/40",
    ring: "focus-visible:outline-vermilion",
  },
  paper: {
    text: "text-paper",
    bg: "bg-paper",
    bgSoft: "bg-paper/10",
    border: "border-paper",
    borderSoft: "border-paper/40",
    ring: "focus-visible:outline-paper",
  },
  flash: {
    text: "text-flash",
    bg: "bg-flash",
    bgSoft: "bg-flash/10",
    border: "border-flash",
    borderSoft: "border-flash/40",
    ring: "focus-visible:outline-flash",
  },
  // Aliases heredados mapeados a la paleta Cyber-Analog
  primary: {
    text: "text-mustard",
    bg: "bg-mustard",
    bgSoft: "bg-mustard/10",
    border: "border-mustard",
    borderSoft: "border-mustard/40",
    ring: "focus-visible:outline-mustard",
  },
  edit: {
    text: "text-vermilion",
    bg: "bg-vermilion",
    bgSoft: "bg-vermilion/10",
    border: "border-vermilion",
    borderSoft: "border-vermilion/40",
    ring: "focus-visible:outline-vermilion",
  },
  dev: {
    text: "text-mustard",
    bg: "bg-mustard",
    bgSoft: "bg-mustard/10",
    border: "border-mustard",
    borderSoft: "border-mustard/40",
    ring: "focus-visible:outline-mustard",
  },
};

export function toneOf(key) {
  return TONE[key] ?? TONE.mustard;
}
