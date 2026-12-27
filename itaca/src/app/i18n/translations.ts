export const LANGS = ['en', 'es'] as const;
export type Lang = (typeof LANGS)[number];

/** A text that has a version in every supported language. */
export type Localized = Record<Lang, string>;

const en = {
  language: {
    label: 'Language',
    en: 'English',
    es: 'Español',
  },
  nav: {
    toggle: 'Toggle navigation',
    home: 'Home',
    about: 'About',
    portfolio: 'Portfolio',
    blog: 'Blog',
  },
  footer: {
    rights: '2025 Itaca Lab | Diego Naranjo. All rights reserved.',
  },
  home: {
    tagline: 'Building bridges between software, data, and the people behind them.',
    intro: [
      'Itaca Lab is a creative and technical voyage — a place where ideas are launched like ships into uncharted seas. Inspired by the epic journeys of the Iliad and Odyssey, this space embraces the spirit of exploration, perseverance, and discovery. Founded by a software engineer with a passion for system architecture, programming languages, IoT and data processing, Itaca Lab is where experimentation meets engineering discipline. It is a workshop for building not just software, but the frameworks and infrastructures that empower it — from robust backend architectures to efficient data pipelines, from embedded IoT devices to innovative programming paradigms.',
      'In this lab, technology is both the vessel and the ocean. We experiment with emerging tools, design scalable systems, and explore how data and connected devices can transform the way we interact with the world. Our compass points toward creativity, technical excellence, and the pursuit of meaningful solutions. Every line of code, every prototype, and every dataset we work with is part of a greater odyssey — one that blends ancient inspiration with modern innovation. Itaca Lab is not just a destination, but the endless journey toward mastering the craft of building the future.',
    ],
    logoAlt: 'Itaca Lab logo',
    companiesTitle: 'Some companies we worked with',
    blocks: [
      {
        title: 'Software Architect and System Design',
        text: 'At Itaca Lab, we focus on designing systems that are scalable, resilient, and aligned with real business needs. Our approach to software architecture emphasizes simplicity, maintainability, and long-term sustainability. By combining strong engineering principles with modern architectural patterns, we help organizations design systems that can evolve as their products and teams grow. We believe good architecture is not just about technology, but about enabling teams to build reliable software efficiently.',
      },
      {
        title: 'Data Engineering',
        text: 'Itaca Lab specializes in building reliable data platforms and pipelines that transform raw data into meaningful insights. We focus on designing data systems that are robust, automated, and easy to maintain over time. By applying software engineering principles to data infrastructure, we help organizations improve data quality, trust, and accessibility. Our goal is to enable teams to leverage their data effectively and make better decisions through well-designed data platforms.',
      },
      {
        title: 'Cloud Engineering',
        text: 'Cloud technologies enable organizations to build flexible and scalable platforms, and at Itaca Lab we help design and implement cloud-native solutions that take full advantage of these capabilities. With experience working in modern cloud ecosystems—particularly within Azure—we focus on building secure, reliable, and cost-efficient infrastructure. Our approach combines cloud engineering with strong foundations in software and data engineering to create platforms that are ready to scale and adapt to future needs.',
      },
    ],
  },
  about: {
    laika: {
      title: 'Laika (CEO)',
      imageAlt: 'Laika, CEO of Itaca Lab',
      paragraphs: [
        'Laika is the visionary behind every strategic decision — especially those involving snacks, park visits, and optimal nap distribution. With a strong paw in long-term planning, she ensures the company stays aligned with its core values: loyalty, curiosity, and daily sunbathing. Her leadership style combines firm eye contact, tail-driven enthusiasm, and an unmatched ability to sense opportunity (or food) from miles away. When she’s not reviewing quarterly treat projections, she’s mentoring the team on resilience, patience, and the importance of celebrating small wins.',
      ],
    },
    lulo: {
      title: 'Lulo (CTO)',
      imageAlt: 'Lulo, CTO of Itaca Lab',
      paragraphs: [
        'Lulo is the technical mastermind of the organization, constantly pushing the boundaries of innovation — especially in the fields of strategic barking and perimeter security.',
        'She believes in scalable architectures, particularly when it comes to expanding nap locations across the house. Her debugging methodology is simple: stare at the problem, tilt head 45 degrees, reassess, repeat. With a sharp instinct for detecting anomalies (like suspicious delivery people), she ensures the infrastructure remains secure, stable, and snack-compliant.',
      ],
    },
    diego: {
      title: 'Diego (Human Intern)',
      imageAlt: 'Diego Naranjo',
      paragraphs: [
        'Diego is a software engineer with 7 years of experience working with data across multiple roles, from development to data engineering. He holds a Master’s degree in Software Engineering and currently works extensively with Azure and its data engineering services, building reliable and scalable data solutions.',
        'He is continuously learning about software and data architecture, aiming to design systems that are robust, maintainable, and aligned with business goals. He is the creator of the Itaca project, an initiative focused on connecting and teaching others about software and data architecture.',
        'Above all, he remains curious, open to learning, and committed to constant improvement — under the supervision of two very capable executives.',
      ],
    },
  },
  portfolio: {
    title: 'Portfolio',
    subtitle: 'A selection of projects built across data, backend, and frontend engineering.',
    cta: 'View project →',
  },
  blog: {
    title: 'Blog',
    subtitle: 'Thoughts on software, data, and everything in between.',
    cta: 'Read more →',
  },
};

