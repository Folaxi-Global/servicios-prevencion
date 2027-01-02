'use client';

import { useEffect, useRef, useState } from 'react';
import { useParams } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function AsistenciaCharlaPage() {
  const params = useParams<{ codigo: string }>();
  const codigoCharla = decodeURIComponent(params?.codigo ?? 'general');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dibujandoRef = useRef(false);

  const [empresa, setEmpresa] = useState('');
  const [nombreTrabajador, setNombreTrabajador] = useState('');
  const [documentoId, setDocumentoId] = useState('');
  const [cargo, setCargo] = useState('');
  const [aceptaDeclaracion, setAceptaDeclaracion] = useState(false);
  const [tieneFirma, setTieneFirma] = useState(false);

  const [enviando, setEnviando] = useState(false);
  const [estado, setEstado] = useState<'idle' | 'ok' | 'error'>('idle');
  const [mensajeError, setMensajeError] = useState('');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const ajustarResolucion = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      const snapshot = canvas.toDataURL('image/png');

      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, rect.width, rect.height);
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (tieneFirma) {
        const img = new Image();
        img.onload = () => ctx.drawImage(img, 0, 0, rect.width, rect.height);
        img.src = snapshot;
      }
    };

    ajustarResolucion();
    window.addEventListener('resize', ajustarResolucion);
    return () => window.removeEventListener('resize', ajustarResolucion);
  }, [tieneFirma]);

  const obtenerCoordenadas = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const iniciarTrazo = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    canvas.setPointerCapture(e.pointerId);
    const { x, y } = obtenerCoordenadas(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    dibujandoRef.current = true;
    setTieneFirma(true);
  };

  const moverTrazo = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dibujandoRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const { x, y } = obtenerCoordenadas(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const terminarTrazo = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dibujandoRef.current) return;
    dibujandoRef.current = false;
    const canvas = canvasRef.current;
    if (canvas?.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
  };

  const limpiarFirma = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, rect.width, rect.height);
    setTieneFirma(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEstado('idle');
    setMensajeError('');

    if (!empresa.trim() || !nombreTrabajador.trim() || !documentoId.trim()) {
      setEstado('error');
      setMensajeError('Completa empresa, nombre y RUT/DNI.');
      return;
    }

    if (!aceptaDeclaracion) {
      setEstado('error');
      setMensajeError('Debes marcar la declaración de participación antes de firmar.');
      return;
    }

    if (!tieneFirma || !canvasRef.current) {
      setEstado('error');
      setMensajeError('Dibuja tu firma en el recuadro antes de enviar.');
      return;
    }

    setEnviando(true);
    const firmaBase64 = canvasRef.current.toDataURL('image/png');

    const { error } = await supabase.from('asistencia_charlas').insert({
      codigo_charla: codigoCharla,
      empresa: empresa.trim(),
      nombre_trabajador: nombreTrabajador.trim(),
      documento_id: documentoId.trim(),
      cargo: cargo.trim() || null,
      firma_base64: firmaBase64,
    });

    setEnviando(false);

    if (error) {
      setEstado('error');
      setMensajeError(`No se pudo registrar la asistencia: ${error.message}`);
      return;
    }

    setEstado('ok');
    setNombreTrabajador('');
    setDocumentoId('');
    setCargo('');
    setAceptaDeclaracion(false);
    limpiarFirma();
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100">
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Vertens Global · Registro HSE
        </p>
        <h1 className="mt-1 text-2xl font-bold text-white">
          Asistencia y firma de charla
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Sesión / Código: <span className="font-mono text-slate-200">{codigoCharla}</span>
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm text-slate-300">Empresa *</label>
            <input
              type="text"
              required
              value={empresa}
              onChange={(e) => setEmpresa(e.target.value)}
              placeholder="Ej: Constructora del Sur SpA"
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm text-slate-300">Nombre completo *</label>
              <input
                type="text"
                required
                value={nombreTrabajador}
                onChange={(e) => setNombreTrabajador(e.target.value)}
                placeholder="Ej: Camila Rojas"
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300">RUT / DNI *</label>
              <input
                type="text"
                required
                value={documentoId}
                onChange={(e) => setDocumentoId(e.target.value)}
                placeholder="Ej: 16.452.890-3"
                className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-emerald-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-slate-300">Cargo / Área</label>
            <input
              type="text"
              value={cargo}
              onChange={(e) => setCargo(e.target.value)}
              placeholder="Ej: Operador de grúa / Bodega"
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white outline-none focus:border-emerald-400"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-sm text-slate-300">Firma en pantalla *</label>
              <button
                type="button"
                onClick={limpiarFirma}
                className="text-xs text-emerald-400 hover:underline"
              >
                Limpiar firma
              </button>
            </div>
            <canvas
              ref={canvasRef}
              onPointerDown={iniciarTrazo}
              onPointerMove={moverTrazo}
              onPointerUp={terminarTrazo}
              onPointerCancel={terminarTrazo}
              className="h-44 w-full cursor-crosshair touch-none rounded-xl border border-slate-700 bg-white"
            />
          </div>

          <label className="flex items-start gap-2.5 text-xs text-slate-300">
            <input
              type="checkbox"
              checked={aceptaDeclaracion}
              onChange={(e) => setAceptaDeclaracion(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-emerald-500"
            />
            <span>
              Declaro haber participado en la inducción/charla HSE identificada con el código{' '}
              <strong className="text-white">{codigoCharla}</strong> y haber recibido las
              instrucciones correspondientes.
            </span>
          </label>

          {estado === 'error' && (
            <div className="rounded-lg border border-red-500/40 bg-red-950/50 px-3 py-2 text-sm text-red-200">
              {mensajeError}
            </div>
          )}

          {estado === 'ok' && (
            <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/50 px-3 py-2 text-sm text-emerald-200">
              Asistencia y firma registradas correctamente. Ya puedes cerrar esta ventana o firmar
              otro asistente.
            </div>
          )}

          <button
            type="submit"
            disabled={enviando}
            className="w-full rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
          >
            {enviando ? 'Guardando...' : 'Registrar asistencia y firma'}
          </button>
        </form>
      </div>
    </main>
  );
}
