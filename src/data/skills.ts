import type { IconName } from './icons';

// ✏️ Deja solo las herramientas que de verdad uses o estés aprendiendo.
export const skills: { category: string; note: string; items: { name: string; icon: IconName }[] }[] = [
  {
    category: 'Branding',
    note: 'La identidad de la marca',
    items: [
      { name: 'Adobe Illustrator', icon: 'pen' },
      { name: 'Adobe Photoshop', icon: 'image' },
      { name: 'Adobe InDesign', icon: 'layout' },
      { name: 'Figma', icon: 'figma' },
    ],
  },
  {
    category: 'Redes sociales',
    note: 'Contenido que comunica',
    items: [
      { name: 'Canva', icon: 'palette' },
      { name: 'Meta Business Suite', icon: 'meta' },
      { name: 'Instagram', icon: 'instagram' },
      { name: 'Facebook', icon: 'facebook' },
    ],
  },
  {
    category: 'Edición de video',
    note: 'Historias en movimiento',
    items: [
      { name: 'Adobe Premiere Pro', icon: 'film' },
      { name: 'After Effects', icon: 'sparkle' },
      { name: 'DaVinci Resolve', icon: 'davinci' },
      { name: 'CapCut', icon: 'scissors' },
    ],
  },
];