export type Translations = typeof en;

const es: Translations = {
  language: {
    label: 'Idioma',
    en: 'English',
    es: 'Español',
  },
  nav: {
    toggle: 'Abrir o cerrar el menú',
    home: 'Inicio',
    about: 'Nosotros',
    portfolio: 'Portafolio',
    blog: 'Blog',
  },
  footer: {
    rights: '2025 Itaca Lab | Diego Naranjo. Todos los derechos reservados.',
  },
  home: {
    tagline: 'Construyendo puentes entre el software, los datos y las personas detrás de ellos.',
    intro: [
      'Itaca Lab es una travesía creativa y técnica: un lugar donde las ideas zarpan como barcos hacia mares inexplorados. Inspirado en los viajes épicos de la Ilíada y la Odisea, este espacio abraza el espíritu de la exploración, la perseverancia y el descubrimiento. Fundado por un ingeniero de software apasionado por la arquitectura de sistemas, los lenguajes de programación, el IoT y el procesamiento de datos, Itaca Lab es donde la experimentación se encuentra con la disciplina de la ingeniería. Es un taller para construir no solo software, sino también los marcos y las infraestructuras que lo hacen posible: desde arquitecturas backend robustas hasta pipelines de datos eficientes, desde dispositivos IoT embebidos hasta paradigmas de programación innovadores.',
      'En este laboratorio, la tecnología es a la vez el barco y el océano. Experimentamos con herramientas emergentes, diseñamos sistemas escalables y exploramos cómo los datos y los dispositivos conectados pueden transformar la forma en que interactuamos con el mundo. Nuestra brújula apunta hacia la creatividad, la excelencia técnica y la búsqueda de soluciones con sentido. Cada línea de código, cada prototipo y cada conjunto de datos con el que trabajamos es parte de una odisea mayor, una que combina la inspiración antigua con la innovación moderna. Itaca Lab no es solo un destino, sino el viaje sin fin hacia el dominio del oficio de construir el futuro.',
    ],
    logoAlt: 'Logo de Itaca Lab',
    companiesTitle: 'Algunas empresas con las que hemos trabajado',
    blocks: [
      {
        title: 'Arquitectura de Software y Diseño de Sistemas',
        text: 'En Itaca Lab nos enfocamos en diseñar sistemas escalables, resilientes y alineados con las necesidades reales del negocio. Nuestro enfoque de arquitectura de software prioriza la simplicidad, la mantenibilidad y la sostenibilidad a largo plazo. Combinando principios sólidos de ingeniería con patrones arquitectónicos modernos, ayudamos a las organizaciones a diseñar sistemas que evolucionan a medida que crecen sus productos y equipos. Creemos que una buena arquitectura no se trata solo de tecnología, sino de permitir que los equipos construyan software confiable de forma eficiente.',
      },
      {
        title: 'Ingeniería de Datos',
        text: 'Itaca Lab se especializa en construir plataformas y pipelines de datos confiables que transforman datos en bruto en información valiosa. Nos enfocamos en diseñar sistemas de datos robustos, automatizados y fáciles de mantener en el tiempo. Aplicando principios de ingeniería de software a la infraestructura de datos, ayudamos a las organizaciones a mejorar la calidad, la confianza y la accesibilidad de sus datos. Nuestro objetivo es que los equipos aprovechen sus datos de forma efectiva y tomen mejores decisiones gracias a plataformas de datos bien diseñadas.',
      },
      {
        title: 'Ingeniería en la Nube',
        text: 'Las tecnologías en la nube permiten a las organizaciones construir plataformas flexibles y escalables, y en Itaca Lab ayudamos a diseñar e implementar soluciones nativas de la nube que aprovechan al máximo estas capacidades. Con experiencia en ecosistemas cloud modernos, especialmente en Azure, nos enfocamos en construir infraestructura segura, confiable y eficiente en costos. Nuestro enfoque combina la ingeniería en la nube con bases sólidas en ingeniería de software y de datos para crear plataformas listas para escalar y adaptarse a las necesidades futuras.',
      },
    ],
  },
  about: {
    laika: {
      title: 'Laika (CEO)',
      imageAlt: 'Laika, CEO de Itaca Lab',
      paragraphs: [
        'Laika es la visionaria detrás de cada decisión estratégica, en especial las que tienen que ver con snacks, visitas al parque y la distribución óptima de las siestas. Con una pata firme en la planeación a largo plazo, se asegura de que la empresa se mantenga fiel a sus valores: lealtad, curiosidad y baños de sol diarios. Su estilo de liderazgo combina el contacto visual firme, el entusiasmo impulsado por la cola y una habilidad inigualable para detectar oportunidades (o comida) a kilómetros de distancia. Cuando no está revisando las proyecciones trimestrales de premios, guía al equipo en resiliencia, paciencia y la importancia de celebrar los pequeños logros.',
      ],
    },
    lulo: {
      title: 'Lulo (CTO)',
      imageAlt: 'Lulo, CTO de Itaca Lab',
      paragraphs: [
        'Lulo es la mente técnica maestra de la organización, siempre empujando los límites de la innovación, sobre todo en los campos del ladrido estratégico y la seguridad perimetral.',
        'Cree en las arquitecturas escalables, en particular cuando se trata de ampliar los lugares para tomar siesta por toda la casa. Su metodología de depuración es sencilla: mirar fijamente el problema, inclinar la cabeza 45 grados, reevaluar y repetir. Con un instinto agudo para detectar anomalías (como repartidores sospechosos), se asegura de que la infraestructura se mantenga segura, estable y en cumplimiento con la política de snacks.',
      ],
    },
    diego: {
      title: 'Diego (Pasante Humano)',
      imageAlt: 'Diego Naranjo',
      paragraphs: [
        'Diego es ingeniero de software con 7 años de experiencia trabajando con datos en distintos roles, desde el desarrollo hasta la ingeniería de datos. Tiene una maestría en Ingeniería de Software y actualmente trabaja a fondo con Azure y sus servicios de ingeniería de datos, construyendo soluciones de datos confiables y escalables.',
        'Aprende constantemente sobre arquitectura de software y de datos, con el objetivo de diseñar sistemas robustos, mantenibles y alineados con los objetivos del negocio. Es el creador del proyecto Itaca, una iniciativa enfocada en conectar y enseñar a otros sobre arquitectura de software y de datos.',
        'Por encima de todo, sigue siendo curioso, abierto a aprender y comprometido con la mejora constante, bajo la supervisión de dos ejecutivas muy capaces.',
      ],
    },
  },
  portfolio: {
    title: 'Portafolio',
    subtitle: 'Una selección de proyectos de ingeniería de datos, backend y frontend.',
    cta: 'Ver proyecto →',
  },
  blog: {
    title: 'Blog',
    subtitle: 'Reflexiones sobre software, datos y todo lo que hay en medio.',
    cta: 'Leer más →',
  },
};

export const TRANSLATIONS: Record<Lang, Translations> = { en, es };
