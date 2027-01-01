export type CountryCode = 'CL' | 'PE' | 'CO' | 'MX' | 'AR';

export interface CountryPlan {
  nombre: string;
  precio: string;
  subtitulo: string;
  destacado?: boolean;
  incluye: string[];
}

export interface CountryConfig {
  code: CountryCode;
  name: string;
  flag: string;
  monedaNota: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  regulador: string;
  normasClave: {
    codigo: string;
    titulo: string;
    descripcion: string;
  }[];
  registroProfesional: string;
  tributacionNota: string;
  planes: CountryPlan[];
  ciudadPlaceholder: string;
}

export const COUNTRIES: Record<CountryCode, CountryConfig> = {
  CL: {
    code: 'CL',
    name: 'Chile',
    flag: '🇨🇱',
    monedaNota: 'Valores referenciales en UF · Servicios de asesoría exentos de IVA (según giro SII)',
    heroBadge: 'Chile · Cumplimiento DS 44 & Ley Karin',
    heroTitle: 'Prevención de riesgos en terreno y consultoría HSE para empresas en Chile.',
    heroSubtitle:
      'Coordinamos profesionales con registro SEREMI de Salud en todo el país. Gestión mensual en UF, matrices IPER, auditorías y cumplimiento normativo sin fricción operativa.',
    regulador: 'SEREMI de Salud · Dirección del Trabajo · SUSESO',
    normasClave: [
      {
        codigo: 'DS 44',
        titulo: 'Gestión Preventiva de Riesgos',
        descripcion: 'Actualización de Reglamento Interno, matriz IPER, mapas de riesgos y planes de emergencia.',
      },
      {
        codigo: 'Ley 21.643',
        titulo: 'Ley Karin (Acoso y Violencia)',
        descripcion: 'Protocolos de prevención, canales de denuncia, capacitación y seguimiento documental.',
      },
      {
        codigo: 'Ley 16.744',
        titulo: 'Accidentes y Enfermedades Profesionales',
        descripcion: 'Coordinación con mutualidades (ACHS, Mutual, IST), investigaciones y estadística.',
      },
    ],
    registroProfesional: 'Prevencionistas con Registro SEREMI vigente (boleta de honorarios / factura)',
    tributacionNota: 'Facturación SpA en Chile con respaldo documental y trazabilidad para fiscalizaciones.',
    ciudadPlaceholder: 'Ej: Concepción, Santiago, Antofagasta...',
    planes: [
      {
        nombre: 'Pyme Base',
        precio: '6,5 UF / mes',
        subtitulo: 'Hasta 15 trabajadores · 1 visita mensual',
        incluye: [
          'Visita técnica en terreno + informe fotográfico',
          'Checklist de cumplimiento DS 44 y Ley Karin',
          'Soporte remoto por correo y WhatsApp',
        ],
      },
      {
        nombre: 'Operación Activa',
        precio: '11,5 UF / mes',
        subtitulo: '16 a 49 trabajadores · 2 visitas mensuales',
        destacado: true,
        incluye: [
          'Matrices IPER y protocolos MINSAL al día',
          'Acompañamiento ante fiscalización DT / SEREMI',
          'Inducciones y charlas de seguridad en terreno',
        ],
      },
      {
        nombre: 'Corporativo / Multi-sede',
        precio: 'Desde 22 UF / mes',
        subtitulo: 'Cobertura regional o multi-faena',
        incluye: [
          'Coordinación de red de prevencionistas a nivel nacional',
          'Reportes ejecutivos de siniestralidad y KPIs HSE',
          'Auditorías internas bajo estándar ISO 45001',
        ],
      },
    ],
  },
  PE: {
    code: 'PE',
    name: 'Perú',
    flag: '🇵🇪',
    monedaNota: 'Valores referenciales en USD · Facturación internacional o aliado local',
    heroBadge: 'Perú · Estándar Ley N.º 29783 & SUNAFIL',
    heroTitle: 'Gestión SST y cumplimiento normativo para empresas en Perú.',
    heroSubtitle:
      'Implementamos y mantenemos tu Sistema de Gestión de Seguridad y Salud en el Trabajo (SGSST) alineado a fiscalizaciones de SUNAFIL con especialistas locales y soporte regional.',
    regulador: 'SUNAFIL · Ministerio de Trabajo (MTPE)',
    normasClave: [
      {
        codigo: 'Ley 29783',
        titulo: 'Ley de Seguridad y Salud en el Trabajo',
        descripcion: 'Implementación del SGSST, comité paritario o supervisor SST y registros obligatorios.',
      },
      {
        codigo: 'DS 005-2012-TR',
        titulo: 'Reglamento de la Ley SST',
        descripcion: 'Elaboración de matriz IPERC, mapa de riesgos, RISST y auditorías periódicas.',
      },
      {
        codigo: 'RM 050-2013-TR',
        titulo: 'Formatos Referenciales',
        descripcion: 'Estandarización de inspecciones, monitoreo ocupacional e investigación de incidentes.',
      },
    ],
    registroProfesional: 'Ingenieros SST colegiados / habilitados en Perú',
    tributacionNota: 'Soporte mediante invoice internacional o facturación con socio local acreditado.',
    ciudadPlaceholder: 'Ej: Lima, Arequipa, Trujillo...',
    planes: [
      {
        nombre: 'Mype Esencial',
        precio: 'USD 220 / mes',
        subtitulo: 'Hasta 20 trabajadores',
        incluye: [
          'Diagnóstico línea base Ley 29783',
          'Actualización de matriz IPERC y mapa de riesgos',
          'Soporte documental para inspecciones SUNAFIL',
        ],
      },
      {
        nombre: 'Operación Activa',
        precio: 'USD 420 / mes',
        subtitulo: '21 a 80 trabajadores',
        destacado: true,
        incluye: [
          'Visitas técnicas mensuales y capacitaciones obligatorias',
          'Gestión de Comité / Supervisor de SST',
          'Reportes mensuales de cumplimiento e indicadores',
        ],
      },
      {
        nombre: 'Corporativo / Multi-sede',
        precio: 'Desde USD 850 / mes',
        subtitulo: 'Operaciones industriales y minería/servicios',
        incluye: [
          'Auditorías internas ISO 45001 y seguimiento de hallazgos',
          'Supervisión de contratistas y permisos de alto riesgo',
          'Dashboard gerencial consolidado Latam',
        ],
      },
    ],
  },
  CO: {
    code: 'CO',
    name: 'Colombia',
    flag: '🇨🇴',
    monedaNota: 'Valores referenciales en USD · Modalidad consultoría externa',
    heroBadge: 'Colombia · SG-SST Decreto 1072 & Res. 0312',
    heroTitle: 'Administración de SG-SST y consultoría HSE para empresas en Colombia.',
    heroSubtitle:
      'Acompañamos el diseño, ejecución y reporte anual de estándares mínimos SG-SST con profesionales con licencia vigente, optimizando tu desempeño ante ARL y Ministerio del Trabajo.',
    regulador: 'Ministerio del Trabajo · ARL',
    normasClave: [
      {
        codigo: 'Decreto 1072',
        titulo: 'Decreto Único Reglamentario del Sector Trabajo',
        descripcion: 'Estructuración integral del ciclo PHVA y gestión documental del SG-SST.',
      },
      {
        codigo: 'Res. 0312',
        titulo: 'Estándares Mínimos del SG-SST',
        descripcion: 'Autoevaluación anual, plan de mejoramiento y evidencia para auditorías.',
      },
      {
        codigo: 'GTC 45',
        titulo: 'Identificación de Peligros y Riesgos',
        descripcion: 'Matriz de riesgos laborales, planes de emergencia y controles operacionales.',
      },
    ],
    registroProfesional: 'Profesionales con Licencia en Salud Ocupacional / SST vigente',
    tributacionNota: 'Acuerdos flexibles en USD o mediante red de consultores asociados en Colombia.',
    ciudadPlaceholder: 'Ej: Bogotá, Medellín, Cali, Barranquilla...',
    planes: [
      {
        nombre: 'Pyme SG-SST',
        precio: 'USD 210 / mes',
        subtitulo: 'Hasta 10 trabajadores · Riesgo I–III',
        incluye: [
          'Mantenimiento de estándares mínimos Res. 0312',
          'Matriz de peligros GTC 45 y plan de trabajo anual',
          'Acompañamiento remoto ante requerimientos ARL',
        ],
      },
      {
        nombre: 'Empresa en Crecimiento',
        precio: 'USD 390 / mes',
        subtitulo: '11 a 50 trabajadores',
        destacado: true,
        incluye: [
          'Visitas en sitio, COPASST y brigadas de emergencia',
          'Investigación de incidentes y capacitaciones periódicas',
          'Preparación completa para inspección del Ministerio',
        ],
      },
      {
        nombre: 'Corporativo Regional',
        precio: 'Desde USD 820 / mes',
        subtitulo: 'Multi-sede o alto riesgo (IV–V)',
        incluye: [
          'Auditorías de cumplimiento y homologación de contratistas',
          'Integración con estándares ISO 45001 / 14001',
          'Consolidación de indicadores para casa matriz',
        ],
      },
    ],
  },
  MX: {
    code: 'MX',
    name: 'México',
    flag: '🇲🇽',
    monedaNota: 'Valores referenciales en USD · Cobertura industrial y servicios',
    heroBadge: 'México · Normatividad STPS & NOM-030 / NOM-035',
    heroTitle: 'Consultoría EHS y cumplimiento STPS para operaciones en México.',
    heroSubtitle:
      'Estructuramos tus programas de seguridad, salud ocupacional y factores de riesgo psicosocial alineados a las Normas Oficiales Mexicanas para superar inspecciones de la STPS.',
    regulador: 'STPS · Secretaría del Trabajo y Previsión Social',
    normasClave: [
      {
        codigo: 'NOM-030-STPS',
        titulo: 'Servicios Preventivos de Seguridad y Salud',
        descripcion: 'Diagnóstico integral de seguridad y salud, y programa anual preventivo.',
      },
      {
        codigo: 'NOM-035-STPS',
        titulo: 'Factores de Riesgo Psicosocial',
        descripcion: 'Cuestionarios, política de prevención y medidas de control organizacional.',
      },
      {
        codigo: 'NOM-019-STPS',
        titulo: 'Comisiones de Seguridad e Higiene',
        descripcion: 'Constitución, recorridos de verificación y actas de cumplimiento normativo.',
      },
    ],
    registroProfesional: 'Especialistas EHS y agentes capacitadores locales',
    tributacionNota: 'Contratos de consultoría regional en USD con documentación lista para auditoría.',
    ciudadPlaceholder: 'Ej: CDMX, Monterrey, Guadalajara, Querétaro...',
    planes: [
      {
        nombre: 'Base NOM',
        precio: 'USD 260 / mes',
        subtitulo: 'Hasta 25 colaboradores',
        incluye: [
          'Diagnóstico y programa preventivo NOM-030',
          'Seguimiento documental NOM-035',
          'Soporte técnico remoto para dudas STPS',
        ],
      },
      {
        nombre: 'Operación Industrial',
        precio: 'USD 490 / mes',
        subtitulo: '26 a 100 colaboradores',
        destacado: true,
        incluye: [
          'Visitas en planta y recorridos de Comisión (NOM-019)',
          'Matrices de riesgo, EPP y planes de respuesta',
          'Capacitación continua y carpeta de inspección',
        ],
      },
      {
        nombre: 'Corporativo Multi-planta',
        precio: 'Desde USD 950 / mes',
        subtitulo: 'Multi-sede y cadena de suministro',
        incluye: [
          'Auditorías internas EHS y preparación ISO 45001',
          'Reportes ejecutivos consolidados para dirección',
          'Estandarización de protocolos en toda la región',
        ],
      },
    ],
  },
  AR: {
    code: 'AR',
    name: 'Argentina',
    flag: '🇦🇷',
    monedaNota: 'Valores referenciales en USD · Prestación consultiva B2B',
    heroBadge: 'Argentina · Ley 19.587 · SRT & ART',
    heroTitle: 'Asesoría en Higiene, Seguridad y gestión ART para empresas en Argentina.',
    heroSubtitle:
      'Coordinamos especialistas en Higiene y Seguridad para el cumplimiento de la normativa de la SRT, gestión de riesgos ante tu ART y estandarización de operaciones en múltiples provincias.',
    regulador: 'SRT · Superintendencia de Riesgos del Trabajo',
    normasClave: [
      {
        codigo: 'Ley 19.587',
        titulo: 'Higiene y Seguridad en el Trabajo',
        descripcion: 'Cumplimiento del Decreto 351/79, relevamientos técnicos y programas de mejora.',
      },
      {
        codigo: 'Res. 905/15',
        titulo: 'Funciones de los Servicios de HyS',
        descripcion: 'Planificación anual, visitas en establecimiento y registro de acciones preventivas.',
      },
      {
        codigo: 'Ley 24.557',
        titulo: 'Riesgos del Trabajo (ART)',
        descripcion: 'Gestión de relevamientos de agentes de riesgo (RAR) y seguimiento de desvíos.',
      },
    ],
    registroProfesional: 'Licenciados / Técnicos en Higiene y Seguridad matriculados',
    tributacionNota: 'Esquema flexible en USD para empresas locales o filiales de grupos regionales.',
    ciudadPlaceholder: 'Ej: Buenos Aires, Córdoba, Rosario, Mendoza...',
    planes: [
      {
        nombre: 'Pyme HyS',
        precio: 'USD 200 / mes',
        subtitulo: 'Hasta 20 trabajadores',
        incluye: [
          'Relevamiento general de riesgos y carga de fuego',
          'Soporte documental para ART y SRT',
          'Asesoría remota permanente',
        ],
      },
      {
        nombre: 'Operación Activa',
        precio: 'USD 380 / mes',
        subtitulo: '21 a 75 trabajadores',
        destacado: true,
        incluye: [
          'Visitas mensuales programadas por profesional matriculado',
          'Capacitaciones anuales y simulacros de evacuación',
          'Seguimiento de RAR y desvíos ante ART',
        ],
      },
      {
        nombre: 'Corporativo Multi-sede',
        precio: 'Desde USD 790 / mes',
        subtitulo: 'Cobertura multi-provincia',
        incluye: [
          'Coordinación de red federal de especialistas HyS',
          'Auditorías bajo estándares ISO 45001',
          'Reportes ejecutivos consolidados',
        ],
      },
    ],
  },
};
