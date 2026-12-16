export type Localized = { es: string; en: string };

export interface CvContact {
  email: string;
  phone: string;
  linkedin: string;
  location: Localized;
}

export interface CvRole {
  title: Localized;
  company: string;
  period: Localized;
  location: Localized;
  description: Localized;
  achievements: Localized[];
  technologies: string[];
}

export interface CvProject {
  name: Localized;
  company: string;
  description: Localized;
  technologies: string[];
}

export interface CvEducation {
  degree: Localized;
  institution: string;
  period: string;
}

export interface CvCertification {
  name: Localized;
  file: string;
}

export interface CvHobby {
  name: string;
  description: Localized;
}

export interface CvMobility {
  available: boolean;
  preference: Localized;
  statement: Localized;
}

export interface CvData {
  aliases: { es: string[]; en: string[] };
  name: string;
  title: Localized;
  contact: CvContact;
  summary: Localized;
  stack: string[];
  highlights: Localized[];
  experience: CvRole[];
  projects: CvProject[];
  education: CvEducation[];
  certifications: CvCertification[];
  birthDate: string;
  personality: Localized;
  hobbies: CvHobby[];
  methodology: Localized;
  salary: Localized;
  availability: Localized;
  goals: Localized;
  mobility: CvMobility;
  languages: { name: string; level: Localized }[];
}

export function getYearsOfExperience(): number {
  const startDate = new Date(2020, 8, 1);
  const now = new Date();
  const diffMs = now.getTime() - startDate.getTime();
  const ageDate = new Date(diffMs);
  return Math.abs(ageDate.getUTCFullYear() - 1970);
}

export function replaceYearsPlaceholder(text: string): string {
  return text.replace('{years}', String(getYearsOfExperience()));
}

