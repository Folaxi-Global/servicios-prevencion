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

interface DiagnosticoPayload {
  pais: CountryCode;
  empresa: string;
  correo: string;
  ciudad: string | null;
  dotacion: string;
  plan_interes: string;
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

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-emerald-500 selection:text-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <a href="#" className="group flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-sm font-black text-slate-950 shadow-sm shadow-emerald-500/30 transition group-hover:bg-emerald-400">
              VG
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white">Vertens Global</span>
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
            <a href="#aliados" className="transition hover:text-white">
              Red de Aliados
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
              href="#normativa"
              className="rounded-xl border border-slate-700 bg-slate-900/50 px-6 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-slate-500 hover:bg-slate-900"
            >
              Revisar normativa vigente
            </a>
          </div>

          <dl className="mt-12 grid gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-400 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-4">
              <dt className="font-semibold text-slate-200">Fiscalizadores clave</dt>
              <dd className="mt-1 leading-relaxed">{active.regulador}</dd>
            </div>
            <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-4">
              <dt className="font-semibold text-slate-200">Red técnica local</dt>
              <dd className="mt-1 leading-relaxed">{active.registroProfesional}</dd>
            </div>
            <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-4">
              <dt className="font-semibold text-slate-200">Esquema de facturación</dt>
              <dd className="mt-1 leading-relaxed">{active.tributacionNota}</dd>
            </div>
          </dl>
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

      {/* Normativa */}
      <section id="normativa" className="mx-auto max-w-6xl px-6 py-16">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            Marco Legal Vigente · {active.name}
          </span>
          <h2 className="mt-2 text-3xl font-bold text-white">
            Alineados a las exigencias regulatorias de {active.name}
          </h2>
          <p className="mt-3 text-sm text-slate-400">
            Plantillas documentales, listas de chequeo y especialistas locales ajustados al marco
            vigente en cada jurisdicción.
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
      <section id="planes" className="border-y border-slate-800/60 bg-slate-900/30 py-16">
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
        </div>
      </section>

      {/* Red de Aliados */}
      <section id="aliados" className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-8 md:grid-cols-2 md:items-center md:p-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Modelo de Alianzas HSE
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white md:text-3xl">
              ¿Eres prevencionista o especialista SST en {active.name}?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Intégrate a nuestra red de profesionales independientes para atender operaciones en tu
              ciudad. Estandarizamos el alcance, la agenda y los reportes para que te centres en
              terreno.
            </p>
          </div>
          <dl className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950 p-6 text-sm text-slate-300">
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-3">
              <dt>Modalidad de pago</dt>
              <dd className="text-right font-semibold text-white">
                Por visita / proyecto / iguala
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

      {/* Contacto conectado a Supabase */}
      <section id="contacto" className="mx-auto max-w-4xl px-6 pb-20">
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
                <strong>{active.name}</strong> ({dotacion}). Si necesitas adjuntar antecedentes,
                escribe a{' '}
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
    </main>
  );
}

