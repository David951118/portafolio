export type Experience = {
  company: string;
  role: string;
  period: string;
  bullets_es: string[];
  bullets_en: string[];
};

export type Education = {
  title_es: string;
  title_en: string;
  institution: string;
  period: string;
};

export type SkillGroup = {
  group_es: string;
  group_en: string;
  items: string[];
};

export const cv = {
  fullName: 'David Sebastián Montes Zarama',
  title_es: 'Desarrollador Web y Móvil · Frontend / Full Stack',
  title_en: 'Web & Mobile Developer · Frontend / Full Stack',
  location: 'Colombia',
  email: 'dsmontes95@gmail.com',
  phone: '+57 316 629 7641',
  linkedin: 'https://www.linkedin.com/in/david-sebastian-montes-zarama-752349213',
  github: 'https://github.com/David951118',
  githubUser: 'David951118',
  cvPdfUrl: '/David_Montes_Desarrollador_Web.pdf',

  summary_es:
    'Desarrollador Web y Móvil con experiencia en aplicaciones escalables y de alto rendimiento usando React, React Native, Node.js, Laravel y Symfony. Sólida base en frontend y experiencia creciente en backend y servicios en la nube.',
  summary_en:
    'Web & Mobile Developer with experience building scalable, high-performance apps using React, React Native, Node.js, Laravel and Symfony. Strong frontend foundation and growing backend and cloud expertise.',

  skills: [
    {
      group_es: 'Frontend',
      group_en: 'Frontend',
      items: ['React.js', 'React Native', 'AngularJS', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap'],
    },
    {
      group_es: 'Backend',
      group_en: 'Backend',
      items: ['Node.js', 'Express.js', 'PHP', 'Symfony', 'Laravel'],
    },
    {
      group_es: 'Bases de datos',
      group_en: 'Databases',
      items: ['PostgreSQL', 'SQL'],
    },
    {
      group_es: 'APIs y Cloud',
      group_en: 'APIs & Cloud',
      items: ['REST APIs', 'AWS', 'Google Cloud'],
    },
    {
      group_es: 'Sistemas y herramientas',
      group_en: 'Systems & Tools',
      items: ['Linux (Rocky)', 'Apache', 'PHP-FPM', 'JWT', 'Joi', 'Git'],
    },
  ] as SkillGroup[],

  experience: [
    {
      company: 'ASEGURAR LTDA',
      role: 'Desarrollador Web',
      period: 'Sep 2023 — Actualidad',
      bullets_es: [
        'Desarrollo completo de una aplicación web con React.js, diseñando e implementando todas las vistas del proyecto.',
        'Desarrollo de pantallas móviles interactivas con React Native y Tailwind CSS responsive.',
        'Mantenimiento y mejora de servicios backend en PHP/Symfony en producción.',
        'Optimización de frontend legado en AngularJS.',
        'Diseño e implementación de una API REST con Node.js + Express + PostgreSQL.',
        'Autenticación con JWT, cifrado de contraseñas y validaciones con Joi.',
        'Administración de servidores Rocky Linux, Apache (httpd) y PHP-FPM.',
      ],
      bullets_en: [
        'Built a full web application with React.js, designing and implementing every view.',
        'Developed interactive mobile screens with React Native and responsive Tailwind CSS.',
        'Maintained and improved PHP/Symfony backend services in production.',
        'Performance optimization on legacy AngularJS frontends.',
        'Designed and implemented a REST API with Node.js + Express + PostgreSQL.',
        'JWT authentication, password hashing and Joi validation.',
        'Administration of Rocky Linux servers, Apache (httpd) and PHP-FPM.',
      ],
    },
    {
      company: 'ISWO',
      role: 'Desarrollador Web',
      period: 'Abr 2023 — Jul 2023',
      bullets_es: [
        'Desarrollo de vistas web con React.js y JavaScript.',
        'Integración con APIs de AWS y Google Cloud.',
        'Bibliotecas frontend Bootstrap y Tailwind CSS.',
        'Backend en Ruby on Rails con PostgreSQL.',
      ],
      bullets_en: [
        'Built web views with React.js and JavaScript.',
        'Integrated AWS and Google Cloud APIs.',
        'Used Bootstrap and Tailwind CSS frontend libraries.',
        'Backend work with Ruby on Rails and PostgreSQL.',
      ],
    },
    {
      company: 'Bitlabs — HashPass',
      role: 'Desarrollador Mobile (React Native)',
      period: 'Ene 2023 — Jul 2023',
      bullets_es: [
        'Desarrollo y estructuración de vistas móviles con React Native y Expo.',
        'Integración de APIs basadas en AWS para funcionalidades clave.',
        'Funcionalidades backend con Node.js y arquitectura Serverless.',
        'Colaboración en arquitecturas escalables basadas en microservicios.',
      ],
      bullets_en: [
        'Built and structured mobile views with React Native and Expo.',
        'Integrated AWS APIs for core app functionalities.',
        'Backend functionality with Node.js and Serverless architecture.',
        'Collaborated on scalable microservice architectures.',
      ],
    },
    {
      company: 'FunBotic',
      role: 'Desarrollador Web',
      period: 'Nov 2020 — Nov 2021',
      bullets_es: [
        'Desarrollo de vistas web con React.js, HTML y CSS.',
        'Integración de protocolos de comunicación entre web y hardware Arduino.',
      ],
      bullets_en: [
        'Built web views with React.js, HTML and CSS.',
        'Integrated communication protocols between web platforms and Arduino hardware.',
      ],
    },
    {
      company: 'Unisys',
      role: 'Especialista en Soporte Técnico',
      period: '2019 — 2022',
      bullets_es: [
        'Soporte tecnológico, reparación de hardware e incidentes de software.',
        'Reemplazo y mantenimiento en servidores DELL, configuración de arreglos de discos.',
      ],
      bullets_en: [
        'Tech support, hardware repair and software incident resolution.',
        'Hardware replacement and maintenance on DELL servers, disk array setup.',
      ],
    },
  ] as Experience[],

  education: [
    {
      title_es: 'Maestría en Desarrollo de Aplicaciones Web (en curso)',
      title_en: 'Master in Web Application Development (in progress)',
      institution: 'VIU — Universidad Internacional de Valencia',
      period: '2024 — 2026',
    },
    {
      title_es: 'Ingeniería Electrónica',
      title_en: 'Electronic Engineering',
      institution: 'Universidad de Nariño',
      period: '2021',
    },
    {
      title_es: 'Certificación en Desarrollo Web',
      title_en: 'Web Development Certification',
      institution: 'Universidad del Norte',
      period: '2022',
    },
  ] as Education[],
};
