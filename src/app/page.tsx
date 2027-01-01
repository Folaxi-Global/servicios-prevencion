'use client';

import { useState, type FormEvent } from 'react';
import { COUNTRIES, type CountryCode } from '@/data/countries';

const COUNTRY_LIST = Object.values(COUNTRIES);

export default function Home() {
  const [countryCode, setCountryCode] = useState<CountryCode>('CL');
  const [empresa, setEmpresa] = useState('');
  const [correo, setCorreo] = useState('');
  const [ciudad, setCiudad] = useState('');
  const [dotacion, setDotacion] = useState('1 a 15 trabajadores');
  const [enviado, setEnviado] = useState(false);

  const active = COUNTRIES[countryCode];

  const handleCountryChange = (code: CountryCode) => {
    setCountryCode(code);
    setEnviado(false);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!empresa.trim() || !correo.trim()) return;
    setEnviado(true);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500 text-sm font-black text-slate-950">
              VG
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white">Vertens Global</span>
              <p className="text-[11px] text-emerald-400">Consultoría HSE · Red Latinoamericana</p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 lg:flex">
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
              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-white outline-none transition focus:border-emerald-400"
            >
              {COUNTRY_LIST.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.name}
                </option>
              ))}
            </select>

            <a
              href="#contacto"
              className="hidden rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 transition hover:bg-emerald-400 sm:inline-block"
            >
              Diagnóstico
            </a>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-slate-800/60">
        <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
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
              className="rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-400"
            >
              Ver planes en {active.name}
            </a>
            <a
              href="#normativa"
              className="rounded-xl border border-slate-700 px-6 py-3.5 text-sm font-semibold text-slate-100 transition hover:border-slate-500"
            >
              Revisar normativa vigente
            </a>
          </div>

          <div className="mt-10 grid gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-400 sm:grid-cols-3">
            <div>
              <span className="block font-semibold text-slate-200">Fiscalizadores clave</span>
              {active.regulador}
            </div>
            <div>
              <span className="block font-semibold text-slate-200">Red técnica local</span>
              {active.registroProfesional}
            </div>
            <div>
              <span className="block font-semibold text-slate-200">Esquema de facturación</span>
              {active.tributacionNota}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-800/60 bg-slate-900/40">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
          <span className="text-xs font-medium text-slate-400">
            Adaptar normativa y tarifas a tu país:
          </span>
          <div className="flex flex-wrap gap-2">
            {COUNTRY_LIST.map((c) => (
              <button
                key={c.code}
                type="button"
                onClick={() => handleCountryChange(c.code)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  c.code === countryCode
                    ? 'bg-emerald-500 text-slate-950'
                    : 'border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500 hover:text-white'
                }`}
              >
                {c.flag} {c.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="normativa" className="mx-auto max-w-6xl px-6 py-16">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            Marco Legal Vigente · {active.name}
          </span>
          <h2 className="mt-2 text-3xl font-bold text-white">
            Alineados a las exigencias regulatorias de {active.name}
          </h2>
          <p className="mt-3 text-sm text-slate-400">
            Cada país cuenta con plantillas documentales, listas de chequeo y especialistas locales
            actualizados según la legislación vigente.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {active.normasClave.map((norma) => (
            <div
              key={norma.codigo}
              className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 transition hover:border-emerald-500/40"
            >
              <span className="inline-block rounded-lg bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
                {norma.codigo}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-white">{norma.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{norma.descripcion}</p>
            </div>
          ))}
        </div>
      </section>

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
              <div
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
                        <span className="mt-0.5 text-emerald-400">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contacto"
                  className={`mt-8 block rounded-xl py-2.5 text-center text-xs font-bold transition ${
                    plan.destacado
                      ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                      : 'border border-slate-700 text-white hover:border-slate-500'
                  }`}
                >
                  Cotizar {plan.nombre}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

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
              Únete a nuestra red de profesionales independientes para atender clientes corporativos
              en tu ciudad. Nosotros gestionamos la captación comercial, el contrato y los reportes;
              tú te enfocas en la excelencia técnica en terreno.
            </p>
          </div>
          <div className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950 p-6 text-sm text-slate-300">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span>Modalidad de pago</span>
              <span className="font-semibold text-white">Por visita / proyecto / iguala</span>
            </div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span>Autonomía técnica</span>
              <span className="font-semibold text-emerald-400">Agenda flexible</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Postulación directa</span>
              <a
                href="mailto:contacto@vertensglobal.com?subject=Postulaci%C3%B3n%20Red%20de%20Aliados%20HSE"
                className="font-semibold text-emerald-400 underline hover:text-emerald-300"
              >
                contacto@vertensglobal.com
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="contacto" className="mx-auto max-w-4xl px-6 pb-20">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8 md:p-10">
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
              Evaluación Inicial · {active.flag} {active.name}
            </span>
            <h2 className="mt-2 text-2xl font-bold text-white md:text-3xl">
              Solicita una propuesta ajustada a tu operación
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Responderemos con un plan alineado a la normativa de {active.name} o escríbenos directo
              a <span className="text-emerald-400">contacto@vertensglobal.com</span>.
            </p>
          </div>

          {enviado ? (
            <div className="rounded-2xl border border-emerald-500/40 bg-emerald-500/15 p-6 text-sm text-emerald-200">
              Solicitud registrada para <strong>{empresa}</strong> ({active.name} ·{' '}
              {ciudad || 'Por definir'} · {dotacion}). Envía tus detalles a{' '}
              <a href="mailto:contacto@vertensglobal.com" className="font-semibold underline">
                contacto@vertensglobal.com
              </a>{' '}
              para agendar la reunión de diagnóstico.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Nombre de la empresa"
                value={empresa}
                onChange={(e) => setEmpresa(e.target.value)}
                className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
              />
              <input
                type="email"
                required
                placeholder="Correo corporativo"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
              />
              <input
                type="text"
                placeholder={active.ciudadPlaceholder}
                value={ciudad}
                onChange={(e) => setCiudad(e.target.value)}
                className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
              />
              <select
                value={dotacion}
                onChange={(e) => setDotacion(e.target.value)}
                className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-white outline-none focus:border-emerald-400"
              >
                <option value="1 a 15 trabajadores">1 a 15 trabajadores</option>
                <option value="16 a 49 trabajadores">16 a 49 trabajadores</option>
                <option value="50 a 150 trabajadores">50 a 150 trabajadores</option>
                <option value="Más de 150 trabajadores">Más de 150 trabajadores</option>
              </select>
              <button
                type="submit"
                className="mt-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-emerald-400 sm:col-span-2"
              >
                Solicitar diagnóstico para {active.name}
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
