import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

test("Galeria Duatlo: 140 fotografias WebP existem e não há ficheiros brutos por comprimir", () => {
  const dir = path.resolve("public/assets/images/duatlo");
  const files = fs.readdirSync(dir);

  const webps = files.filter((f) => /^duatlo-2026-\d{3}\.webp$/.test(f));
  const raw = files.filter((f) => /\.(jpe?g|png)$/i.test(f));

  assert.equal(webps.length, 140, "Devem existir exatamente 140 ficheiros WebP do Duatlo");
  assert.equal(raw.length, 0, "Não devem permanecer ficheiros .jpg/.jpeg/.png brutos");

  for (let i = 1; i <= 140; i++) {
    const expected = `duatlo-2026-${String(i).padStart(3, "0")}.webp`;
    assert.ok(webps.includes(expected), `Falta o ficheiro ${expected}`);
  }
});

test("Galeria Duatlo: institucional.ts e MediaGallery.tsx integram categoria duatlo e paginação", () => {
  const inst = fs.readFileSync(path.resolve("data/institucional.ts"), "utf-8");
  assert.ok(inst.includes("DUATLO_GALLERY_PHOTOS"));
  assert.ok(inst.includes('"duatlo"'));

  const gallery = fs.readFileSync(
    path.resolve("components/multimedia/MediaGallery.tsx"),
    "utf-8"
  );
  assert.ok(gallery.includes('{ id: "duatlo"'));
  assert.ok(gallery.includes("PAGE_SIZE"));
  assert.ok(gallery.includes("visiblePhotos.map"));
  assert.ok(gallery.includes('get("categoria")'));

  const noticias = fs.readFileSync(
    path.resolve("components/home/NoticiasSection.tsx"),
    "utf-8"
  );
  assert.ok(noticias.includes("/multimedia?categoria=duatlo#galeria-fotos"));

  const multimediaPage = fs.readFileSync(
    path.resolve("app/multimedia/page.tsx"),
    "utf-8"
  );
  assert.ok(multimediaPage.includes('"duatlo"'), "VALID_CATEGORIES deve incluir duatlo");
  assert.ok(
    multimediaPage.includes("GALLERY_PHOTOS.filter"),
    "MultimediaPage deve fazer merge entre site_multimedia e GALLERY_PHOTOS sem descartar fotos estáticas"
  );
});
