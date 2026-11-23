/** Local public assets used by mock API fixtures (must exist under /public). */

export const MOCK_PLACEHOLDER_IMAGE = "/images/coursePlaceHolder.webp";

export const MOCK_BRANCH_IMAGES = [
  "/images/tehran-north.png",
  "/images/shiraz-uni.png",
  "/images/landing-desc.webp",
  "/images/medical-science.png",
] as const;

export const MOCK_FLAG_IMAGES = {
  IR: "/images/countries/Iran.svg",
  TR: "/images/countries/Turkey.svg",
  AE: "/images/countries/UAE.svg",
  DE: "/images/countries/germany.svg",
  EG: "/images/countries/egypt.svg",
  IQ: "/images/countries/egypt.svg",
  AF: "/images/countries/Iran.svg",
} as const;

export const MOCK_LOGO = "/images/azadLogo.svg";

/** Prefer a real src; fall back when empty/invalid. */
export const safeImageSrc = (
  src?: string | null,
  fallback: string = MOCK_PLACEHOLDER_IMAGE
): string => {
  if (!src || src === "null" || src === "undefined") {
    return fallback;
  }
  return src;
};
