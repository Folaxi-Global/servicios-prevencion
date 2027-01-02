'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useParams } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

interface RegistroConfirmado {
  id: string;
  nombre: string;
  documento: string;
  hora: string;
}

interface Punto {
  x: number;
  y: number;
}

function normalizarDocumento(valor: string): string {
  return valor.replace(/\s+/g, '').toUpperCase();
}

function validarRutChileno(rutRaw: string): boolean {
  const limpio = rutRaw.replace(/[^0-9kK]/g, '').toUpperCase();
  if (limpio.length < 7 || limpio.length > 9) return false;

  const cuerpo = limpio.slice(0, -1);
  const dv = limpio.slice(-1);

  let suma = 0;
  let multiplicador = 2;

  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += Number(cuerpo[i]) * multiplicador;
    multiplicador = multiplicador === 7 ? 2 : multiplicador + 1;
  }

  const resto = 11 - (suma % 11);
  const dvEsperado = resto === 11 ? '0' : resto === 10 ? 'K' : String(resto);

  return dv === dvEsperado;
}

function formatearRutChileno(rutRaw: string): string {
  const limpio = rutRaw.replace(/[^0-9kK]/g, '').toUpperCase();
  if (limpio.length < 2) return rutRaw.trim().toUpperCase();
  const cuerpo = limpio.slice(0, -1);
  const dv = limpio.slice(-1);
  const conPuntos = cuerpo.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${conPuntos}-${dv}`;
}

function validarDocumentoId(docRaw: string): { valido: boolean; formateado: string; error?: string } {
  const limpio = normalizarDocumento(docRaw);
  const soloRut = limpio.replace(/[^0-9K]/g, '');

  // Si parece RUT chileno (7-8 dígitos + DV, con guion o puntos)
  const pareceRut = /^(\d{1,2}\.?\d{3}\.?\d{3}-?[0-9K]|\d{7,8}[0-9K])$/.test(limpio);
  if (pareceRut) {
    if (!validarRutChileno(soloRut)) {
      return {
        valido: false,
        formateado: limpio,
        error: 'El RUT ingresado no es válido (revisa el dígito verificador).',
      };
    }
    return { valido: true, formateado: formatearRutChileno(soloRut) };
  }

  if (limpio.length < 5) {
    return {
      valido: false,
      formateado: limpio,
      error: 'Ingresa un RUT o documento de identidad válido.',
    };
  }

  return { valido: true, formateado: limpio };
}

export default function AsistenciaCharlaPage() {
  const params = useParams<{ codigo: string }>();
  const codigoCharla = decodeURIComponent(params?.codigo ?? 'general').trim();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dibujandoRef = useRef(false);
  const puntosRef = useRef<Punto[]>([]);
  const trazosCountRef = useRef(0);

  const [empresa, setEmpresa] = useState('');
  const [temaCharla, setTemaCharla] = useState('');
  const [nombreTrabajador, setNombreTrabajador] = useState('');
  const [documentoId, setDocumentoId] = useState('');
  const [cargo, setCargo] = useState('');
  const [correo, setCorreo] = useState('');
  const [aceptaDeclaracion, setAceptaDeclaracion] = useState(false);
  const [tieneFirma, setTieneFirma] = useState(false);

  const [enviando, setEnviando] = useState(false);
  const [estado, setEstado] = useState<'idle' | 'ok' | 'error'>('idle');
  const [mensajeError, setMensajeError] = useState('');
  const [ultimoRegistro, setUltimoRegistro] = useState<RegistroConfirmado | null>(null);

  const pintarFondoCanvas = useCallback((canvas: HTMLCanvasElement) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Línea guía sutil de firma
    ctx.save();
    ctx.strokeStyle = '#cbd5e1';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(20, rect.height - 28);
    ctx.lineTo(rect.width - 20, rect.height - 28);
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    pintarFondoCanvas(canvas);
    puntosRef.current = [];
    trazosCountRef.current = 0;
    setTieneFirma(false);

    const onResize = () => {
      const prevData = trazosCountRef.current > 0 ? canvas.toDataURL('image/png') : null;
      const rect = canvas.getBoundingClientRect();
      pintarFondoCanvas(canvas);

      if (prevData) {
        const img = new Image();
        img.onload = () => {
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, rect.width, rect.height);
        };
        img.src = prevData;
      }
    };

    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [pintarFondoCanvas]);

  const obtenerCoordenadas = (e: React.PointerEvent<HTMLCanvasElement>): Punto => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const iniciarTrazo = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    canvas.setPointerCapture(e.pointerId);
    const punto = obtenerCoordenadas(e);
    puntosRef.current = [punto];
    dibujandoRef.current = true;
    setEstado('idle');
  };

  const moverTrazo = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dibujandoRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const punto = obtenerCoordenadas(e);
    const pts = puntosRef.current;
    pts.push(punto);
    trazosCountRef.current += 1;

    if (pts.length === 2) {
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      ctx.lineTo(pts[1].x, pts[1].y);
      ctx.stroke();
    } else if (pts.length >= 3) {
      const prev = pts[pts.length - 2];
      const curr = pts[pts.length - 1];
      const midPrev = { x: (pts[pts.length - 3].x + prev.x) / 2, y: (pts[pts.length - 3].y + prev.y) / 2 };
      const midCurr = { x: (prev.x + curr.x) / 2, y: (prev.y + curr.y) / 2 };

      ctx.beginPath();
      ctx.moveTo(midPrev.x, midPrev.y);
      ctx.quadraticCurveTo(prev.x, prev.y, midCurr.x, midCurr.y);
      ctx.stroke();
    }

    if (!tieneFirma && trazosCountRef.current >= 5) {
      setTieneFirma(true);
    }
  };

  const terminarTrazo = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dibujandoRef.current) return;
    dibujandoRef.current = false;
    puntosRef.current = [];
    const canvas = canvasRef.current;
    if (canvas?.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
  };

  const limpiarFirma = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    pintarFondoCanvas(canvas);
    puntosRef.current = [];
    trazosCountRef.current = 0;
    setTieneFirma(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEstado('idle');
    setMensajeError('');

    if (!supabase) {
      setEstado('error');
      setMensajeError('Configuración de Supabase incompleta en el entorno.');
      return;
    }

    if (!empresa.trim() || !nombreTrabajador.trim() || !documentoId.trim()) {
      setEstado('error');
      setMensajeError('Completa empresa, nombre completo y RUT/DNI.');
      return;
    }

    const docValidacion = validarDocumentoId(documentoId);
    if (!docValidacion.valido) {
      setEstado('error');
      setMensajeError(docValidacion.error ?? 'Documento inválido.');
      return;
    }

    if (!aceptaDeclaracion) {
      setEstado('error');
      setMensajeError('Debes confirmar la declaración de participación antes de firmar.');
      return;
    }

    if (!tieneFirma || trazosCountRef.current < 5 || !canvasRef.current) {
      setEstado('error');
      setMensajeError('Dibuja una firma válida dentro del recuadro antes de enviar.');
      return;
    }

    setEnviando(true);
    const registroId = crypto.randomUUID();
    const firmaBase64 = canvasRef.current.toDataURL('image/png');
    const ahoraIso = new Date().toISOString();

    // Importante: sin .select().single() para evitar choque con RLS de SELECT en anon
    const { error } = await supabase.from('asistencia_charlas').insert({
      id: registroId,
      codigo_charla: codigoCharla,
      empresa: empresa.trim(),
      tema_charla: temaCharla.trim() || null,
      nombre_trabajador: nombreTrabajador.trim(),
      documento_id: docValidacion.formateado,
      cargo: cargo.trim() || null,
      correo: correo.trim().toLowerCase() || null,
      firma_base64: firmaBase64,
      user_agent: typeof navigator !== 'undefined' ? navigator.userAgent : null,
      registrado_en_cliente: ahoraIso,
    });

    setEnviando(false);

    if (error) {
      setEstado('error');
      setMensajeError(`No se pudo guardar el registro: ${error.message}`);
      return;
    }

    setUltimoRegistro({
      id: registroId,
      nombre: nombreTrabajador.trim(),
      documento: docValidacion.formateado,
      hora: new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' }),
    });
    setEstado('ok');

    // Mantiene empresa y tema para agilizar firmas masivas del mismo equipo
    setNombreTrabajador('');
    setDocumentoId('');
    setCargo('');
    setCorreo('');
    setAceptaDeclaracion(false);
    limpiarFirma();
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100">
      <div className="mx-auto max-w-2xl rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Vertens Global · Trazabilidad HSE
            </p>
            <h1 className="mt-1 text-2xl font-bold text-white">
              Registro de asistencia y firma digital
            </h1>
          </div>
          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
            {codigoCharla}
          </span>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-slate-300">Empresa *</label>
              <input
                type="text"
                required
                value={empresa}
                onChange={(e) => setEmpresa(e.target.value)}
                placeholder="Ej: Constructora del Sur SpA"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none transition focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">
                Charla / Inducción
              </label>
              <input
                type="text"
                value={temaCharla}
                onChange={(e) => setTemaCharla(e.target.value)}
                placeholder="Ej: Inducción DS 44 y Ley Karin"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none transition focus:border-emerald-400"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-slate-300">
                Nombre completo *
              </label>
              <input
                type="text"
                required
                value={nombreTrabajador}
                onChange={(e) => setNombreTrabajador(e.target.value)}
                placeholder="Ej: Camila Rojas"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none transition focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">RUT / DNI *</label>
              <input
                type="text"
                required
                value={documentoId}
                onChange={(e) => setDocumentoId(e.target.value)}
                placeholder="Ej: 16.452.890-3"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none transition focus:border-emerald-400"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-slate-300">Cargo / Área</label>
              <input
                type="text"
                value={cargo}
                onChange={(e) => setCargo(e.target.value)}
                placeholder="Ej: Operador de grúa / Bodega"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none transition focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">
                Correo (opcional)
              </label>
              <input
                type="email"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                placeholder="trabajador@empresa.cl"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none transition focus:border-emerald-400"
              />
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="text-xs font-medium text-slate-300">
                Firma del asistente (dedo o mouse) *
              </label>
              <button
                type="button"
                onClick={limpiarFirma}
                className="text-xs font-medium text-emerald-400 hover:underline"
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
              className="h-48 w-full cursor-crosshair touch-none rounded-xl border border-slate-700 bg-white"
            />
          </div>

          <label className="flex items-start gap-2.5 rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-xs text-slate-300">
            <input
              type="checkbox"
              checked={aceptaDeclaracion}
              onChange={(e) => setAceptaDeclaracion(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-emerald-500"
            />
            <span>
              Declaro haber participado en la capacitación/inducción HSE{' '}
              <strong className="text-white">{temaCharla || codigoCharla}</strong>, comprendido
              las medidas preventivas informadas y firmado voluntariamente este registro.
            </span>
          </label>

          {estado === 'error' && (
            <div className="rounded-xl border border-red-500/40 bg-red-950/50 px-4 py-3 text-sm text-red-200">
              {mensajeError}
            </div>
          )}

          {estado === 'ok' && ultimoRegistro && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/50 px-4 py-3 text-sm text-emerald-200">
              <p className="font-semibold">Asistencia registrada correctamente</p>
              <p className="mt-0.5 text-xs text-emerald-300/90">
                {ultimoRegistro.nombre} ({ultimoRegistro.documento}) · {ultimoRegistro.hora} · Folio{' '}
                <span className="font-mono">{ultimoRegistro.id.slice(0, 8)}</span>
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={enviando}
            className="w-full rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
          >
            {enviando ? 'Guardando registro...' : 'Registrar asistencia y firma'}
          </button>
        </form>
      </div>
    </main>
  );
}

