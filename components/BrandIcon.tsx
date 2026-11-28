import * as brands from "reicon-brands";
import type { BrandIconFn } from "reicon-brands";

// reicon-brands bersifat vanilla JS; ikon berupa fungsi yang bisa dirender
// sebagai string SVG (toSvg) sehingga aman dipakai di React Server Components.
const registry = brands as unknown as Record<string, unknown>;

/** Cari ikon brand dari reicon-brands berdasarkan nama (PascalCase). */
export function getBrandIcon(name?: string | null): BrandIconFn | undefined {
  if (!name) return undefined;
  const fn = registry[name];
  if (
    typeof fn === "function" &&
    typeof (fn as BrandIconFn).toSvg === "function"
  ) {
    return fn as BrandIconFn;
  }
  return undefined;
}

interface BrandIconProps {
  name?: string | null;
  size?: number | string;
  className?: string;
  color?: string;
  title?: string;
}

/** Render ikon brand reicon-brands sebagai SVG inline. */
export function BrandIcon({
  name,
  size = 24,
  className,
  color,
  title,
}: BrandIconProps) {
  const icon = getBrandIcon(name);
  if (!icon) return null;

  const svg = icon.toSvg(color ? { size, color } : { size });

  return (
    <span
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

/** Nama ikon brand reicon-brands untuk tiap platform repo. */
export function platformBrand(platform?: string | null): string {
  switch ((platform ?? "github").toLowerCase()) {
    case "gitlab":
      return "Gitlab";
    case "codeberg":
      return "Codeberg";
    case "github":
    default:
      return "Github";
  }
}
