export type CountryCode = 'CL' | 'PE' | 'CO' | 'MX' | 'AR';

export interface CountryPlan {
  nombre: string;
  precio: string;
  subtitulo: string;
  destacado?: boolean;
  incluye: string[];
}

export interface CountryExpressService {
  id: string;
  badge: string;
  precio: string;
  precioNota: string;
  titulo: string;
  descripcion: string;
  cta: string;
}

export interface CountryConfig {
  code: CountryCode;
  name: string;
  flag: string;
  modalidad: 'presencial_y_remoto' | 'solo_online';
  monedaNota: string;
  diagnosticoPrecio: string;
  diagnosticoTexto: string;
  visitaExtraNota: string;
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
  expressServices: CountryExpressService[];
  ciudadPlaceholder: string;
}

export const COUNTRIES: Record<CountryCode, CountryConfig> = {
  CL: {
    code: 'CL',
    name: 'Chile',
    flag: '🇨🇱',
    modalidad: 'presencial_y_remoto',
    monedaNota:
      'Valores referenciales en UF · Cobertura nacional y remota · Sujetos a tributación vigente (SII)',
    diagnosticoPrecio: '3,5 UF + IVA',
    diagnosticoTexto:
      'Diagnóstico ejecutivo de brechas DS 44 y Ley Karin con hoja de ruta priorizada. 100% abonable al primer mes al contratar un plan dentro de 15 días.',
    visitaExtraNota: 'Visitas adicionales en terreno (ref. 2,5 UF en Chile)',
    heroBadge: 'Chile · Cumplimiento DS 44 & Ley Karin',
    heroTitle:
      'Consultoría HSE y prevención de riesgos con respaldo continuo para empresas en Chile.',
    heroSubtitle:
      'Asesoría HSE corporativa con especialistas acreditados ante la SEREMI de Salud. Integramos gestión normativa en UF, control documental y trazabilidad auditable para tu operación.',
    regulador: 'SEREMI de Salud · Dirección del Trabajo · SUSESO',
    normasClave: [
      {
        codigo: 'DS 44',
        titulo: 'Gestión Preventiva de Riesgos',
        descripcion:
          'Actualización de Reglamento Interno, matriz IPER, mapas de riesgos y planes de emergencia.',
      },
      {
        codigo: 'Ley 21.643',
        titulo: 'Ley Karin (Prevención y Acoso)',
        descripcion:
          'Protocolos vigentes, canales de denuncia, capacitación y respaldo documental auditable.',
      },
      {
        codigo: 'Ley 16.744',
        titulo: 'Accidentes y Enfermedades Profesionales',
        descripcion:
          'Gestión técnica con mutualidades (ACHS, Mutual, IST), investigación de incidentes y KPIs.',
      },
    ],
    registroProfesional:
      'Especialistas con Registro SEREMI vigente · Emisión de boleta de honorarios o factura según alcance',
    tributacionNota:
      'Respaldo corporativo SpA en Chile con carpeta digital centralizada y trazabilidad ante fiscalizaciones.',
    ciudadPlaceholder: 'Ej: Concepción, Santiago, Antofagasta...',
    planes: [
      {
        nombre: 'Pyme Base',
        precio: '4,5 UF / mes',
        subtitulo: 'Hasta 15 trabajadores · Soporte remoto + 1 visita trimestral',
        incluye: [
          'Carpeta digital y control DS 44 y Ley Karin',
          'Acompañamiento técnico continuo por correo y WhatsApp',
          'Visitas presenciales adicionales desde 2,5 UF',
        ],
      },
      {
        nombre: 'Operación Activa',
        precio: '9,5 UF / mes',
        subtitulo: '16 a 49 trabajadores · 1 visita mensual',
        destacado: true,
        incluye: [
          'Matrices IPER y protocolos MINSAL actualizados',
          'Respaldo técnico ante fiscalización DT / SEREMI',
          'Inducciones y capacitaciones en centro de trabajo',
        ],
      },
      {
        nombre: 'Corporativo / Multi-sede',
        precio: 'Desde 18 UF / mes',
        subtitulo: 'Cobertura nacional o multi-faena',
        incluye: [
          'Cobertura nacional con especialistas acreditados bajo estándar único',
          'Reportes ejecutivos de siniestralidad, brechas y KPIs HSE',
          'Auditorías internas alineadas con ISO 45001',
        ],
      },
    ],
    expressServices: [
      {
        id: 'Express: Auditoría pre-fiscalización',
        badge: 'Entrega 48–72 h',
        precio: 'Desde 6,5 UF + IVA',
        precioNota: 'Pago único · Referencial Chile',
        titulo: 'Auditoría Pre-Fiscalización',
        descripcion:
          'Levantamiento ejecutivo de brechas documentales y operativas previo a inspecciones o requerimientos.',
        cta: 'Cotizar auditoría',
      },
      {
        id: 'Express: Pack Protocolo Ley / Psicosocial',
        badge: 'Pago único',
        precio: 'Desde 7,5 UF + IVA',
        precioNota: 'Pago único · Referencial Chile',
        titulo: 'Pack Protocolos Obligatorios',
        descripcion:
          'Implementación y actualización de protocolos de prevención, acoso laboral y riesgos psicosociales.',
        cta: 'Cotizar pack',
      },
      {
        id: 'Express: Matriz IPER + Reglamento Interno',
        badge: 'Ahorro en pack',
        precio: 'Desde 12,5 UF + IVA',
        precioNota: 'Pago único · Referencial Chile',
        titulo: 'Matriz IPER y Reglamento',
        descripcion:
          'Elaboración o actualización normativa lista para difusión, firma y archivo auditable.',
        cta: 'Cotizar documentos',
      },
    ],
  },
  PE: {
    code: 'PE',
    name: 'Perú',
    flag: '🇵🇪',
    modalidad: 'solo_online',
    monedaNota: 'Modalidad 100% online · Valores referenciales en USD',
    diagnosticoPrecio: 'USD 120',
    diagnosticoTexto:
      'Diagnóstico remoto de brechas Ley 29783 y SUNAFIL con hoja de ruta priorizada. 100% abonable al primer mes si contratas dentro de 15 días.',
    visitaExtraNota:
      'Modalidad 100% online (no incluye visitas presenciales ni firma colegiada local)',
    heroBadge: 'Perú · 100% Online · Ley N.º 29783 & SUNAFIL',
    heroTitle:
      'Consultoría SST online y control documental para empresas en Perú.',
    heroSubtitle:
      'Estructuramos y auditamos a distancia tu Sistema de Gestión SST alineado a SUNAFIL: matrices IPERC, formatos, protocolos y sesiones ejecutivas por videollamada.',
    regulador: 'SUNAFIL · Ministerio de Trabajo (MTPE)',
    normasClave: [
      {
        codigo: 'Ley 29783',
        titulo: 'Ley de Seguridad y Salud en el Trabajo',
        descripcion:
          'Estructura documental del SGSST, lineamientos de comité y registros obligatorios.',
      },
      {
        codigo: 'DS 005-2012-TR',
        titulo: 'Reglamento de la Ley SST',
        descripcion:
          'Revisión remota de matriz IPERC, mapa de riesgos y estructura RISST.',
      },
      {
        codigo: 'RM 050-2013-TR',
        titulo: 'Formatos Referenciales',
        descripcion:
          'Estandarización digital de inspecciones, investigación de incidentes y trazabilidad.',
      },
    ],
    registroProfesional:
      'Consultoría técnica remota · Integración con equipo local o firma digital',
    tributacionNota:
      'Prestación 100% online en USD; no incluye visitas en obra ni firma colegiada local.',
    ciudadPlaceholder: 'Ej: Lima, Arequipa, Trujillo...',
    planes: [
      {
        nombre: 'Online Base',
        precio: 'USD 150 / mes',
        subtitulo: '100% remoto · Hasta 20 trabajadores',
        incluye: [
          'Diagnóstico documental Ley 29783 por videollamada',
          'Plantillas y revisión técnica de matriz IPERC',
          'Soporte continuo por correo y WhatsApp',
        ],
      },
      {
        nombre: 'Online Activo',
        precio: 'USD 260 / mes',
        subtitulo: '100% remoto · 21 a 80 trabajadores',
        destacado: true,
        incluye: [
          '2 sesiones mensuales de seguimiento y auditoría documental',
          'Guías para Comité / Supervisor SST y capacitación remota',
          'Checklist de preparación para inspecciones SUNAFIL',
        ],
      },
      {
        nombre: 'Online Multi-sede',
        precio: 'Desde USD 490 / mes',
        subtitulo: '100% remoto · Control centralizado',
        incluye: [
          'Estandarización de carpetas digitales por sede',
          'Indicadores mensuales y seguimiento de desvíos',
          'Revisión ejecutiva alineada a ISO 45001',
        ],
      },
    ],
    expressServices: [
      {
        id: 'Express Online: Auditoría SUNAFIL PE',
        badge: '100% Online · 48–72 h',
        precio: 'Desde USD 220',
        precioNota: 'Pago único · Remoto',
        titulo: 'Auditoría Documental Pre-SUNAFIL',
        descripcion:
          'Revisión remota de registros y brechas críticas antes de fiscalización.',
        cta: 'Cotizar auditoría',
      },
      {
        id: 'Express Online: Protocolos PE',
        badge: '100% Online',
        precio: 'Desde USD 240',
        precioNota: 'Pago único · Remoto',
        titulo: 'Pack Protocolos y Guías SST',
        descripcion:
          'Documentos base, actas modelo y pautas de difusión digital.',
        cta: 'Cotizar pack',
      },
      {
        id: 'Express Online: IPERC + RISST PE',
        badge: '100% Online',
        precio: 'Desde USD 390',
        precioNota: 'Pago único · Remoto',
        titulo: 'Matriz IPERC y Borrador RISST',
        descripcion:
          'Estructura técnica editable lista para validación interna.',
        cta: 'Cotizar documentos',
      },
    ],
  },
  CO: {
    code: 'CO',
    name: 'Colombia',
    flag: '🇨🇴',
    modalidad: 'solo_online',
    monedaNota: 'Modalidad 100% online · Valores referenciales en USD',
    diagnosticoPrecio: 'USD 115',
    diagnosticoTexto:
      'Evaluación remota de estándares mínimos Res. 0312 y plan de cierre. 100% abonable al primer mes si contratas dentro de 15 días.',
    visitaExtraNota:
      'Modalidad 100% online (no incluye visitas en sitio ni licencia SST local)',
    heroBadge: 'Colombia · 100% Online · SG-SST Decreto 1072 & Res. 0312',
    heroTitle:
      'Consultoría SG-SST online y soporte documental para empresas en Colombia.',
    heroSubtitle:
      'Respaldamos a distancia el diseño, revisión y orden documental de estándares mínimos SG-SST con sesiones online y entregas digitales auditables.',
    regulador: 'Ministerio del Trabajo · ARL',
    normasClave: [
      {
        codigo: 'Decreto 1072',
        titulo: 'Decreto Único Reglamentario del Sector Trabajo',
        descripcion:
          'Estructura remota del ciclo PHVA y gestión documental del SG-SST.',
      },
      {
        codigo: 'Res. 0312',
        titulo: 'Estándares Mínimos del SG-SST',
        descripcion:
          'Autoevaluación guiada, plan de mejoramiento y matriz de evidencias.',
      },
      {
        codigo: 'GTC 45',
        titulo: 'Identificación de Peligros y Riesgos',
        descripcion:
          'Revisión y estructuración digital de matriz GTC 45 y planes base.',
      },
    ],
    registroProfesional:
      'Consultoría remota · Licencias presenciales y ARL gestionadas por tu equipo',
    tributacionNota:
      'Prestación 100% online en USD; no incluye visitas en sitio ni firma de licencia local.',
    ciudadPlaceholder: 'Ej: Bogotá, Medellín, Cali, Barranquilla...',
    planes: [
      {
        nombre: 'Online Base',
        precio: 'USD 145 / mes',
        subtitulo: '100% remoto · Hasta 10 trabajadores',
        incluye: [
          'Revisión remota de estándares mínimos Res. 0312',
          'Base documental GTC 45 y plan de trabajo',
          'Soporte continuo por correo y WhatsApp',
        ],
      },
      {
        nombre: 'Online Activo',
        precio: 'USD 250 / mes',
        subtitulo: '100% remoto · 11 a 50 trabajadores',
        destacado: true,
        incluye: [
          'Sesiones quincenales de seguimiento documental',
          'Guías para COPASST, brigadas y capacitaciones online',
          'Preparación remota para auditorías y requerimientos',
        ],
      },
      {
        nombre: 'Online Regional',
        precio: 'Desde USD 470 / mes',
        subtitulo: '100% remoto · Multi-sede',
        incluye: [
          'Consolidación de matrices y evidencias por sede',
          'Seguimiento de planes de mejora y KPIs',
          'Alineación referencial ISO 45001',
        ],
      },
    ],
    expressServices: [
      {
        id: 'Express Online: Auditoría Res. 0312 CO',
        badge: '100% Online · 48–72 h',
        precio: 'Desde USD 210',
        precioNota: 'Pago único · Remoto',
        titulo: 'Auditoría Remota Estándares Mínimos',
        descripcion:
          'Diagnóstico documental y priorización de brechas SG-SST.',
        cta: 'Cotizar auditoría',
      },
      {
        id: 'Express Online: Convivencia y Psicosocial CO',
        badge: '100% Online',
        precio: 'Desde USD 230',
        precioNota: 'Pago único · Remoto',
        titulo: 'Pack Documental Convivencia y Riesgos',
        descripcion:
          'Formatos, políticas y guías de implementación a distancia.',
        cta: 'Cotizar pack',
      },
      {
        id: 'Express Online: GTC 45 + Emergencias CO',
        badge: '100% Online',
        precio: 'Desde USD 370',
        precioNota: 'Pago único · Remoto',
        titulo: 'Matriz GTC 45 y Plan Base',
        descripcion:
          'Levantamiento estructurado en formato digital listo para uso.',
        cta: 'Cotizar documentos',
      },
    ],
  },
  MX: {
    code: 'MX',
    name: 'México',
    flag: '🇲🇽',
    modalidad: 'solo_online',
    monedaNota: 'Modalidad 100% online · Valores referenciales en USD',
    diagnosticoPrecio: 'USD 140',
    diagnosticoTexto:
      'Diagnóstico remoto NOM-030 / NOM-035 y hoja de ruta. 100% abonable al primer mes si contratas dentro de 15 días.',
    visitaExtraNota:
      'Modalidad 100% online (no incluye visitas en planta ni dictámenes presenciales)',
    heroBadge: 'México · 100% Online · STPS & NOM-030 / NOM-035',
    heroTitle:
      'Consultoría EHS online y respaldo normativo para empresas en México.',
    heroSubtitle:
      'Estructuramos a distancia tus programas preventivos, políticas y matrices alineadas a NOM-030 y NOM-035 con sesiones ejecutivas por videollamada.',
    regulador: 'STPS · Secretaría del Trabajo y Previsión Social',
    normasClave: [
      {
        codigo: 'NOM-030-STPS',
        titulo: 'Servicios Preventivos de Seguridad y Salud',
        descripcion:
          'Diagnóstico remoto y estructura de programa anual preventivo.',
      },
      {
        codigo: 'NOM-035-STPS',
        titulo: 'Factores de Riesgo Psicosocial',
        descripcion:
          'Política, guías de evaluación inicial y plan de acciones a distancia.',
      },
      {
        codigo: 'NOM-019-STPS',
        titulo: 'Comisiones de Seguridad e Higiene',
        descripcion:
          'Estandarización documental de actas y recorridos para tu equipo.',
      },
    ],
    registroProfesional:
      'Consultoría remota · Recorridos en planta ejecutados por tu equipo local',
    tributacionNota:
      'Prestación 100% online en USD; no incluye visitas en planta ni dictámenes presenciales.',
    ciudadPlaceholder: 'Ej: CDMX, Monterrey, Guadalajara, Querétaro...',
    planes: [
      {
        nombre: 'Online Base',
        precio: 'USD 180 / mes',
        subtitulo: '100% remoto · Hasta 25 colaboradores',
        incluye: [
          'Diagnóstico y programa base NOM-030 online',
          'Seguimiento documental NOM-035',
          'Soporte continuo por correo y WhatsApp',
        ],
      },
      {
        nombre: 'Online Activo',
        precio: 'USD 310 / mes',
        subtitulo: '100% remoto · 26 a 100 colaboradores',
        destacado: true,
        incluye: [
          'Reuniones quincenales de control y auditoría documental',
          'Matrices de riesgo, EPP y guías de capacitación',
          'Carpeta de respaldo para inspección STPS',
        ],
      },
      {
        nombre: 'Online Multi-planta',
        precio: 'Desde USD 580 / mes',
        subtitulo: '100% remoto · Control corporativo',
        incluye: [
          'Homologación documental entre plantas',
          'Indicadores mensuales y cierre de brechas',
          'Revisión ejecutiva alineada a ISO 45001',
        ],
      },
    ],
    expressServices: [
      {
        id: 'Express Online: Auditoría STPS MX',
        badge: '100% Online · 48–72 h',
        precio: 'Desde USD 260',
        precioNota: 'Pago único · Remoto',
        titulo: 'Auditoría Documental Pre-STPS',
        descripcion:
          'Revisión remota de carpetas, actas y brechas antes de inspección.',
        cta: 'Cotizar auditoría',
      },
      {
        id: 'Express Online: NOM-035 MX',
        badge: '100% Online',
        precio: 'Desde USD 290',
        precioNota: 'Pago único · Remoto',
        titulo: 'Pack Documental NOM-035',
        descripcion:
          'Política, cuestionarios base y plan preventivo digital.',
        cta: 'Cotizar pack',
      },
      {
        id: 'Express Online: NOM-030 + 019 MX',
        badge: '100% Online',
        precio: 'Desde USD 460',
        precioNota: 'Pago único · Remoto',
        titulo: 'Programa Preventivo y Actas Base',
        descripcion:
          'Estructura técnica editable para operación continua.',
        cta: 'Cotizar documentos',
      },
    ],
  },
  AR: {
    code: 'AR',
    name: 'Argentina',
    flag: '🇦🇷',
    modalidad: 'solo_online',
    monedaNota: 'Modalidad 100% online · Valores referenciales en USD',
    diagnosticoPrecio: 'USD 110',
    diagnosticoTexto:
      'Relevamiento documental remoto SRT / ART y prioridades de cierre. 100% abonable al primer mes si contratas dentro de 15 días.',
    visitaExtraNota:
      'Modalidad 100% online (no incluye visitas presenciales ni firma matriculada)',
    heroBadge: 'Argentina · 100% Online · Ley 19.587 · SRT & ART',
    heroTitle:
      'Consultoría online en Higiene y Seguridad para empresas en Argentina.',
    heroSubtitle:
      'Estructuramos revisiones documentales, matrices y capacitaciones a distancia alineadas a la normativa SRT y soporte técnico para tu gestión ART.',
    regulador: 'SRT · Superintendencia de Riesgos del Trabajo',
    normasClave: [
      {
        codigo: 'Ley 19.587',
        titulo: 'Higiene y Seguridad en el Trabajo',
        descripcion:
          'Revisión documental y estructura de programas preventivos a distancia.',
      },
      {
        codigo: 'Res. 905/15',
        titulo: 'Funciones de los Servicios de HyS',
        descripcion:
          'Planificación remota, checklists y seguimiento de acciones.',
      },
      {
        codigo: 'Ley 24.557',
        titulo: 'Riesgos del Trabajo (ART)',
        descripcion:
          'Organización documental de desvíos y guías de capacitación online.',
      },
    ],
    registroProfesional:
      'Consultoría remota · Matrícula y visitas en planta gestionadas por tu equipo',
    tributacionNota:
      'Prestación 100% online en USD; no incluye visitas presenciales ni firma matriculada.',
    ciudadPlaceholder: 'Ej: Buenos Aires, Córdoba, Rosario, Mendoza...',
    planes: [
      {
        nombre: 'Online Base',
        precio: 'USD 135 / mes',
        subtitulo: '100% remoto · Hasta 20 trabajadores',
        incluye: [
          'Relevamiento documental inicial por videollamada',
          'Plantillas y guías de orden preventivo',
          'Soporte continuo por correo y WhatsApp',
        ],
      },
      {
        nombre: 'Online Activo',
        precio: 'USD 240 / mes',
        subtitulo: '100% remoto · 21 a 75 trabajadores',
        destacado: true,
        incluye: [
          'Seguimiento quincenal remoto y capacitación digital',
          'Control de desvíos y carpeta para ART',
          'Reportes mensuales de avance',
        ],
      },
      {
        nombre: 'Online Multi-sede',
        precio: 'Desde USD 450 / mes',
        subtitulo: '100% remoto · Multi-provincia',
        incluye: [
          'Estandarización documental entre sucursales',
          'Tablero de cumplimiento y auditorías remotas',
          'Alineación referencial ISO 45001',
        ],
      },
    ],
    expressServices: [
      {
        id: 'Express Online: Auditoría SRT / ART AR',
        badge: '100% Online · 48–72 h',
        precio: 'Desde USD 200',
        precioNota: 'Pago único · Remoto',
        titulo: 'Auditoría Documental Pre-SRT / ART',
        descripcion:
          'Revisión remota de legajos y desvíos antes de inspección.',
        cta: 'Cotizar auditoría',
      },
      {
        id: 'Express Online: Capacitación y Guías AR',
        badge: '100% Online',
        precio: 'Desde USD 220',
        precioNota: 'Pago único · Remoto',
        titulo: 'Pack Preventivo y Capacitación Online',
        descripcion:
          'Material base, checklists y plan de difusión digital.',
        cta: 'Cotizar pack',
      },
      {
        id: 'Express Online: Relevamiento Base AR',
        badge: '100% Online',
        precio: 'Desde USD 350',
        precioNota: 'Pago único · Remoto',
        titulo: 'Matriz y Plan Anual Digital',
        descripcion:
          'Estructura técnica editable para control continuo.',
        cta: 'Cotizar documentos',
      },
    ],
  },
};
