import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ codigo: string }> }
) {
  const { codigo } = await context.params;
  const codigoCharla = decodeURIComponent(codigo).trim();

  if (!codigoCharla) {
    return NextResponse.json(
      { error: 'Código de charla inválido' },
      { status: 400 }
    );
  }

  const expectedToken = process.env.ACTA_ACCESS_TOKEN?.trim();
  const providedToken = (
    req.headers.get('x-acta-token') ??
    req.nextUrl.searchParams.get('token') ??
    ''
  ).trim();

  if (!expectedToken || providedToken !== expectedToken) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!supabaseUrl || !serviceRoleKey) {
    return NextResponse.json(
      { error: 'Configuración de servidor incompleta' },
      { status: 500 }
    );
  }

  const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await supabaseAdmin
    .from('asistencia_charlas')
    .select(
      'id, created_at, codigo_charla, empresa, tema_charla, nombre_trabajador, documento_id, cargo, correo, firma_base64, registrado_en_cliente'
    )
    .eq('codigo_charla', codigoCharla)
    .order('created_at', { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    codigo_charla: codigoCharla,
    total: data?.length ?? 0,
    registros: data ?? [],
  });
}
