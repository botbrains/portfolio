export interface AssignmentVariant {
  key: string;
  weight: number;
  isControl: boolean;
}

export function experimentCookieName(experimentKey: string): string {
  return `exp_${experimentKey.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 48)}`;
}

export async function assignVariant(
  visitorId: string,
  experimentKey: string,
  variants: AssignmentVariant[],
): Promise<string> {
  const usable = variants.filter((variant) => variant.weight > 0);
  if (usable.length === 0) return "control";
  const control = usable.find((variant) => variant.isControl) ?? usable[0];
  const total = usable.reduce((sum, variant) => sum + variant.weight, 0);
  const bytes = new TextEncoder().encode(`${experimentKey}:${visitorId}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  const view = new DataView(digest);
  const bucket = (view.getUint32(0, false) / 0xffffffff) * total;
  let cursor = 0;
  for (const variant of usable) {
    cursor += variant.weight;
    if (bucket < cursor) return variant.key;
  }
  return control.key;
}

export function isVariantAllowed(
  variantKey: string | undefined | null,
  variants: AssignmentVariant[],
): boolean {
  return Boolean(variantKey && variants.some((variant) => variant.key === variantKey));
}
