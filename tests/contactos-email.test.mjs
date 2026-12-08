import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

test("Contactos API & Email: rota /api/contactos e helper nodemailer com proteções de segurança", () => {
  const emailHelper = fs.readFileSync(path.join(ROOT, "lib", "email", "contactos.ts"), "utf-8");
  const routeFile = fs.readFileSync(path.join(ROOT, "app", "api", "contactos", "route.ts"), "utf-8");
  const formFile = fs.readFileSync(path.join(ROOT, "components", "contactos", "ContactForm.tsx"), "utf-8");

  assert.ok(emailHelper.includes("escapeHtmlText"), "Helper de email deve sanitizar HTML");
  assert.ok(emailHelper.includes("EMAIL_GERAL"), "Helper de email deve enviar para EMAIL_GERAL");
  assert.ok(routeFile.includes("verificarRateLimitMemoria"), "Rota /api/contactos deve aplicar rate limit");
  assert.ok(routeFile.includes("website_url_hp"), "Rota /api/contactos deve verificar honeypot");
  assert.ok(formFile.includes('fetch("/api/contactos"'), "ContactForm deve submeter para /api/contactos");
  assert.ok(!formFile.includes("mailto:"), "ContactForm não deve depender de mailto:");
});

test("Modais Nativos & Meteorologia: ModalDialog e lib/weather.ts integrados", () => {
  const modalDialog = fs.readFileSync(path.join(ROOT, "components", "shared", "ModalDialog.tsx"), "utf-8");
  const weatherLib = fs.readFileSync(path.join(ROOT, "lib", "weather.ts"), "utf-8");
  const associacaoPage = fs.readFileSync(path.join(ROOT, "app", "associacao", "page.tsx"), "utf-8");

  assert.ok(modalDialog.includes("<dialog"), "ModalDialog deve usar <dialog> nativo");
  assert.ok(modalDialog.includes("showModal()"), "ModalDialog deve abrir via showModal()");
  assert.ok(weatherLib.includes("getVdpWeeklyForecast"), "lib/weather.ts deve exportar getVdpWeeklyForecast");
  assert.ok(associacaoPage.includes("supabasePublic"), "app/associacao/page.tsx deve usar supabasePublic");
});
