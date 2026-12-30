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
        es: 'En un corredor simulado de Buenos Aires, con un subsidio operativo del 65 %, diferenciar las tarifas por ingreso y horario elevó el bienestar social a cerca de siete veces el del escenario con tarifa uniforme.',
        en: 'In a simulated Buenos Aires corridor with a 65% operating subsidy, varying fares by income and time of day yielded nearly seven times the welfare of the uniform-fare scenario.'
      },
      tags: ['MATLAB', 'Stata', 'Nested logit', 'Simulation'],
      url: 'https://github.com/Diosephe/tesis-subsidios-transporte#resultados-de-bienestar'
    },
    {
      number: '02', category: 'datos',
      eyebrow: { es: 'PROYECTO FORMATIVO / ECONOMÍA', en: 'COURSE PROJECT / ECONOMICS' },
      title: { es: 'Atlas de indicadores económicos (WDI)', en: 'World Development Indicators atlas' },
      description: {
        es: 'La regresión del logaritmo del PIB per cápita obtuvo un R² de 0,849 en prueba. El modelo usó 2.441 observaciones completas del panel WDI 2010–2023.',
        en: 'The regression for log GDP per capita achieved a test R² of 0.849, using 2,441 complete observations from the 2010–2023 WDI panel.'
      },
      tags: ['Python', 'Jupyter', 'EDA', 'OLS'],
      url: 'https://github.com/Diosephe/wdi-atlas-economy'
    },
    {
      number: '03', category: 'datos',
      eyebrow: { es: 'PROYECTO FORMATIVO / ESTADÍSTICA', en: 'COURSE PROJECT / STATISTICS' },
      title: { es: 'Inferencia estadística con ENCAVI', en: 'Statistical inference using ENCAVI' },
      description: {
        es: 'En 2.054 jóvenes, el promedio fue de 3,33 comidas diarias. La prueba entre actividad física y categoría de comidas no detectó una asociación significativa (p = 0,193).',
        en: 'Among 2,054 young adults, the mean was 3.33 meals per day. The test found no statistically significant association between physical activity and meal-frequency category (p = 0.193).'
      },
      tags: ['Python', 'Inference', 'LaTeX', 'ENCAVI'],
      url: 'https://github.com/Diosephe/inferencias-encavi-2023-2024'
    },
    {
      number: '04', category: 'software',
      eyebrow: { es: 'EJERCICIO DE PROGRAMACIÓN / PYTHON', en: 'PROGRAMMING PROJECT / PYTHON' },
      title: { es: 'Agenda de contactos con POO', en: 'Object-oriented contacts manager' },
      description: {
        es: 'Agenda de consola en Python para guardar y buscar contactos. Las tres pruebas documentadas cubren el alta y las búsquedas por nombre y por teléfono.',
        en: 'A Python console application for managing contacts. Three documented tests cover adding contacts and searching by name or phone number.'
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
        es: 'Usé datos de 6.000 empresas del SII y aperturas simuladas. Los seis intervalos del 95 % de apertura y seguimiento para empleo y tramo de ventas incluyen cero.',
        en: 'Using tax records for 6,000 firms and simulated openings, all six 95% intervals at opening and follow-up for employment and sales brackets included zero.'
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
        es: 'Informe con la preparación del panel WDI, los resultados de la regresión y los gráficos de diagnóstico.',
        en: 'Report on the WDI panel, regression results and diagnostic plots.'
      },
      format: {es: 'PDF EN GITHUB', en: 'PDF ON GITHUB'},
      url: 'https://github.com/Diosephe/wdi-atlas-economy/blob/main/report/Reporte_de_resultados.pdf'
    },
    {
      type: {es: 'INFORME / INFERENCIA ESTADÍSTICA', en: 'REPORT / STATISTICAL INFERENCE'},
      title: {es: 'Informe de inferencia ENCAVI', en: 'ENCAVI statistical inference report'},
      description: {
        es: 'Informe con las estimaciones, la tabla de contingencia y las pruebas sobre actividad física y comidas diarias.',
        en: 'Report with estimates, the contingency table and tests on physical activity and meal frequency.'
      },
      format: {es: 'PDF EN GITHUB', en: 'PDF ON GITHUB'},
      url: 'https://github.com/Diosephe/inferencias-encavi-2023-2024/blob/main/informe/informe_5.pdf'
    }
  ]
};
