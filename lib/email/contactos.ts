import nodemailer from 'nodemailer';
import { escapeHtmlText } from '@/lib/security';
import { EMAIL_GERAL } from '@/lib/site';

export interface ContactoEmailPayload {
  nome: string;
  telefone: string;
  email: string;
  modalidade: string;
  mensagem: string;
}

export interface ContactoEmailResult {
  sent: boolean;
  skipped?: boolean;
  error?: string;
}

/**
 * Envia mensagem do formulário de contactos do site público para geral@ajavp.pt.
 * Nunca lança exceção em caso de falha SMTP.
 */
export async function enviarEmailContacto(
  dados: ContactoEmailPayload
): Promise<ContactoEmailResult> {
  const user = process.env.SMTP_USER || EMAIL_GERAL;
  const pass = process.env.SMTP_PASS || '';
  const destino = process.env.CONTACTOS_NOTIFY_EMAIL || EMAIL_GERAL;

  if (!pass) {
    console.warn('SMTP_PASS não configurada; email de contacto ignorado.');
    return { sent: false, skipped: true };
  }

  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT) || 465;

  const subject = `[AJAVP • Contacto Site] ${dados.nome} (${dados.modalidade})`;
  const mensagemTexto = dados.mensagem || 'Sem observações adicionais.';

  const text = [
    'Nova mensagem recebida através do formulário de contactos do site AJAVP:',
    '',
    `Nome: ${dados.nome}`,
    `Telefone: ${dados.telefone}`,
    `Email: ${dados.email}`,
    `Modalidade: ${dados.modalidade}`,
    `Mensagem:\n${mensagemTexto}`,
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; color: #0f172a; max-width: 600px; line-height: 1.5;">
      <h2 style="color: #065f46; margin-bottom: 12px;">Novo Contacto • Portal AJAVP</h2>
      <p style="margin: 0 0 16px;">Foi enviada uma nova mensagem através da página de contactos:</p>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 6px 8px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Nome</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtmlText(dados.nome)}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Telefone</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtmlText(dados.telefone)}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Email</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtmlText(dados.email)}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Modalidade</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtmlText(dados.modalidade)}</td></tr>
        <tr><td style="padding: 6px 8px; font-weight: bold; vertical-align: top;">Mensagem</td><td style="padding: 6px 8px; white-space: pre-line;">${escapeHtmlText(mensagemTexto)}</td></tr>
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
      replyTo: dados.email,
      subject,
      text,
      html,
    });

    return { sent: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Erro desconhecido ao enviar email.';
    console.error('Erro ao enviar email de contacto:', err);
    return { sent: false, error: message };
  }
}
