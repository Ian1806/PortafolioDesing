export interface Project {
  name: string;
  description: string;
  image: string;        // ruta dentro de public/, proporción 16:10
  tech: string[];       // herramientas usadas
  behanceUrl?: string;  // caso completo; vacío = "pendiente"
  postUrl?: string;     // publicación o video (Instagram, Facebook, YouTube…)
  example?: boolean;    // true muestra la etiqueta "Proyecto de ejemplo"
}

// ✏️ Para añadir un proyecto, copia un bloque y cambia sus datos.
export const projects: Project[] = [
  {
    name: 'Identidad Café Aurora',
    description: 'Ejemplo de branding: logotipo, paleta, tipografías y aplicaciones.',
    image: 'images/ejemplo-1.svg',
    tech: ['Illustrator', 'Photoshop'],
    example: true,
  },
  {
    name: 'Campaña para redes',
    description: 'Ejemplo de publicaciones e historias con una línea visual coherente.',
    image: 'images/ejemplo-2.svg',
    tech: ['Photoshop', 'Canva'],
    example: true,
  },
  {
    name: 'Video corto promocional',
    description: 'Ejemplo de edición vertical para reels, con ritmo, textos y color.',
    image: 'images/ejemplo-3.svg',
    tech: ['Premiere Pro', 'After Effects'],
    example: true,
  },
];
