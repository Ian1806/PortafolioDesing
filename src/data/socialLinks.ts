import type { IconName } from './icons';

export interface SocialLink { name: string; icon: IconName; description: string; url: string }

// ✏️ Sustituye TU-USUARIO por tu perfil real. Mientras no lo hagas, el enlace aparece
// marcado como "pendiente" y no se puede pulsar. Borra las plataformas que no uses.
export const socialLinks: SocialLink[] = [
  { name: 'Instagram', icon: 'instagram', description: 'Piezas, reels y el proceso detrás de cada diseño.', url: 'https://www.instagram.com/TU-USUARIO' },
  { name: 'Facebook', icon: 'facebook', description: 'Novedades, campañas y mensajes.', url: 'https://www.facebook.com/TU-USUARIO' },
  { name: 'Behance', icon: 'behance', description: 'Casos de branding y proyectos completos.', url: 'https://www.behance.net/TU-USUARIO' },
  { name: 'LinkedIn', icon: 'linkedin', description: 'Perfil profesional y contacto.', url: 'https://www.linkedin.com/in/TU-USUARIO' },
];

export const isPending = (url: string) => !url || url.includes('TU-USUARIO');
