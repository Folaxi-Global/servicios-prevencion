'use client';

import { useState, type FormEvent } from 'react';
import { COUNTRIES, type CountryCode } from '@/data/countries';
import { supabase } from '@/lib/supabaseClient';

const COUNTRY_LIST = Object.values(COUNTRIES);

const DOTACION_OPTIONS = [
  '1 a 15 trabajadores',
  '16 a 49 trabajadores',
  '50 a 150 trabajadores',
  'Más de 150 trabajadores',
] as const;

// WhatsApp Business Chile (+56 9 4520 0360)
const WHATSAPP_NUMBER = '56945200360';

interface DiagnosticoPayload {
  pais: CountryCode;
  empresa: string;
  correo: string;
  ciudad: string | null;
  dotacion: string;
  plan_interes: string;
}

function VertensLogoMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="vg-grad" x1="4" y1="8" x2="44" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34D399" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
      </defs>
      <path
        d="M5 13H11.5L18.5 29.5L25.5 13H43L40.5 18.5H29L21.5 36H15.5L5 13Z"
        fill="url(#vg-grad)"
      />
      <path
        d="M28.5 24H39.5L36.5 30.5C34.2 34.8 30.2 36.5 25 36.5C21.8 36.5 19.2 35.4 17.5 33.4L21.8 29C22.8 30.1 24.1 30.6 25.8 30.6C28.1 30.6 29.8 29.7 30.8 27.9H26.7L28.5 24Z"
        fill="#10B981"
      />
    </svg>
  );
}

