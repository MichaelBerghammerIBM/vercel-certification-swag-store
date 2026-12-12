import { getPromotion, type Promotion } from "@/lib/api/promotions";

// A failing promotions API must not break the page, so the banner just disappears.
async function loadPromotion(): Promise<Promotion | null> {
  try {
    const promotion = await getPromotion();
    return promotion.active ? promotion : null;
  } catch {
    return null;
  }
}

export async function PromoBanner() {
  const promotion = await loadPromotion();
  if (!promotion) return null;

  const { title, description, discountPercent, code } = promotion;

  return (
    <BannerShell>
      {discountPercent > 0 ? (
        <span className="cds--type-label-01 shrink-0 bg-(--cds-background-inverse) px-2 py-1 text-(color:--cds-text-inverse)">
          {discountPercent}% off
        </span>
      ) : null}
      <p className="cds--type-productive-heading-02 shrink-0">{title}</p>
      <p className="cds--type-body-compact-01 min-w-0 truncate text-(color:--cds-text-secondary)">
        {description}
      </p>
      {code !== "AUTO" ? (
        <p className="cds--type-body-compact-01 shrink-0">
          Code <code className="font-semibold">{code}</code>
        </p>
      ) : null}
    </BannerShell>
  );
}

// Positioned absolutely in the space .app-main reserves (see .promo-banner), The background matches the fallback strip, only the content fades in.
function BannerShell({ children }: { children?: React.ReactNode }) {
  return (
    <section
      aria-label="Promotion"
      className="promo-banner absolute inset-x-0 top-(--header-height) h-(--banner-height) overflow-hidden bg-(--cds-layer-accent-01) text-(color:--cds-text-primary) border-b border-(color:--cds-border-subtle)"
    >
      <div className="promo-banner-content mx-auto flex h-full max-w-396 items-center gap-x-4 px-8">
        {children}
      </div>
    </section>
  );
}

// Same box as the banner, so the reserved space is already filled while the promo streams in.
export function PromoBannerFallback() {
  return (
    <section
      aria-hidden="true"
      className="absolute inset-x-0 top-(--header-height) h-(--banner-height) bg-(--cds-layer-accent-01) border-b border-(color:--cds-border-subtle)"
    />
  );
}
