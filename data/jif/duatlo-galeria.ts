import type { GalleryPhoto } from "@/data/institucional";

const DUATLO_PHOTO_COUNT = 140;

/**
 * Registo fotográfico completo da 1.ª Prova de Duatlo dos XL JIF (05/12/2026 • Bagunte),
 * otimizado em formato WebP em public/assets/images/duatlo/.
 */
export const DUATLO_GALLERY_PHOTOS: GalleryPhoto[] = Array.from(
  { length: DUATLO_PHOTO_COUNT },
  (_, index) => {
    const num = String(index + 1).padStart(3, "0");
    return {
      id: `duatlo-2026-${num}`,
      src: `/assets/images/duatlo/duatlo-2026-${num}.webp`,
      title: `🚴 1.ª Prova de Duatlo XL JIF em Bagunte — Registo #${index + 1}`,
      badge: "Duatlo • Bagunte",
      category: "duatlo",
      objectPosition: "center 30%",
    };
  }
);
