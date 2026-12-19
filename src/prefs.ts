import type { CompanyId, VariantId } from "./content";
import { getCompany, winnerVariant } from "./content";

const COMPANY_KEY = "interact-review:v2:company";
const VARIANT_PREFIX = "interact-review:v2:variant:";

export function readCompanyId(): CompanyId {
  try {
    const v = localStorage.getItem(COMPANY_KEY);
    if (v === "wizcommerce" || v === "interact-ai") return v;
  } catch {
    /* ignore */
  }
  return "interact-ai";
}

export function writeCompanyId(id: CompanyId) {
  try {
    localStorage.setItem(COMPANY_KEY, id);
  } catch {
    /* ignore */
  }
}

export function readVariant(companyId: CompanyId, slug: string): VariantId | null {
  try {
    const v = localStorage.getItem(`${VARIANT_PREFIX}${companyId}:${slug}`);
    if (v === "v1" || v === "v2" || v === "v3" || v === "v4") return v;
  } catch {
    /* ignore */
  }
  return null;
}

export function writeVariant(companyId: CompanyId, slug: string, variantId: VariantId) {
  try {
    localStorage.setItem(`${VARIANT_PREFIX}${companyId}:${slug}`, variantId);
  } catch {
    /* ignore */
  }
}

export function resolveVariant(companyId: CompanyId, slug: string, fromHash?: string | null): VariantId {
  if (fromHash === "v1" || fromHash === "v2" || fromHash === "v3" || fromHash === "v4") return fromHash;
  return readVariant(companyId, slug) ?? winnerVariant(getCompany(companyId), slug);
}
