export type Project = {
  slug: string;
  title: string;
  description_es: string;
  description_en: string;
  stack: string[];
  repo: string;
  demo?: string;
  year: number;
  role: string;
  highlight?: 'game' | 'api' | 'mobile' | 'backend' | 'frontend';
  featured: true;
};

export const featuredProjects: Project[] = [
  {
    slug: 'wordle-cyberpunk',
    title: 'Wordle Cyberpunk',
    description_es:
      'Juego tipo Wordle con estética cyberpunk neon. Implementado en TypeScript, lógica de validación, animaciones y diseño temático.',
    description_en:
      'A Wordle-style game with cyberpunk neon aesthetic. Built in TypeScript with validation logic, animations and themed design.',
    stack: ['TypeScript', 'React', 'CSS'],
    repo: 'https://github.com/David951118/Wordle-Cyberpunk',
    year: 2024,
    role: 'Solo developer',
    highlight: 'game',
    featured: true,
  },
  {
    slug: 'solitario',
    title: 'Solitario',
    description_es:
      'Juego de Solitario clásico desarrollado como trabajo de Frontend de la Maestría en VIU. Lógica de cartas, drag & drop e interfaz fluida.',
    description_en:
      'Classic Solitaire built as a Frontend assignment for the VIU Master\'s. Card logic, drag & drop and fluid UI.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    repo: 'https://github.com/David951118/Solitario',
    year: 2024,
    role: 'Solo developer',
    highlight: 'game',
    featured: true,
  },
  {
    slug: 'api-rdnc',
    title: 'API RDNC',
    description_es:
      'API REST construida en Node.js y Express para cumplimiento de lineamientos del RNDC. Integra PostgreSQL, JWT, validaciones con Joi y cifrado de contraseñas.',
    description_en:
      'REST API built with Node.js and Express to meet RNDC compliance. PostgreSQL, JWT, Joi validation and password hashing.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'JWT', 'Joi'],
    repo: 'https://github.com/David951118/ApiRdnc',
    year: 2024,
    role: 'Backend developer',
    highlight: 'api',
    featured: true,
  },
  {
    slug: 'gymm-app-api',
    title: 'GymmApp API',
    description_es:
      'API en PHP con Symfony para una aplicación de gimnasio. Mantenimiento de servicios backend en producción.',
    description_en:
      'PHP/Symfony API for a gym application. Backend services maintenance in production environment.',
    stack: ['PHP', 'Symfony', 'MySQL'],
    repo: 'https://github.com/David951118/GymmAppApi',
    year: 2024,
    role: 'Backend developer',
    highlight: 'backend',
    featured: true,
  },
  {
    slug: 'pesv',
    title: 'PESV',
    description_es:
      'Plataforma para gestión del Plan Estratégico de Seguridad Vial. Desarrollo en TypeScript con foco en formularios complejos y reportes.',
    description_en:
      'Platform for managing a Road Safety Strategic Plan. Built with TypeScript, focused on complex forms and reporting.',
    stack: ['TypeScript', 'React'],
    repo: 'https://github.com/David951118/pesv',
    year: 2025,
    role: 'Frontend developer',
    highlight: 'frontend',
    featured: true,
  },
  {
    slug: 'asegurar-app',
    title: 'Asegurar App',
    description_es:
      'Aplicación móvil en React Native para procesos internos de Asegurar Ltda. Diseño responsive con Tailwind CSS y consumo de APIs propias.',
    description_en:
      'React Native mobile app for internal processes at Asegurar Ltda. Responsive design with Tailwind CSS and consumption of internal APIs.',
    stack: ['React Native', 'Expo', 'Tailwind CSS'],
    repo: 'https://github.com/David951118/asegurarapp',
    year: 2025,
    role: 'Mobile developer',
    highlight: 'mobile',
    featured: true,
  },
  {
    slug: 'curso-symfony',
    title: 'Curso Symfony',
    description_es:
      'Proyecto formativo de Symfony con prácticas de arquitectura MVC, controladores, entidades Doctrine y servicios.',
    description_en:
      'Symfony learning project covering MVC architecture, controllers, Doctrine entities and services.',
    stack: ['PHP', 'Symfony', 'Doctrine'],
    repo: 'https://github.com/David951118/CursoSymfony',
    year: 2024,
    role: 'Solo developer',
    highlight: 'backend',
    featured: true,
  },
];