export const MANUEL_CV_DATA: CvData = {
  aliases: {
    es: ['Manuel', 'Manuel Alba', 'Manuel Alba Hornillo', 'Manolo', 'Manu', 'él'],
    en: ['Manuel', 'Manuel Alba', 'Manuel Alba Hornillo', 'Manolo', 'Manu', 'he']
  },
  name: 'Manuel Alba Hornillo',
  title: { es: 'Ingeniero Frontend Senior', en: 'Senior Frontend Engineer' },
  contact: {
    email: 'mahx007@gmail.com',
    phone: '+34 662 919 002',
    linkedin: 'https://linkedin.com/in/manuel-alba-hornillo',
    location: { es: 'Sevilla, España', en: 'Seville, Spain' }
  },
  get summary(): Localized {
    const years = getYearsOfExperience();
    return {
      es: `Más de ${years} años de experiencia desarrollando aplicaciones web empresariales para los sectores financiero, público y de transporte. Especializado en Angular y TypeScript, con experiencia en arquitectura frontend modular, integración con APIs REST, migraciones tecnológicas, testing automatizado y optimización del rendimiento. Trabajo con autonomía técnica en el desarrollo y evolución de aplicaciones complejas, colaborando con arquitectos de software, equipos backend y clientes. Integro herramientas de inteligencia artificial, especialmente Claude Code, en mi flujo habitual de desarrollo para analizar código, resolver problemas, abordar refactorizaciones y mejorar la productividad, manteniendo siempre la revisión y validación técnica de los cambios.`,
      en: `${years}+ years of experience developing enterprise web applications for the finance, public sector, and transport industries. Specialized in Angular and TypeScript, with experience in modular frontend architecture, REST API integration, technology migrations, automated testing, and performance optimization. I work with technical autonomy on complex applications, collaborating with software architects, backend teams, and clients. I integrate AI tools, especially Claude Code, into my daily workflow to analyze code, solve problems, tackle refactorizations, and improve productivity, always maintaining technical review and validation of changes.`
    };
  },
  stack: ['Angular 19+', 'TypeScript', 'RxJS', 'Signals', 'Jest', 'Tailwind CSS', 'SCSS', 'Storybook', 'Ionic', 'MongoDB', 'REST APIs', 'CI/CD', 'Jenkins', 'Node.js'],
  highlights: [
    {
      es: 'Lideró refactorizaciones completas de proyectos legacy desarrollados sin estándares, transformándolos en aplicaciones funcionales, mantenibles y escalables',
      en: 'Led complete refactorizations of legacy projects previously developed without standards, transforming them into functional, maintainable and scalable applications'
    },
    {
      es: 'Migró suites de tests críticos de Jasmine/Karma a Jest, alcanzando más del 95% de cobertura de código',
      en: 'Migrated critical test suites from Jasmine/Karma to Jest, achieving over 95% code coverage'
    },
    {
      es: 'Diseñó e implementó arquitecturas de módulos escalables para aplicaciones financieras respaldadas por MongoDB',
      en: 'Designed and implemented scalable module architectures for financial applications backed by MongoDB'
    },
    {
      es: 'Integró herramientas de desarrollo basadas en IA para impulsar la productividad del equipo y la calidad del código',
      en: 'Integrated AI-driven development tools to boost team productivity and code quality'
    },
    {
      es: 'Construyó un Design System centralizado con Storybook aplicado a productos web y móviles responsive',
      en: 'Built a centralized Design System with Storybook applied to responsive web and mobile products'
    },
    {
      es: 'Optimizó el rendimiento de aplicaciones empresariales que sirven a miles de usuarios diarios',
      en: 'Optimized performance of enterprise applications serving thousands of daily users'
    }
  ],
  experience: [
    {
      title: { es: 'Senior Frontend Engineer', en: 'Senior Frontend Engineer' },
      company: 'NTT DATA',
      period: { es: '07/2024 - Presente', en: 'Jul 2024 - Present' },
      location: { es: 'Sevilla, España', en: 'Seville, Spain' },
      description: {
        es: 'Desarrollo y mantengo aplicaciones empresariales de contabilidad financiera y tesorería con Angular y TypeScript. Soy el único desarrollador frontend de mi proyecto actual, coordinando con el arquitecto de software y el equipo backend, con comunicación directa con el cliente.',
        en: 'I develop and maintain enterprise financial accounting and treasury applications using Angular and TypeScript. I am the sole frontend developer on my current project, working in coordination with the software architect and backend team, with direct communication with the client.'
      },
      achievements: [
        {
          es: 'Migración completa de dos aplicaciones en producción a Angular 22, actualizando desde Angular 18 y Angular 19',
          en: 'Complete migration of two production applications to Angular 22, upgrading from Angular 18 and Angular 19'
        },
        {
          es: 'Actualización de dependencias y librerías, resolución de problemas de compatibilidad, y adaptación de componentes, formularios, Angular Signals y mecanismos de detección de cambios',
          en: 'Dependency and library updates, resolution of compatibility issues, and adaptation of components, forms, Angular Signals and change detection mechanisms'
        },
        {
          es: 'Migración de suites existentes de tests de Jasmine a Jest, incluyendo instalación, configuración y adaptación de tests unitarios, mocks y espías',
          en: 'Migration of existing Jasmine test suites to Jest, including installation, configuration and adaptation of unit tests, mocks and spies'
        },
        {
          es: 'Mecanismos de carga progresiva y renderizado incremental para aplicaciones que manejan conjuntos de datos de varios millones de registros, usando ChangeDetectionStrategy.OnPush y otras optimizaciones de renderizado',
          en: 'Progressive loading and incremental rendering mechanisms for applications handling datasets containing several million records, using ChangeDetectionStrategy.OnPush and other rendering optimizations'
        },
        {
          es: 'Mejoras en el rendimiento de exportación a Excel',
          en: 'Improvements to Excel export performance'
        },
        {
          es: 'Detección de si la aplicación se ejecuta dentro de un iframe, con adaptación de la interfaz según el entorno de ejecución, incluyendo la ocultación de la navegación propia de la aplicación cuando está embebida en el entorno del cliente',
          en: 'Detection of whether the application runs inside an iframe, with interface adaptation depending on the execution environment, including hiding the application\'s own navigation when embedded in the client\'s environment'
        },
        {
          es: 'Autonomía técnica como único desarrollador frontend del proyecto, participación en decisiones de implementación frontend, coordinación con el arquitecto de software y el equipo backend, comunicación directa con el cliente y colaboración con equipos distribuidos',
          en: 'Technical autonomy as the sole frontend developer on the project, participation in frontend implementation decisions, coordination with the software architect and backend team, direct communication with the client, and collaboration with distributed teams'
        }
      ],
      technologies: ['Angular', 'TypeScript', 'RxJS', 'Angular Signals', 'Jest', 'REST APIs']
    },
    {
      title: { es: 'Frontend Developer', en: 'Frontend Developer' },
      company: 'Deloitte',
      period: { es: '09/2020 - 06/2024', en: 'Sep 2020 - Jun 2024' },
      location: { es: 'Sevilla, España', en: 'Seville, Spain' },
      description: {
        es: 'Me uní a Deloitte mediante una pasantía en septiembre de 2020, pasé a Desarrollador Junior en enero de 2021 y posteriormente continué como Desarrollador Frontend. Desarrollo de aplicaciones web con Angular, TypeScript, Ionic, JavaScript, HTML5, CSS3 y SCSS. Arquitecturas frontend modulares y componentes reutilizables. Participación en el desarrollo y mantenimiento de una librería centralizada de componentes UI documentada con Storybook. Implementación de interfaces responsivas. Integración con servicios backend mediante APIs REST. Colaboración con equipos backend que trabajan con Java y MySQL. Equipos multidisciplinarios y metodologías ágiles.',
        en: 'I joined Deloitte through an internship in September 2020, moved to a Junior Developer position in January 2021 and subsequently continued as a Frontend Developer. Development of web applications using Angular, TypeScript, Ionic, JavaScript, HTML5, CSS3 and SCSS. Modular frontend architectures and reusable components. Participation in the development and maintenance of a shared component library documented with Storybook. Responsive interface implementation. Integration with backend services through REST APIs. Collaboration with backend teams working with Java and MySQL. Multidisciplinary teams and Agile methodologies.'
      },
      achievements: [
        {
          es: 'Desarrollo de aplicaciones web con Angular, TypeScript, Ionic, JavaScript, HTML5, CSS3 y SCSS',
          en: 'Development of web applications using Angular, TypeScript, Ionic, JavaScript, HTML5, CSS3 and SCSS'
        },
        {
          es: 'Arquitecturas frontend modulares y componentes reutilizables',
          en: 'Modular frontend architectures and reusable components'
        },
        {
          es: 'Participación en el desarrollo y mantenimiento de una librería centralizada de componentes UI documentada con Storybook',
          en: 'Participation in the development and maintenance of a shared component library documented with Storybook'
        },
        {
          es: 'Implementación de interfaces responsivas',
          en: 'Responsive interface implementation'
        },
        {
          es: 'Integración con servicios backend mediante APIs REST',
          en: 'Integration with backend services through REST APIs'
        },
        {
          es: 'Colaboración con equipos backend que trabajan con Java y MySQL',
          en: 'Collaboration with backend teams working with Java and MySQL'
        },
        {
          es: 'Equipos multidisciplinarios y metodologías ágiles',
          en: 'Multidisciplinary teams and Agile methodologies'
        }
      ],
      technologies: ['Angular', 'Ionic', 'Storybook', 'SCSS', 'Java', 'MySQL', 'REST APIs']
    }
  ],
  projects: [
    {
      name: { es: 'Aplicaciones Financieras Enterprise', en: 'Enterprise Financial Applications' },
      company: 'NTT DATA',
      description: {
        es: 'Plataformas de contabilidad financiera y tesorería con flujos de trabajo de negocio complejos, tablas de datos grandes, filtrado, formularios y paneles desarrollados con Angular y TypeScript.',
        en: 'Financial accounting and treasury platforms with complex business workflows, large data tables, filtering, forms and dashboards built with Angular and TypeScript.'
      },
      technologies: ['Angular', 'TypeScript', 'RxJS', 'REST APIs']
    },
    {
      name: { es: 'Modernización de Angular', en: 'Angular Modernization' },
      company: 'NTT DATA',
      description: {
        es: 'Migraciones completas de aplicaciones de Angular 18 y 19 a Angular 22, incluyendo actualización de dependencias, resolución de problemas de compatibilidad y adaptación de formularios, Signals y mecanismos de renderizado.',
        en: 'Complete application migrations from Angular 18 and 19 to Angular 22, including dependency updates, compatibility resolution, and adaptation of forms, Signals and rendering mechanisms.'
      },
      technologies: ['Angular', 'Angular Signals', 'TypeScript', 'Jest']
    },
    {
      name: { es: 'Ingeniería de Rendimiento Frontend', en: 'Frontend Performance Engineering' },
      company: 'NTT DATA',
      description: {
        es: 'Carga progresiva, renderizado incremental, ChangeDetectionStrategy.OnPush y mejoras de rendimiento en exportación a Excel para aplicaciones que manejan millones de registros.',
        en: 'Progressive loading, incremental rendering, ChangeDetectionStrategy.OnPush and Excel export performance improvements for applications handling millions of records.'
      },
      technologies: ['Angular', 'Performance', 'RxJS', 'TypeScript']
    },
    {
      name: { es: 'Testing Automatizado y Desarrollo Asistido por IA', en: 'Automated Testing & AI-Assisted Development' },
      company: 'Transversal',
      description: {
        es: 'Migración de Jasmine a Jest con tests unitarios, mocks y espías. Desarrollo asistido por IA con Claude Code, Gemini y ChatGPT para análisis de código, depuración, refactorización y desarrollo multifichero, siempre con revisión y validación humana.',
        en: 'Migration from Jasmine to Jest with unit tests, mocks and spies. AI-assisted development with Claude Code, Gemini and ChatGPT for codebase analysis, debugging, refactoring and multi-file development, always with human review and validation.'
      },
      technologies: ['Jest', 'Jasmine', 'Claude Code', 'AI', 'Testing']
    },
    {
      name: { es: 'Componentes UI Reutilizables e Integración Enterprise', en: 'Reusable UI Components & Enterprise Integration' },
      company: 'Deloitte / NTT DATA',
      description: {
        es: 'Librerías compartidas de componentes documentadas con Storybook, integración de APIs REST, detección de iframes y adaptación de UI para entornos de cliente, colaboración con equipos backend y arquitectos de software.',
        en: 'Shared component libraries documented with Storybook, REST API integration, iframe detection and UI adaptation for client environments, collaboration with backend teams and software architects.'
      },
      technologies: ['Storybook', 'Angular', 'Ionic', 'SCSS', 'REST APIs']
    }
  ],
  education: [
    {
      degree: { es: 'Técnico Superior en Desarrollo de Aplicaciones Web (DAW)', en: 'Higher Degree in Web Application Development (DAW)' },
      institution: 'ADA ITS Sevilla',
      period: '2018 - 2020'
    }
  ],
  certifications: [
    {
      name: { es: 'Certificación Oficial de Angular (Nivel 2)', en: 'Official Angular Certification (Level 2)' },
      file: 'assets/docs/Manuel_Alba_Hornillo_Angular_Level_2_Certification.pdf'
    }
  ],
  birthDate: '1999-04-23',
  personality: {
    es: 'Persona activa y resolutiva, apasionada por la tecnología y en permanente búsqueda de superación. Es deportista (practica boxeo y tenis de forma habitual), metódico en el trabajo y orientado a asumir retos y responsabilidades crecientes.',
    en: 'An active, problem-solving person passionate about technology and always pursuing self-improvement. He is a dedicated athlete (regularly trains boxing and tennis), methodical at work and driven to take on growing challenges and responsibilities.'
  },
  hobbies: [
    {
      name: 'Boxeo',
      description: {
        es: 'Entrena boxeo habitualmente como disciplina de foco, resiliencia y constancia.',
        en: 'He trains boxing regularly as a discipline of focus, resilience and consistency.'
      }
    },
    {
      name: 'Tenis',
      description: {
        es: 'Practica tenis, combinando intensidad y constancia en la cancha.',
        en: 'He plays tennis, combining intensity and consistency on the court.'
      }
    },
    {
      name: 'Deporte y vida activa',
      description: {
        es: 'Mantiene una rutina deportiva activa para cuidar el cuerpo y la mente.',
        en: 'He keeps an active sports routine to stay sharp in both body and mind.'
      }
    }
  ],
  methodology: {
    es: 'Trabaja de forma ágil e iterativa, con entrega incremental de valor. Prioriza la calidad del código, la cobertura de tests (con Jest) y las buenas prácticas, manteniendo comunicación continua con el equipo y revisiones de código periódicas.',
    en: 'He works in an agile, iterative way with incremental value delivery. He prioritizes code quality, test coverage (with Jest) and best practices, keeping continuous team communication and regular code reviews.'
  },
  salary: {
    es: 'Sus pretensiones salariales son flexibles y acordes al mercado. Valora más los proyectos técnicamente retadores, un buen ambiente de equipo y las oportunidades de crecimiento a largo plazo.',
    en: 'His salary expectations are flexible and market-aligned. He values technically challenging projects, a strong team culture and long-term growth opportunities even more.'
  },
  availability: {
    es: 'Está totalmente disponible para nuevas oportunidades laborales. Su incorporación puede ser inmediata o según lo que se acuerde con la empresa.',
    en: 'He is fully open to new job opportunities. He can onboard immediately or as agreed with the company.'
  },
  goals: {
    es: 'Su objetivo a medio plazo es seguir evolucionando como ingeniero, asumir liderazgo técnico y consolidar su carrera en equipos de producto internacionales.',
    en: 'His medium-term goal is to keep evolving as an engineer, take on technical leadership and build his career on international product teams.'
  },
  mobility: {
    available: true,
    preference: { es: 'Estados Unidos', en: 'the United States' },
    statement: {
      es: 'Tiene total disponibilidad para proyectos internacionales y para reubicarse. Su preferencia clara es trabajar y establecerse en Estados Unidos.',
      en: 'He is fully available for international projects and relocation. His clear preference is to work and settle in the United States.'
    }
  },
  languages: [
    { name: 'Español', level: { es: 'Nativo', en: 'Native' } },
    { name: 'Inglés', level: { es: 'B2 - Dominio profesional', en: 'B2 - Professional proficiency' } }
  ]
};