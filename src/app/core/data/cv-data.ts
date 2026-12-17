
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
      es: `Más de ${years} años de experiencia desarrollando y evolucionando aplicaciones web empresariales, principalmente en el ámbito de la contabilidad financiera y la tesorería. Especializado en Angular y TypeScript, con experiencia en arquitectura frontend modular, integración con APIs REST, modernización de aplicaciones, testing automatizado y optimización del rendimiento. También he trabajado en proyectos de los sectores público y de transporte. Trabajo con autonomía técnica en entornos complejos, colaborando con arquitectos de software, equipos backend y clientes. Integro herramientas de inteligencia artificial, especialmente Claude Code, en mi flujo habitual de desarrollo para analizar código, resolver problemas y abordar refactorizaciones y tareas complejas, manteniendo siempre la revisión y validación técnica de los resultados.`,
      en: `${years}+ years of experience developing and evolving enterprise web applications, primarily in financial accounting and treasury. Specialized in Angular and TypeScript, with experience in modular frontend architecture, REST API integration, application modernization, automated testing, and performance optimization. I have also worked on projects in the public sector and transportation industry. I work autonomously in complex environments, collaborating with software architects, backend teams, and clients. I integrate AI tools, especially Claude Code, into my daily development workflow to analyze code, solve problems, and tackle complex refactoring and development tasks, while maintaining technical review and validation of the results.`
    };
  },
  stack: [
    'Angular 19+',
    'TypeScript',
    'RxJS',
    'Signals',
    'Jest',
    'Tailwind CSS',
    'SCSS',
    'Storybook',
    'Ionic',
    'MongoDB',
    'REST APIs',
    'CI/CD',
    'Jenkins',
    'Node.js'
  ],
  highlights: [
    {
      es: 'Migró dos aplicaciones empresariales en producción desde Angular 18 y Angular 19 hasta Angular 22, resolviendo incompatibilidades y adaptando componentes, formularios y mecanismos de reactividad.',
      en: 'Migrated two production enterprise applications from Angular 18 and Angular 19 to Angular 22, resolving compatibility issues and adapting components, forms, and reactivity mechanisms.'
    },
    {
      es: 'Migró suites de pruebas automatizadas de Jasmine a Jest, incluyendo configuración, adaptación de tests unitarios, mocks y espías.',
      en: 'Migrated automated test suites from Jasmine to Jest, including configuration and adaptation of unit tests, mocks, and spies.'
    },
    {
      es: 'Optimizó aplicaciones que gestionan millones de registros mediante carga progresiva, renderizado incremental y técnicas como ChangeDetectionStrategy.OnPush.',
      en: 'Optimized applications handling millions of records through progressive loading, incremental rendering, and techniques such as ChangeDetectionStrategy.OnPush.'
    },
    {
      es: 'Mejoró procesos de exportación a Excel y adaptó interfaces para aplicaciones integradas en entornos de cliente mediante iframes.',
      en: 'Improved Excel export processes and adapted interfaces for applications embedded in client environments through iframes.'
    },
    {
      es: 'Desarrolló y mantuvo componentes de interfaz reutilizables documentados con Storybook, trabajando con aplicaciones Angular e Ionic.',
      en: 'Developed and maintained reusable UI components documented with Storybook, working with Angular and Ionic applications.'
    },
    {
      es: 'Trabaja con autonomía técnica como único desarrollador frontend de su proyecto actual, coordinándose con arquitectos de software, equipos backend y clientes.',
      en: 'Works with technical autonomy as the sole frontend developer on his current project, coordinating with software architects, backend teams, and clients.'
    }
  ],
  experience: [
    {
      title: { es: 'Senior Frontend Engineer', en: 'Senior Frontend Engineer' },
      company: 'NTT DATA',
      period: { es: '07/2024 - Presente', en: 'Jul 2024 - Present' },
      location: { es: 'Sevilla, España', en: 'Seville, Spain' },
      description: {
        es: 'Desarrollo y mantengo aplicaciones empresariales de contabilidad financiera y tesorería con Angular y TypeScript. Soy el único desarrollador frontend de mi proyecto actual, con autonomía en la implementación de soluciones frontend y coordinación directa con el arquitecto de software, el equipo backend y el cliente.',
        en: 'I develop and maintain enterprise financial accounting and treasury applications using Angular and TypeScript. I am the sole frontend developer on my current project, with autonomy in frontend implementation and direct coordination with the software architect, backend team, and client.'
      },
      achievements: [
        {
          es: 'Migración de dos aplicaciones en producción desde Angular 18 y Angular 19 hasta Angular 22, manteniendo su funcionalidad durante el proceso de modernización.',
          en: 'Migrated two production applications from Angular 18 and Angular 19 to Angular 22, preserving their existing functionality throughout the modernization process.'
        },
        {
          es: 'Actualización de dependencias y librerías, resolución de incompatibilidades y adaptación de componentes, formularios, Angular Signals y mecanismos de detección de cambios.',
          en: 'Updated dependencies and libraries, resolved compatibility issues, and adapted components, forms, Angular Signals, and change detection mechanisms.'
        },
        {
          es: 'Migración de suites de pruebas de Jasmine a Jest, incluyendo instalación, configuración y adaptación de tests unitarios, mocks y espías.',
          en: 'Migrated Jasmine test suites to Jest, including installation, configuration, and adaptation of unit tests, mocks, and spies.'
        },
        {
          es: 'Implementación de mecanismos de carga progresiva y renderizado incremental para optimizar aplicaciones que gestionan conjuntos de datos de millones de registros, utilizando ChangeDetectionStrategy.OnPush y otras técnicas de optimización.',
          en: 'Implemented progressive loading and incremental rendering mechanisms to optimize applications handling datasets containing millions of records, using ChangeDetectionStrategy.OnPush and other performance optimization techniques.'
        },
        {
          es: 'Mejoras en el rendimiento de los procesos de exportación a Excel.',
          en: 'Improved the performance of Excel export processes.'
        },
        {
          es: 'Detección de la ejecución de la aplicación dentro de un iframe y adaptación de la interfaz al entorno, incluyendo la ocultación de la navegación propia cuando se integra en la plataforma del cliente.',
          en: 'Implemented iframe environment detection and adapted the interface accordingly, including hiding the application navigation when embedded within the client platform.'
        },
        {
          es: 'Trabajo con autonomía técnica como único desarrollador frontend del proyecto, participando en decisiones de implementación y coordinándome con los equipos implicados.',
          en: 'Work with technical autonomy as the sole frontend developer on the project, contributing to implementation decisions and coordinating with the teams involved.'
        }
      ],
      technologies: [
        'Angular',
        'TypeScript',
        'RxJS',
        'Angular Signals',
        'Jest',
        'REST APIs',
        'Jenkins'
      ]
    },
    {
      title: { es: 'Frontend Developer', en: 'Frontend Developer' },
      company: 'Deloitte',
      period: { es: '09/2020 - 06/2024', en: 'Sep 2020 - Jun 2024' },
      location: { es: 'Sevilla, España', en: 'Seville, Spain' },
      description: {
        es: 'Inicié mi trayectoria en Deloitte mediante una beca en septiembre de 2020, evolucionando a Junior Developer en enero de 2021 y posteriormente a Frontend Developer. Durante esta etapa trabajé en el desarrollo y mantenimiento de aplicaciones web con Angular, TypeScript, Ionic, JavaScript, HTML5, CSS3 y SCSS. Participé en la construcción de arquitecturas frontend modulares, el desarrollo de componentes reutilizables y la evolución de una librería compartida de interfaz documentada con Storybook. También trabajé en la integración con servicios backend mediante APIs REST y en colaboración con equipos multidisciplinares siguiendo metodologías ágiles.',
        en: 'I started my career at Deloitte as an intern in September 2020, progressing to Junior Developer in January 2021 and subsequently to Frontend Developer. During this period, I worked on developing and maintaining web applications using Angular, TypeScript, Ionic, JavaScript, HTML5, CSS3, and SCSS. I contributed to modular frontend architectures, reusable components, and the development and maintenance of a shared UI component library documented with Storybook. I also worked on REST API integrations and collaborated with multidisciplinary teams following Agile methodologies.'
      },
      achievements: [
        {
          es: 'Desarrollo de aplicaciones web utilizando Angular, TypeScript, Ionic, JavaScript, HTML5, CSS3 y SCSS.',
          en: 'Developed web applications using Angular, TypeScript, Ionic, JavaScript, HTML5, CSS3, and SCSS.'
        },
        {
          es: 'Desarrollo de arquitecturas frontend modulares, con especial atención a la reutilización y mantenibilidad de componentes.',
          en: 'Developed modular frontend architectures, with a focus on component reusability and maintainability.'
        },
        {
          es: 'Desarrollo y mantenimiento de una librería centralizada de componentes UI, documentada mediante Storybook y compartida entre diferentes aplicaciones.',
          en: 'Contributed to the development and maintenance of a centralized UI component library, documented with Storybook and shared across multiple applications.'
        },
        {
          es: 'Implementación de interfaces responsivas, adaptadas a distintos dispositivos y resoluciones.',
          en: 'Implemented responsive interfaces adapted to different devices and screen resolutions.'
        },
        {
          es: 'Integración de aplicaciones frontend con servicios backend mediante APIs REST.',
          en: 'Integrated frontend applications with backend services through REST APIs.'
        },
        {
          es: 'Colaboración con equipos backend que trabajan con Java y MySQL, participando en la integración entre frontend y backend.',
          en: 'Collaborated with backend teams working with Java and MySQL, contributing to frontend-backend integration.'
        },
        {
          es: 'Trabajo en equipos multidisciplinares siguiendo metodologías ágiles.',
          en: 'Worked in multidisciplinary teams following Agile methodologies.'
        }
      ],
      technologies: [
        'Angular',
        'Ionic',
        'Storybook',
        'SCSS',
        'Java',
        'MySQL',
        'REST APIs'
      ]
    }
  ],
  projects: [
    {
      name: {
        es: 'Aplicaciones de Contabilidad Financiera y Tesorería',
        en: 'Financial Accounting & Treasury Applications'
      },
      company: 'NTT DATA',
      description: {
        es: 'Desarrollo y mantenimiento de aplicaciones empresariales de contabilidad financiera y tesorería, con flujos de negocio complejos, tablas de datos de gran volumen, filtros, formularios y paneles construidos con Angular y TypeScript.',
        en: 'Development and maintenance of enterprise financial accounting and treasury applications, featuring complex business workflows, large data tables, filters, forms, and dashboards built with Angular and TypeScript.'
      },
      technologies: ['Angular', 'TypeScript', 'RxJS', 'REST APIs']
    },
    {
      name: { es: 'Modernización de aplicaciones Angular', en: 'Angular Modernization' },
      company: 'NTT DATA',
      description: {
        es: 'Migración de dos aplicaciones en producción desde Angular 18 y Angular 19 hasta Angular 22. El trabajo incluye actualización de dependencias, resolución de incompatibilidades y adaptación de componentes, formularios, Signals y mecanismos de renderizado.',
        en: 'Migration of two production applications from Angular 18 and Angular 19 to Angular 22. The work includes dependency updates, compatibility fixes, and adaptation of components, forms, Signals, and rendering mechanisms.'
      },
      technologies: ['Angular', 'Angular Signals', 'TypeScript', 'Jest']
    },
    {
      name: {
        es: 'Optimización del rendimiento frontend',
        en: 'Frontend Performance Engineering'
      },
      company: 'NTT DATA',
      description: {
        es: 'Mejoras de rendimiento en aplicaciones que gestionan millones de registros mediante carga progresiva, renderizado incremental, ChangeDetectionStrategy.OnPush y optimización de procesos de exportación a Excel.',
        en: 'Performance improvements in applications handling millions of records through progressive loading, incremental rendering, ChangeDetectionStrategy.OnPush, and Excel export process optimization.'
      },
      technologies: ['Angular', 'Performance', 'RxJS', 'TypeScript']
    },
    {
      name: {
        es: 'Testing automatizado y desarrollo asistido por IA',
        en: 'Automated Testing & AI-Assisted Development'
      },
      company: 'Transversal',
      description: {
        es: 'Migración de suites de pruebas de Jasmine a Jest, incluyendo tests unitarios, mocks y espías. Uso de herramientas de IA como Claude Code, Gemini y ChatGPT para apoyar el análisis de código, la depuración, las refactorizaciones y el desarrollo de cambios que afectan a varios archivos, manteniendo siempre la revisión y validación técnica.',
        en: 'Migration of test suites from Jasmine to Jest, including unit tests, mocks, and spies. Use of AI tools such as Claude Code, Gemini, and ChatGPT to support code analysis, debugging, refactoring, and multi-file development, while maintaining technical review and validation.'
      },
      technologies: ['Jest', 'Jasmine', 'Claude Code', 'AI', 'Testing']
    },
    {
      name: {
        es: 'Componentes reutilizables e integración frontend',
        en: 'Reusable UI Components & Enterprise Integration'
      },
      company: 'Deloitte / NTT DATA',
      description: {
        es: 'Experiencia en el desarrollo y mantenimiento de librerías compartidas de componentes documentadas con Storybook, integración con APIs REST y adaptación de interfaces para aplicaciones embebidas en iframes. Colaboración con arquitectos de software y equipos backend.',
        en: 'Experience developing and maintaining shared component libraries documented with Storybook, integrating REST APIs, and adapting interfaces for applications embedded in iframes. Collaboration with software architects and backend teams.'
      },
      technologies: ['Storybook', 'Angular', 'Ionic', 'SCSS', 'REST APIs']
    }
  ],
  education: [
    {
      degree: {
        es: 'Técnico Superior en Desarrollo de Aplicaciones Web (DAW)',
        en: 'Higher Technician Diploma in Web Application Development (DAW)'
      },
      institution: 'ADA ITS Sevilla',
      period: '2018 - 2020'
    }
  ],
  certifications: [
    {
      name: {
        es: 'Certificación Oficial de Angular (Nivel 2)',
        en: 'Official Angular Certification (Level 2)'
      },
      file: 'assets/docs/Manuel_Alba_Hornillo_Angular_Level_2_Certification.pdf'
    }
  ],
  birthDate: '1999-04-23',
  personality: {
    es: 'Persona activa y resolutiva, apasionada por la tecnología y en permanente búsqueda de superación. Practica boxeo y tenis de forma habitual, es metódico en el trabajo y está orientado a asumir nuevos retos y responsabilidades.',
    en: 'An active and resourceful person, passionate about technology and continuous self-improvement. He regularly practices boxing and tennis, is methodical at work, and is motivated by taking on new challenges and responsibilities.'
  },
  hobbies: [
    {
      name: 'Boxeo',
      description: {
        es: 'Entrena boxeo habitualmente como disciplina de foco, resiliencia y constancia.',
        en: 'He trains boxing regularly as a discipline that develops focus, resilience, and consistency.'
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
        en: 'He maintains an active sports routine to support both physical and mental well-being.'
      }
    }
  ],
  methodology: {
    es: 'Trabajo de forma ágil e iterativa, priorizando la entrega incremental de funcionalidades, la calidad del código, el testing automatizado con Jest y las buenas prácticas de desarrollo. Mantengo una comunicación continua con los equipos implicados y procuro que las soluciones sean mantenibles y estén técnicamente validadas.',
    en: 'I work in an agile and iterative way, prioritizing incremental feature delivery, code quality, automated testing with Jest, and development best practices. I maintain continuous communication with the teams involved and focus on building maintainable, technically validated solutions.'
  },
  salary: {
    es: 'Mis pretensiones salariales son flexibles y acordes al mercado. Valoro especialmente los proyectos técnicamente retadores, un buen ambiente de equipo y las oportunidades de crecimiento a largo plazo.',
    en: 'My salary expectations are flexible and market-aligned. I particularly value technically challenging projects, a strong team culture, and long-term growth opportunities.'
  },
  availability: {
    es: 'Estoy abierto a valorar nuevas oportunidades laborales. Mi incorporación podría ser inmediata o acordarse en función de las necesidades de la empresa.',
    en: 'I am open to considering new job opportunities. My start date could be immediate or arranged according to the company’s needs.'
  },
  goals: {
    es: 'Mi objetivo a medio plazo es seguir evolucionando como ingeniero frontend, profundizar en decisiones técnicas y asumir progresivamente mayores responsabilidades, incluyendo liderazgo técnico, en equipos de producto internacionales.',
    en: 'My medium-term goal is to continue growing as a frontend engineer, deepen my involvement in technical decisions, and progressively take on greater responsibilities, including technical leadership, within international product teams.'
  },
  mobility: {
    available: true,
    preference: { es: 'Estados Unidos', en: 'the United States' },
    statement: {
      es: 'Estoy disponible para participar en proyectos internacionales y valorar oportunidades de reubicación. Mi preferencia es trabajar y establecerme en Estados Unidos.',
      en: 'I am available for international projects and open to relocation opportunities. My preference is to work and settle in the United States.'
    }
  },
  languages: [
    { name: 'Español', level: { es: 'Nativo', en: 'Native' } },
    { name: 'Inglés', level: { es: 'B2 - Intermedio alto', en: 'B2 - Upper-Intermediate' } }
  ]
};
