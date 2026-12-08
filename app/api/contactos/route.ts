import { NextResponse } from 'next/server';
import { obterIpCliente, verificarRateLimitMemoria } from '@/lib/security';
import { enviarEmailContacto } from '@/lib/email/contactos';

interface ContactoPayload {
  nome?: unknown;
  telefone?: unknown;
  email?: unknown;
  modalidade?: unknown;
  mensagem?: unknown;
  website_url_hp?: unknown;
}

export async function POST(req: Request) {
  try {
    const rate = verificarRateLimitMemoria(
      'contactos',
      obterIpCliente(req),
      6,
      15 * 60 * 1000
    );
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'Demasiados pedidos seguidos. Aguarda alguns minutos ou usa o WhatsApp direto.' },
        {
          status: 429,
          headers: { 'Retry-After': String(rate.retryAfterSec) },
        }
      );
    }

    const body = (await req.json().catch(() => null)) as ContactoPayload | null;
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Pedido inválido.' }, { status: 400 });
    }

    // Proteção honeypot anti-spam
    if (typeof body.website_url_hp === 'string' && body.website_url_hp.trim().length > 0) {
      return NextResponse.json({ success: true }, { status: 200 });
    }

    const nome = typeof body.nome === 'string' ? body.nome.trim() : '';
    const telefone = typeof body.telefone === 'string' ? body.telefone.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const modalidade =
      typeof body.modalidade === 'string' ? body.modalidade.trim().slice(0, 120) : 'Informações Gerais';
    const mensagem =
      typeof body.mensagem === 'string' ? body.mensagem.trim().slice(0, 2000) : '';

    if (nome.length < 2 || nome.length > 120) {
      return NextResponse.json(
        { error: 'Indica o teu nome completo (mínimo 2 carateres).' },
        { status: 400 }
      );
    }

    if (telefone.length < 6 || telefone.length > 40) {
      return NextResponse.json(
        { error: 'Indica um contacto telefónico válido.' },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160) {
      return NextResponse.json(
        { error: 'O formato do correio eletrónico introduzido não é válido.' },
        { status: 400 }
      );
    }

    const result = await enviarEmailContacto({
      nome,
      telefone,
      email,
      modalidade,
      mensagem,
    });

    if (!result.sent && !result.skipped) {
      return NextResponse.json(
        {
          error:
            'Não foi possível enviar o email neste momento. Podes iniciar a conversa diretamente no WhatsApp abaixo.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Mensagem enviada com sucesso! A equipa da AJAVP responderá brevemente.',
      },
      { status: 200 }
    );
  } catch (err: unknown) {
    console.error('Erro em POST /api/contactos:', err);
    return NextResponse.json(
      { error: 'Erro interno ao processar o contacto.' },
      { status: 500 }
    );
  }
}
