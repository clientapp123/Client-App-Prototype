import type { Merchant } from "@/lib/types";

function hexToRgb(hex: string) {
  const cleaned = hex.replace("#", "");
  const full =
    cleaned.length === 3
      ? cleaned
          .split("")
          .map((c) => c + c)
          .join("")
      : cleaned;
  const num = parseInt(full, 16);
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

function readableForeground(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.6 ? "#0d0d0d" : "#ffffff";
}

export function MerchantTheme({ merchant }: { merchant: Merchant }) {
  const fg = readableForeground(merchant.branding.brandColor);
  const css = `
    [data-merchant="${merchant.slug}"] {
      --brand: ${merchant.branding.brandColor};
      --brand-fg: ${fg};
    }
  `;
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}
