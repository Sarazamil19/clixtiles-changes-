import { formatPrice, savingOf, type Product } from '../data/products'

/** Sale price + crossed-out original price (when the product is discounted). */
export function Price({ product, size = 'card' }: { product: Product; size?: 'card' | 'page' }) {
  const saving = savingOf(product)
  const page = size === 'page'

  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <span className={`font-bold ${saving ? 'text-clix-red' : page ? 'text-clix-purple' : 'text-clix-ink'} ${page ? 'text-[26px] md:text-[32px]' : 'text-base md:text-[21px]'}`}>
        {formatPrice(product.price)}
      </span>
      {saving > 0 && (
        <>
          <span className={`text-clix-muted line-through ${page ? 'text-lg md:text-xl' : 'text-xs md:text-[15px]'}`} aria-label={`was ${formatPrice(product.compareAt!)}`}>
            {formatPrice(product.compareAt!)}
          </span>
          {page && <span className="rounded-full bg-clix-red px-3 py-1 text-xs font-bold text-white md:text-[13px]">Save {formatPrice(saving)}</span>}
        </>
      )}
    </span>
  )
}

/** Small "Save JD X" tag for product images. */
export function SaleTag({ product, className = '' }: { product: Product; className?: string }) {
  const saving = savingOf(product)
  if (!saving) return null
  return <span className={`rounded-full bg-clix-red px-2.5 py-1 text-[11px] font-bold text-white md:px-3 md:py-1.5 md:text-xs ${className}`}>Save {formatPrice(saving)}</span>
}
