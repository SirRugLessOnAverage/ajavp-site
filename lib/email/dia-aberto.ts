import nodemailer from 'nodemailer';
import { escapeHtmlText } from '@/lib/security';

export interface DiaAbertoEmailPayload {
  id?: unknown;
  nomeJovem: string;
  anoNascimento: number;
  modalidade: string;
  nomeEncarregado: string;
  contacto: string;
  elegibilidadeJif: string;
  observacoes: string | null;
}

export interface DiaAbertoEmailResult {
  sent: boolean;
  skipped?: boolean;
  error?: string;
}

const DEFAULT_NOTIFY_EMAIL = 'geral@ajavp.pt';

const MODALIDADE_LABELS: Record<string, string> = {
  atletismo: 'Atletismo',
  ciclismo: 'Ciclismo / BTT',
  ambos: 'Atletismo & Ciclismo',
};

const ELEGIBILIDADE_LABELS: Record<string, string> = {
  nasceu_vc: 'Nasceu em Vila do Conde',
  reside_vc: 'Reside em Vila do Conde',
  estuda_vc: 'Estuda em Vila do Conde',
  nao_aplicavel: 'Não aplicável aos JIF (apenas treinos)',
};

/**
 * Envia notificação por email para geral@ajavp.pt quando é registada uma nova
 * pré-inscrição para o Dia Aberto. Nunca lança exceção em caso de falha SMTP.
 */
export async function enviarEmailPreInscricaoDiaAberto(
  dados: DiaAbertoEmailPayload
): Promise<DiaAbertoEmailResult> {
  const user = process.env.SMTP_USER || DEFAULT_NOTIFY_EMAIL;
  const pass = process.env.SMTP_PASS || '';
  const destino = process.env.DIA_ABERTO_NOTIFY_EMAIL || DEFAULT_NOTIFY_EMAIL;

  if (!pass) {
    console.warn('SMTP_PASS não configurada; email de pré-inscrição Dia Aberto ignorado.');
    return { sent: false, skipped: true };
  }

  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT) || 465;

  const modalidadeLabel = MODALIDADE_LABELS[dados.modalidade] || dados.modalidade;
  const elegibilidadeLabel =
    ELEGIBILIDADE_LABELS[dados.elegibilidadeJif] || dados.elegibilidadeJif;

  const subject = `[AJAVP • Dia Aberto] Nova Pré-Inscrição: ${dados.nomeJovem} (${modalidadeLabel})`;
  const idTexto = dados.id !== null && dados.id !== undefined ? String(dados.id) : '—';

  const text = [
    'Nova pré-inscrição registada para o Dia Aberto (Atletismo e Ciclismo):',
    '',
    `Jovem Atleta: ${dados.nomeJovem}`,
    `Ano de Nascimento: ${dados.anoNascimento}`,
    `Modalidade: ${modalidadeLabel}`,
    `Elegibilidade JIF: ${elegibilidadeLabel}`,
    `Encarregado de Educação: ${dados.nomeEncarregado}`,
    `Contacto: ${dados.contacto}`,
    `Observações: ${dados.observacoes || 'Sem observações'}`,
    `ID Registo Supabase: ${idTexto}`,
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; color: #0f172a; max-width: 600px; line-height: 1.5;">
      <h2 style="color: #065f46; margin-bottom: 12px;">Nova Pré-Inscrição • Dia Aberto AJAVP</h2>
      <p style="margin: 0 0 16px;">Foi submetida uma nova pré-inscrição através do portal público:</p>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 6px 8px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Jovem Atleta</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtmlText(dados.nomeJovem)}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Ano de Nascimento</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${dados.anoNascimento}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Modalidade</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtmlText(modalidadeLabel)}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Elegibilidade JIF</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtmlText(elegibilidadeLabel)}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Encarregado</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtmlText(dados.nomeEncarregado)}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Contacto</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtmlText(dados.contacto)}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Observações</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtmlText(dados.observacoes || 'Sem observações')}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: bold;">ID Supabase</td><td style="padding: 6px 8px;">${escapeHtmlText(idTexto)}</td></tr>
      </table>
    </div>
  `.trim();

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    const remetente = process.env.SMTP_FROM || `"AJAVP • Site Público" <${user}>`;

    await transporter.sendMail({
      from: remetente,
      to: destino,
      subject,
      text,
      html,
    });

    return { sent: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erro desconhecido ao enviar email.';
    console.error('Erro ao enviar email de pré-inscrição Dia Aberto:', err);
    return { sent: false, error: message };
  }
}
