import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

test("Dia Aberto Email: helper envia para geral@ajavp.pt com sanitização anti-XSS", () => {
  const helperContent = fs.readFileSync(
    path.resolve("lib/email/dia-aberto.ts"),
    "utf-8"
  );

  assert.ok(helperContent.includes("'geral@ajavp.pt'"), "Destino por omissão deve ser geral@ajavp.pt");
  assert.ok(helperContent.includes("escapeHtmlText("), "Deve sanitizar inputs do utilizador com escapeHtmlText");
  assert.ok(helperContent.includes("if (!pass)"), "Deve lidar graciosamente com ausência de SMTP_PASS");
  assert.ok(helperContent.includes("nodemailer.createTransport"), "Deve usar nodemailer via SMTP");
});

test("Dia Aberto API: /api/dia-aberto invoca enviarEmailPreInscricaoDiaAberto após RPC", () => {
  const routeContent = fs.readFileSync(
    path.resolve("app/api/dia-aberto/route.ts"),
    "utf-8"
  );

  assert.ok(routeContent.includes("enviarEmailPreInscricaoDiaAberto"));
  assert.ok(
    routeContent.indexOf("registar_pre_inscricao_dia_aberto") <
      routeContent.indexOf("enviarEmailPreInscricaoDiaAberto("),
    "Envio de email deve ocorrer apenas após o registo na RPC Supabase"
  );
});