export default function Home() {
  const [countryCode, setCountryCode] = useState<CountryCode>('CL');
  const [empresa, setEmpresa] = useState('');
  const [correo, setCorreo] = useState('');
  const [ciudad, setCiudad] = useState('');
  const [dotacion, setDotacion] = useState<string>(DOTACION_OPTIONS[0]);
  const [planSeleccionado, setPlanSeleccionado] = useState('Evaluación general');
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const active = COUNTRIES[countryCode];
  const isPresencial = active.modalidad === 'presencial_y_remoto';

  const painPoints = [
    {
      titulo: 'Citaciones o fiscalizaciones sin aviso',
      solucion:
        'Revisamos tus brechas críticas y preparamos el respaldo documental antes de que llegue el fiscalizador.',
    },
    {
      titulo: 'Rotación de asesores y carpetas perdidas',
      solucion:
        'Asignamos un especialista titular fijo a tu empresa y mantenemos toda la evidencia en una carpeta digital ordenada.',
    },
    {
      titulo: 'Pagar un sueldo fijo sin necesitarlo',
      solucion: isPresencial
        ? 'Accede a gestión normativa, visitas en terreno y protocolos vigentes por una fracción del costo de contratación interna.'
        : 'Accede a gestión documental, auditorías remotas y protocolos vigentes 100% online por una fracción del costo interno.',
    },
  ];

 const faqItems = [
  {
    q: '¿Me atenderá siempre el mismo especialista?',
    a: isPresencial
      ? 'Priorizamos la continuidad técnica en tu zona —sujeta a disponibilidad— y centralizamos todo el historial, informes y evidencias bajo el estándar de Vertens Global.'
      : 'Todo el seguimiento documental, las revisiones y el historial quedan centralizados bajo supervisión y un mismo estándar de calidad de Vertens Global.',
  },
  {
    q: '¿Puedo contratar solo un documento o auditoría sin plan mensual?',
    a: 'Por supuesto. Nuestros Servicios Express están pensados para urgencias puntuales, actualizaciones o preparación ante fiscalizaciones sin amarrarte a una iguala.',
  },
  {
    q: isPresencial
      ? '¿Cómo se calculan los recargos por riesgo, urgencia o visitas extra?'
      : '¿El servicio incluye visitas presenciales o firma local?',
    a: isPresencial
      ? `Los valores mostrados son referenciales para riesgo bajo/medio en un centro de trabajo. ${active.visitaExtraNota}, urgencias o faenas de alto riesgo se cotizan antes de iniciar.`
      : `En ${active.name} operamos en modalidad 100% online: asesoría, matrices, protocolos y sesiones por videollamada. No incluye visitas presenciales ni firma colegiada/matriculada local.`,
  },
  {
    q: '¿En cuánto tiempo responden si tengo una urgencia o fiscalización?',
    a: 'Nuestro compromiso comercial para solicitudes prioritarias es responder en menos de 2 horas hábiles vía WhatsApp o correo corporativo.',
  },
];


  const handleCountryChange = (code: CountryCode) => {
    setCountryCode(code);
    setEnviado(false);
    setErrorMsg(null);
    setPlanSeleccionado('Evaluación general');
  };

  const handleSelectPlan = (nombrePlan: string) => {
    setPlanSeleccionado(nombrePlan);
    setEnviado(false);
    setErrorMsg(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const empresaClean = empresa.trim();
    const correoClean = correo.trim();
    if (!empresaClean || !correoClean || enviando) return;

    if (!supabase) {
      setErrorMsg(
        'Configuración de Supabase pendiente en el entorno. Escribe a contacto@vertensglobal.com.'
      );
      return;
    }

    setEnviando(true);
    setErrorMsg(null);

    const payload: DiagnosticoPayload = {
      pais: active.code,
      empresa: empresaClean,
      correo: correoClean,
      ciudad: ciudad.trim() || null,
      dotacion,
      plan_interes: planSeleccionado,
    };

    try {
      const { error } = await supabase.from('diagnosticos_hse').insert(payload);

      if (error) {
        console.error('Error guardando diagnóstico en Supabase:', error);
        setErrorMsg(
          'No pudimos registrar tu solicitud en este momento. Intenta de nuevo o escribe a contacto@vertensglobal.com.'
        );
        return;
      }

      setEnviado(true);
      setEmpresa('');
      setCorreo('');
      setCiudad('');
    } catch (err) {
      console.error('Error de red al enviar diagnóstico:', err);
      setErrorMsg(
        'Error de conexión. Verifica tu red o envía tu consulta a contacto@vertensglobal.com.'
      );
    } finally {
      setEnviando(false);
    }
  };

  const mailtoHref = `mailto:contacto@vertensglobal.com?subject=${encodeURIComponent(
    `Diagnóstico HSE (${active.name}) - ${planSeleccionado}`
  )}`;

  const aliadoMailtoHref =
    'mailto:contacto@vertensglobal.com?subject=Postulaci%C3%B3n%20Red%20de%20Aliados%20HSE';

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hola Vertens Global, necesito asesoría HSE para mi empresa en ${active.name} (${planSeleccionado}).`
  )}`;

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-emerald-500 selection:text-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <a href="#" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/25 bg-slate-900/90 p-1 shadow-sm shadow-emerald-500/15 transition group-hover:border-emerald-400/50">
              <VertensLogoMark className="h-8 w-8" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white">
                VERTENS <span className="font-light tracking-widest text-slate-300">GLOBAL</span>
              </span>
              <p className="text-[11px] font-medium text-emerald-400">
                Consultoría HSE · Red Latinoamericana
              </p>
            </div>
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-6 text-sm font-medium text-slate-300 lg:flex"
          >
            <a href="#normativa" className="transition hover:text-white">
              Normativa {active.code}
            </a>
            <a href="#planes" className="transition hover:text-white">
              Planes
            </a>
            <a href="#express" className="transition hover:text-white">
              Express
            </a>
            <a href="#aliados" className="transition hover:text-white">
              Red de Aliados
            </a>
            <a href="#faq" className="transition hover:text-white">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <label htmlFor="country-select" className="sr-only">
              Seleccionar país
            </label>
            <select
              id="country-select"
              value={countryCode}
              onChange={(e) => handleCountryChange(e.target.value as CountryCode)}
              className="rounded-lg border border-slate-700/90 bg-slate-900 px-3 py-2 text-xs font-semibold text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
            >
              {COUNTRY_LIST.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.name}
                </option>
              ))}
            </select>

            <a
              href="#contacto"
              className="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
            >
              Diagnóstico
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-800/60">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-teal-500/5 blur-3xl"
        />
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-300">
            <span>{active.flag}</span>
            <span>{active.heroBadge}</span>
          </div>

          <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
            {active.heroTitle}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            {active.heroSubtitle}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#planes"
              className="rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-sm shadow-emerald-500/20 transition hover:bg-emerald-400"
            >
              Ver planes en {active.name}
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-6 py-3.5 text-sm font-semibold text-emerald-300 transition hover:bg-emerald-500/20"
            >
              Urgencia por WhatsApp
            </a>
            <a
              href="#express"
              className="rounded-xl border border-slate-700 bg-slate-900/50 px-6 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-900"
            >
              Ver Servicios Express
            </a>
          </div>

          <dl className="mt-12 grid gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-400 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-4">
              <dt className="font-semibold text-slate-200">Fiscalizadores clave</dt>
              <dd className="mt-1 leading-relaxed">{active.regulador}</dd>
            </div>
            <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-4">
              <dt className="font-semibold text-slate-200">
                {isPresencial ? 'Red técnica local' : 'Modalidad de atención'}
              </dt>
              <dd className="mt-1 leading-relaxed">{active.registroProfesional}</dd>
            </div>
            <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-4">
              <dt className="font-semibold text-slate-200">Esquema de facturación</dt>
              <dd className="mt-1 leading-relaxed">{active.tributacionNota}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Garantías de confianza B2B */}
      <section className="border-b border-slate-800/60 bg-slate-900/60">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 py-8 sm:grid-cols-3">
          <div className="flex items-start gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-sm font-bold text-emerald-400">
              ✓
            </span>
            <div>
              <h2 className="text-sm font-semibold text-white">Especialista fijo asignado</h2>
              <p className="mt-0.5 text-xs text-slate-400">
                {isPresencial
                  ? 'Continuidad técnica en terreno y carpeta digital centralizada ante fiscalizaciones.'
                  : 'Seguimiento remoto continuo y carpeta digital ordenada para tu operación.'}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-sm font-bold text-emerald-400">
              ⚡
            </span>
            <div>
              <h2 className="text-sm font-semibold text-white">Respuesta &lt; 2 h hábiles</h2>
              <p className="mt-0.5 text-xs text-slate-400">
                Canal directo para citaciones, incidentes o auditorías con plazo encima.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-sm font-bold text-emerald-400">
              ★
            </span>
            <div>
              <h2 className="text-sm font-semibold text-white">
                {isPresencial ? 'Facturación local respaldada' : 'Alcance claro y 100% digital'}
              </h2>
              <p className="mt-0.5 text-xs text-slate-400">
                {isPresencial
                  ? 'Contratos claros, alcances por escrito y profesionales con registro vigente.'
                  : 'Entregables editables, reuniones online y tarifas transparentes en USD.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Selector rápido */}
      <section
        aria-label="Selector rápido de país"
        className="border-b border-slate-800/60 bg-slate-900/40"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
          <span className="text-xs font-medium text-slate-400">
            Adaptar normativa y tarifas a tu país:
          </span>
          <div className="flex flex-wrap gap-2">
            {COUNTRY_LIST.map((c) => {
              const isSelected = c.code === countryCode;
              return (
                <button
                  key={c.code}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleCountryChange(c.code)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    isSelected
                      ? 'bg-emerald-500 text-slate-950'
                      : 'border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500 hover:text-white'
                  }`}
                >
                  {c.flag} {c.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Problemas que resolvemos */}
      <section className="mx-auto max-w-6xl px-6 pt-16">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            Enfoque en tu operación
          </span>
          <h2 className="mt-2 text-2xl font-bold text-white md:text-3xl">
            Eliminamos los dolores más frecuentes en prevención de riesgos
          </h2>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {painPoints.map((item) => (
            <article
              key={item.titulo}
              className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-6"
            >
              <h3 className="text-base font-bold text-white">{item.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.solucion}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Normativa */}
      <section id="normativa" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            Marco Legal Vigente · {active.name}
          </span>
          <h2 className="mt-2 text-3xl font-bold text-white">
            Alineados a las exigencias regulatorias de {active.name}
          </h2>
          <p className="mt-3 text-sm text-slate-400">
            Plantillas documentales, listas de chequeo y asesoría ajustada al marco vigente en cada
            jurisdicción.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {active.normasClave.map((norma) => (
            <article
              key={norma.codigo}
              className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 transition hover:border-emerald-500/40"
            >
              <span className="inline-block rounded-lg bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
                {norma.codigo}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">{norma.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{norma.descripcion}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Planes */}
      <section
        id="planes"
        className="scroll-mt-20 border-y border-slate-800/60 bg-slate-900/30 py-16"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                Planes Corporativos · {active.flag} {active.name}
              </span>
              <h2 className="mt-2 text-3xl font-bold text-white">
                Tarifas claras y predecibles para tu operación
              </h2>
            </div>
            <p className="text-xs text-slate-400">{active.monedaNota}</p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {active.planes.map((plan) => (
              <article
                key={plan.nombre}
                className={`flex flex-col justify-between rounded-2xl border p-6 transition ${
                  plan.destacado
                    ? 'border-emerald-500/70 bg-slate-900 shadow-lg shadow-emerald-500/10'
                    : 'border-slate-800 bg-slate-950'
                }`}
              >
                <div>
                  {plan.destacado && (
                    <span className="mb-3 inline-block rounded-full bg-emerald-500/20 px-3 py-0.5 text-[11px] font-bold text-emerald-300">
                      Más elegido
                    </span>
                  )}
                  <h3 className="text-lg font-bold text-white">{plan.nombre}</h3>
                  <p className="mt-2 text-3xl font-extrabold text-emerald-400">{plan.precio}</p>
                  <p className="mt-1 text-xs text-slate-400">{plan.subtitulo}</p>

                  <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                    {plan.incluye.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span aria-hidden="true" className="mt-0.5 text-emerald-400">
                          ✓
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contacto"
                  onClick={() => handleSelectPlan(plan.nombre)}
                  className={`mt-8 block rounded-xl py-2.5 text-center text-xs font-bold transition ${
                    plan.destacado
                      ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                      : 'border border-slate-700 text-white hover:border-slate-500'
                  }`}
                >
                  Cotizar {plan.nombre}
                </a>
              </article>
            ))}
          </div>

          <p className="mt-5 text-xs text-slate-400">
            Valores referenciales para operaciones de riesgo bajo/medio en un centro de trabajo.{' '}
            {active.visitaExtraNota}.
          </p>

          {/* Diagnóstico Express - Llave de entrada */}
          <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-6 md:flex-row md:items-center">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-300">
                Llave de entrada · Sin amarras
              </span>
              <h3 className="mt-1 text-lg font-bold text-white">
                Diagnóstico Inicial de Brechas HSE — {active.diagnosticoPrecio}
              </h3>
              <p className="mt-1 text-sm text-slate-200">{active.diagnosticoTexto}</p>
            </div>
            <a
              href="#contacto"
              onClick={() =>
                handleSelectPlan(
                  `Diagnóstico Inicial de Brechas (${active.diagnosticoPrecio} abonable)`
                )
              }
              className="shrink-0 rounded-xl bg-emerald-500 px-5 py-3 text-center text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
            >
              Agendar Diagnóstico
            </a>
          </div>
        </div>
      </section>

      {/* Servicios Express de pago único */}
      <section id="express" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            Soluciones Puntuales · Sin suscripción
          </span>
          <h2 className="mt-2 text-3xl font-bold text-white">
            Servicios Express para urgencias y fiscalizaciones
          </h2>
          <p className="mt-3 text-sm text-slate-400">
            {isPresencial
              ? `Si no necesitas un plan mensual todavía, resuelve tu requerimiento puntual con entrega documentada y respaldo local en ${active.name}.`
              : `Resuelve tu requerimiento puntual en ${active.name} con entregables editables y revisión 100% online.`}
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {active.expressServices.map((srv) => (
            <article
              key={srv.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition hover:border-emerald-500/40"
            >
              <div>
                <span className="inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-0.5 text-[11px] font-semibold text-emerald-300">
                  {srv.badge}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-white">{srv.titulo}</h3>
                <p className="mt-2 text-2xl font-extrabold text-emerald-400">{srv.precio}</p>
                <p className="text-[11px] text-slate-400">{srv.precioNota}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{srv.descripcion}</p>
              </div>
              <a
                href="#contacto"
                onClick={() => handleSelectPlan(`${srv.id} (${srv.precio})`)}
                className="mt-6 inline-flex items-center justify-center rounded-xl border border-slate-700 py-2.5 text-xs font-bold text-white transition hover:border-emerald-400 hover:text-emerald-300"
              >
                {srv.cta} →
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Red de Aliados */}
      <section id="aliados" className="mx-auto max-w-6xl scroll-mt-20 px-6 pb-16">
        <div className="grid gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-8 md:grid-cols-2 md:items-center md:p-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Modelo de Alianzas HSE
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white md:text-3xl">
              ¿Eres prevencionista o especialista SST en {active.name}?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {isPresencial
                ? 'Intégrate a nuestra red de profesionales independientes para atender operaciones en tu ciudad. Estandarizamos el alcance, la agenda y los reportes para que te centres en terreno.'
                : 'Colabora con nuestra red regional en revisiones documentales, auditorías remotas y soporte SST online desde cualquier ciudad.'}
            </p>
          </div>
          <dl className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950 p-6 text-sm text-slate-300">
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-3">
              <dt>Modalidad de pago</dt>
              <dd className="text-right font-semibold text-white">
                {isPresencial ? 'Por visita / proyecto / iguala' : 'Por proyecto / consultoría'}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-3">
              <dt>Autonomía técnica</dt>
              <dd className="font-semibold text-emerald-400">Agenda flexible</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt>Postulación directa</dt>
              <dd>
                <a
                  href={aliadoMailtoHref}
                  className="font-semibold text-emerald-400 underline hover:text-emerald-300"
                >
                  contacto@vertensglobal.com
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-4xl scroll-mt-20 px-6 pb-16">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            Preguntas Frecuentes
          </span>
          <h2 className="mt-2 text-2xl font-bold text-white md:text-3xl">
            Claridad antes de contratar
          </h2>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {faqItems.map((item) => (
            <article
              key={item.q}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
            >
              <h3 className="text-sm font-bold text-white">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.a}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Contacto conectado a Supabase */}
      <section id="contacto" className="mx-auto max-w-4xl scroll-mt-20 px-6 pb-20">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 md:p-10">
          <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
                Evaluación Inicial · {active.flag} {active.name}
              </span>
              <h2 className="mt-2 text-2xl font-bold text-white md:text-3xl">
                Solicita una propuesta ajustada a tu operación
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Plan seleccionado: <strong className="text-white">{planSeleccionado}</strong> · Correo
                directo:{' '}
                <a href={mailtoHref} className="text-emerald-400 underline">
                  contacto@vertensglobal.com
                </a>
              </p>
            </div>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/20"
            >
              Hablar por WhatsApp
            </a>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="mb-4 rounded-xl border border-red-500/40 bg-red-500/15 px-4 py-3 text-sm text-red-200"
            >
              {errorMsg}
            </div>
          )}

          {enviado ? (
            <div
              role="status"
              className="rounded-2xl border border-emerald-500/40 bg-emerald-500/15 p-6 text-sm text-emerald-200"
            >
              <p className="font-semibold text-white">¡Solicitud guardada en nuestro sistema!</p>
              <p className="mt-1">
                Registramos tu interés en <strong>{planSeleccionado}</strong> para{' '}
                <strong>{active.name}</strong> ({dotacion}). Te contactaremos en menos de 2 horas
                hábiles. Si necesitas adjuntar antecedentes, escribe a{' '}
                <a href={mailtoHref} className="font-semibold underline">
                  contacto@vertensglobal.com
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => setEnviado(false)}
                className="mt-4 cursor-pointer rounded-lg border border-emerald-400/50 px-4 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/20"
              >
                Enviar otra consulta
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label htmlFor="empresa-input" className="sr-only">
                  Nombre de la empresa
                </label>
                <input
                  id="empresa-input"
                  name="empresa"
                  type="text"
                  required
                  autoComplete="organization"
                  placeholder="Nombre de la empresa"
                  value={empresa}
                  onChange={(e) => setEmpresa(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div className="sm:col-span-1">
                <label htmlFor="correo-input" className="sr-only">
                  Correo corporativo
                </label>
                <input
                  id="correo-input"
                  name="correo"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Correo corporativo"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div className="sm:col-span-1">
                <label htmlFor="ciudad-input" className="sr-only">
                  Ciudad o región
                </label>
                <input
                  id="ciudad-input"
                  name="ciudad"
                  type="text"
                  autoComplete="address-level2"
                  placeholder={active.ciudadPlaceholder}
                  value={ciudad}
                  onChange={(e) => setCiudad(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div className="sm:col-span-1">
                <label htmlFor="dotacion-select" className="sr-only">
                  Dotación de trabajadores
                </label>
                <select
                  id="dotacion-select"
                  name="dotacion"
                  value={dotacion}
                  onChange={(e) => setDotacion(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
                >
                  {DOTACION_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={enviando}
                className="mt-2 cursor-pointer rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-sm shadow-emerald-500/20 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
              >
                {enviando
                  ? 'Guardando diagnóstico...'
                  : `Solicitar diagnóstico para ${active.name}`}
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-400">
        <p>Vertens Global · vertensglobal.com · Consultoría HSE para Latinoamérica</p>
      </footer>

      {/* Botón flotante de WhatsApp */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-xs font-bold text-slate-950 shadow-lg shadow-emerald-500/30 transition hover:scale-105 hover:bg-emerald-400"
      >
        <span>WhatsApp</span>
      </a>
    </main>
  );
}

