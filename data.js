/*
 * CONTENIDO EDITABLE. Ninguna idea futura se presenta como proyecto iniciado.
 * Puedes agregar elementos a projects o documents, en español e inglés.
 * Publica solamente material propio o autorizado.
 */
window.PORTFOLIO_DATA = {
  projects: [
    {
      number: '01', featured: true, category: 'investigacion',
      eyebrow: { es: 'INVESTIGACIÓN / TESIS DE MAGÍSTER', en: 'RESEARCH / MASTER’S THESIS' },
      title: { es: 'Subsidios al transporte público', en: 'Public transport subsidies' },
      description: {
        es: 'Modelo de elección discreta nested logit con congestión, efecto Mohring y heterogeneidad socioeconómica. Simulación de políticas de subsidio, escenarios contrafactuales y evaluación de bienestar. Repositorio con código MATLAB y Stata.',
        en: 'A nested logit discrete-choice model with congestion, the Mohring effect and socioeconomic heterogeneity. Subsidy policy simulations, counterfactual scenarios and welfare analysis. Repository with MATLAB and Stata code.'
      },
      tags: ['MATLAB', 'Stata', 'Nested logit', 'Simulation'],
      url: 'https://github.com/Diosephe/tesis-subsidios-transporte'
    },
    {
      number: '02', category: 'datos',
      eyebrow: { es: 'PROYECTO FORMATIVO / ECONOMÍA', en: 'COURSE PROJECT / ECONOMICS' },
      title: { es: 'Atlas de indicadores económicos (WDI)', en: 'World Development Indicators atlas' },
      description: {
        es: 'Panel país-año 2010–2023 con indicadores del Banco Mundial. Limpieza, análisis exploratorio y regresión OLS para estudiar el PIB per cápita.',
        en: 'A 2010–2023 country-year panel using World Bank indicators. Data preparation, exploratory analysis and OLS regression focused on GDP per capita.'
      },
      tags: ['Python', 'Jupyter', 'EDA', 'OLS'],
      url: 'https://github.com/Diosephe/wdi-atlas-economy'
    },
    {
      number: '03', category: 'datos',
      eyebrow: { es: 'PROYECTO FORMATIVO / ESTADÍSTICA', en: 'COURSE PROJECT / STATISTICS' },
      title: { es: 'Inferencia estadística con ENCAVI', en: 'Statistical inference using ENCAVI' },
      description: {
        es: 'Análisis de datos ENCAVI 2023–2024 para jóvenes de 18 a 29 años: probabilidad, teorema central del límite, intervalos de confianza y pruebas de hipótesis.',
        en: 'Analysis of Chilean ENCAVI 2023–2024 data for adults aged 18–29: probability, the central limit theorem, confidence intervals and hypothesis tests.'
      },
      tags: ['Python', 'Inference', 'LaTeX', 'ENCAVI'],
      url: 'https://github.com/Diosephe/inferencias-encavi-2023-2024'
    },
    {
      number: '04', category: 'software',
      eyebrow: { es: 'EJERCICIO DE PROGRAMACIÓN / PYTHON', en: 'PROGRAMMING PROJECT / PYTHON' },
      title: { es: 'Agenda de contactos con POO', en: 'Object-oriented contacts manager' },
      description: {
        es: 'Aplicación de consola en Python para gestionar contactos mediante programación orientada a objetos, validaciones, operaciones CRUD y pruebas unitarias.',
        en: 'A Python console application for managing contacts using object-oriented programming, input validation, CRUD operations and unit tests.'
      },
      tags: ['Python', 'OOP', 'CRUD', 'unittest'],
      url: 'https://github.com/Diosephe/agenda-contactos-poo'
    },
    {
      number: '05',
      category: 'investigacion',
      eyebrow: { es: 'ECONOMETRÍA APLICADA', en: 'APPLIED ECONOMETRICS' },
      title: {
        es: 'Evaluación de una cuenta digital para pymes',
        en: 'Evaluation of a digital account for small businesses'
      },
      description: {
        es: 'Análisis en Stata de empleo y tramos de ventas con datos del SII y aperturas de cuentas simuladas.',
        en: 'Stata analysis of employment and sales brackets using Chilean tax data and simulated account openings.'
      },
      tags: ['Stata', 'Python', 'AIPW', 'CSDID'],
      url: 'https://github.com/Diosephe/evaluaci-n-cuenta-digital'
    }
  ],
  documents: [
    {
      type: {es: 'INFORME / ANÁLISIS ECONÓMICO', en: 'REPORT / ECONOMIC ANALYSIS'},
      title: {es: 'Informe del proyecto WDI', en: 'WDI project report'},
      description: {
        es: 'Material e informe técnico del análisis exploratorio de indicadores económicos. El enlace lleva a una carpeta pública del repositorio, no a un PDF directo.',
        en: 'Report and supporting materials for the exploratory analysis of economic indicators. The link opens a public repository folder, not a direct PDF.'
      },
      format: {es: 'CARPETA EN GITHUB', en: 'GITHUB FOLDER'},
      url: 'https://github.com/Diosephe/wdi-atlas-economy/tree/main/report'
    },
    {
      type: {es: 'INFORME / INFERENCIA ESTADÍSTICA', en: 'REPORT / STATISTICAL INFERENCE'},
      title: {es: 'Informe de inferencia ENCAVI', en: 'ENCAVI statistical inference report'},
      description: {
        es: 'Informe y material reproducible del estudio con ENCAVI 2023–2024. El enlace lleva a una carpeta pública del repositorio.',
        en: 'Report and reproducible materials for the ENCAVI 2023–2024 study. The link opens a public repository folder.'
      },
      format: {es: 'CARPETA EN GITHUB', en: 'GITHUB FOLDER'},
      url: 'https://github.com/Diosephe/inferencias-encavi-2023-2024/tree/main/informe'
    }
  ]
};
