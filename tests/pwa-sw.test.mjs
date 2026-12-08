import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

test("Service Worker: ignora payloads RSC e não inclui entradas duplicadas no precache", () => {
  const sw = fs.readFileSync(path.join(ROOT, "public", "sw.js"), "utf-8");

  assert.ok(sw.includes("url.searchParams.has('_rsc')"), "sw.js deve ignorar requests ?_rsc=");
  assert.ok(sw.includes("request.headers.get('RSC') === '1'"), "sw.js deve ignorar header RSC: 1");
  assert.ok(sw.includes("/_next/data/"), "sw.js deve ignorar /_next/data/");
  assert.ok(!sw.includes("'/manifest.json'"), "sw.js não deve referenciar manifest.json removido");
  assert.ok(!sw.includes("'/assets/images/logo.png'"), "sw.js não deve duplicar logo.png no precache");
});

test("PWA & Cookies: registo único do SW, sincronização SPA e fila de banners", () => {
  const pwaJs = fs.readFileSync(path.join(ROOT, "public", "assets", "js", "pwa.js"), "utf-8");
  const pwaManager = fs.readFileSync(path.join(ROOT, "components", "layout", "PwaManager.tsx"), "utf-8");
  const cookieBanner = fs.readFileSync(path.join(ROOT, "components", "privacy", "CookieConsentBanner.tsx"), "utf-8");

  assert.ok(pwaJs.includes("getRegistration()"), "pwa.js deve reutilizar registo existente do SW");
  assert.ok(pwaJs.includes("ajavp:route-change"), "pwa.js deve re-sincronizar UI em navegações SPA");
  assert.ok(pwaJs.includes("ajavp:cookie-banner-closed"), "pwa.js deve coordenar banner PWA após cookies");

  assert.ok(pwaManager.includes("usePathname"), "PwaManager.tsx deve observar alterações de rota");
  assert.ok(pwaManager.includes("ajavp:route-change"), "PwaManager.tsx deve emitir ajavp:route-change");

  assert.ok(cookieBanner.includes("cookieBannerOpen"), "CookieConsentBanner deve sinalizar estado aberto");
  assert.ok(cookieBanner.includes("ajavp:cookie-banner-closed"), "CookieConsentBanner deve emitir evento ao fechar");
});

test("AgendaMatchCenter: contagem decrescente isolada em MatchCountdown", () => {
  const agenda = fs.readFileSync(path.join(ROOT, "components", "home", "AgendaMatchCenter.tsx"), "utf-8");
  const countdown = fs.readFileSync(path.join(ROOT, "components", "home", "MatchCountdown.tsx"), "utf-8");

  assert.ok(agenda.includes("<MatchCountdown"), "AgendaMatchCenter deve renderizar MatchCountdown");
  assert.ok(!agenda.includes("tempoRestante"), "AgendaMatchCenter não deve manter estado tempoRestante na raiz");
  assert.ok(countdown.includes("setInterval(atualizar, 1000)"), "MatchCountdown deve gerir o intervalo de 1s");
});
