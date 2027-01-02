'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';

interface RegistroActa {
  id: string;
  created_at: string;
  codigo_charla: string;
  empresa: string;
  tema_charla: string | null;
  nombre_trabajador: string;
  documento_id: string;
  cargo: string | null;
  correo: string | null;
  firma_base64: string;
  registrado_en_cliente: string | null;
}

export default function ActaAsistenciaPage() {
  const params = useParams<{ codigo: string }>();
  const codigoCharla = decodeURIComponent(params?.codigo ?? 'general').trim();

  const [token, setToken] = useState('');
  const [cargando, setCargando] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [registros, setRegistros] = useState<RegistroActa[]>([]);
  const [cargado, setCargado] = useState(false);

  const cargarActa = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setErrorMsg('');

    if (!token.trim()) {
      setErrorMsg('Ingresa la clave de acceso del acta.');
      return;
    }

    setCargando(true);
    try {
      const res = await fetch(
        `/api/asistencia/${encodeURIComponent(codigoCharla)}`,
        {
          headers: { 'x-acta-token': token.trim() },
          cache: 'no-store',
        }
      );

      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error ?? 'No fue posible cargar el acta.');
        setCargado(false);
        return;
      }

      setRegistros(json.registros ?? []);
      setCargado(true);
    } catch {
      setErrorMsg('Error de red al consultar el acta.');
    } finally {
      setCargando(false);
    }
  };

  const empresaReferencia = registros[0]?.empresa ?? 'Por confirmar';
  const temaReferencia = registros[0]?.tema_charla ?? codigoCharla;

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100 print:bg-white print:p-0 print:text-slate-900">
      <div className="mx-auto max-w-5xl">
        {/* Barra de control (oculta al imprimir) */}
        <div className="mb-6 rounded-2xl border border-slate-800 bg-slate-900 p-4 print:hidden">
          <form
            onSubmit={cargarActa}
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <input
              type="password"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="Clave interna de acceso (ACTA_ACCESS_TOKEN)"
              className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-emerald-400"
            />
            <button
              type="submit"
              disabled={cargando}
              className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
            >
              {cargando ? 'Cargando...' : 'Cargar acta'}
            </button>
            {cargado && (
              <button
                type="button"
                onClick={() => window.print()}
                className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                Imprimir / Guardar PDF
              </button>
            )}
          </form>
          {errorMsg && (
            <p className="mt-2 text-sm text-red-300">{errorMsg}</p>
          )}
        </div>

        {/* Documento del acta */}
        {cargado && (
          <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8 print:rounded-none print:border-0 print:bg-white print:p-4">
            <header className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-700 pb-5 print:border-slate-300">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-400 print:text-slate-700">
                  Vertens Global · Acta de Capacitación y Asistencia HSE
                </p>
                <h1 className="mt-1 text-2xl font-bold text-white print:text-slate-900">
                  {temaReferencia}
                </h1>
                <p className="mt-1 text-sm text-slate-400 print:text-slate-600">
                  Empresa: <strong className="text-slate-200 print:text-slate-900">{empresaReferencia}</strong> · Asistentes:{' '}
                  <strong className="text-slate-200 print:text-slate-900">{registros.length}</strong>
                </p>
              </div>

              <div className="text-right text-xs text-slate-400 print:text-slate-600">
                <p className="font-mono text-slate-200 print:text-slate-900">
                  Código: {codigoCharla}
                </p>
                <p className="mt-1">
                  Emitida: {new Date().toLocaleString('es-CL')}
                </p>
              </div>
            </header>

            <div className="mt-6 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-700 text-slate-300 print:border-slate-400 print:text-slate-800">
                    <th className="py-2.5 pr-3">#</th>
                    <th className="py-2.5 pr-3">Nombre completo</th>
                    <th className="py-2.5 pr-3">RUT / DNI</th>
                    <th className="py-2.5 pr-3">Cargo</th>
                    <th className="py-2.5 pr-3">Fecha / Hora</th>
                    <th className="py-2.5 text-right">Firma registrada</th>
                  </tr>
                </thead>
                <tbody>
                  {registros.map((r, idx) => (
                    <tr
                      key={r.id}
                      className="break-inside-avoid border-b border-slate-800 print:border-slate-300"
                    >
                      <td className="py-3 pr-3 align-middle text-slate-400 print:text-slate-600">
                        {idx + 1}
                      </td>
                      <td className="py-3 pr-3 align-middle font-medium text-white print:text-slate-900">
                        {r.nombre_trabajador}
                        {r.correo && (
                          <span className="block text-[11px] font-normal text-slate-400 print:text-slate-600">
                            {r.correo}
                          </span>
                        )}
                      </td>
                      <td className="py-3 pr-3 align-middle font-mono text-slate-200 print:text-slate-900">
                        {r.documento_id}
                      </td>
                      <td className="py-3 pr-3 align-middle text-slate-300 print:text-slate-800">
                        {r.cargo ?? '—'}
                      </td>
                      <td className="py-3 pr-3 align-middle text-slate-300 print:text-slate-800">
                        {new Date(r.created_at).toLocaleString('es-CL')}
                        <span className="block font-mono text-[10px] text-slate-500">
                          {r.id.slice(0, 8)}
                        </span>
                      </td>
                      <td className="py-2 align-middle text-right">
                        <img
                          src={r.firma_base64}
                          alt={`Firma de ${r.nombre_trabajador}`}
                          className="ml-auto h-14 w-36 rounded border border-slate-700 bg-white object-contain p-1 print:border-slate-300"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <footer className="mt-8 border-t border-slate-800 pt-4 text-[11px] text-slate-400 print:border-slate-300 print:text-slate-600">
              Registro electrónico consolidado por Vertens Global. Cada fila conserva folio UUID,
              marca temporal y trazo capturado en sesión para fines de trazabilidad HSE.
            </footer>
          </section>
        )}
      </div>
    </main>
  );
}
