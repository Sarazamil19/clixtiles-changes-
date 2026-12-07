import { Plus, ShoppingBag } from 'lucide-react'
import { ImageWithFallback } from './figma/ImageWithFallback'
import { Price, SaleTag } from './Price'
import { img } from '../data/images'
import type { Product } from '../data/products'
import { useStore } from '../store'

export function ProductCard({ product, className = '', tall = false }: { product: Product; className?: string; tall?: boolean }) {
  const { go, addToBag } = useStore()
  const open = () => go({ page: 'product', id: product.id })

  return (
    <article className={`group flex flex-col ${className}`}>
      <div className="relative">
      <button onClick={open} className={`relative block w-full overflow-hidden rounded-2xl ${product.packshot ? 'bg-white' : 'bg-clix-orange-tint/40'} ${tall ? 'aspect-[4/5]' : 'aspect-[6/7] md:aspect-[17/20]'}`} aria-label={`View ${product.name}`}>
        <ImageWithFallback
          src={img(product.image)}
          alt={product.name}
          className={`h-full w-full transition duration-500 group-hover:scale-[1.03] ${product.packshot ? 'object-contain p-3 md:p-6' : 'object-cover'}`}
        />
        {product.badge && (
          <span className="absolute top-2.5 left-2.5 rounded-full bg-clix-base px-2.5 py-1 text-[11px] font-bold text-clix-purple md:top-4 md:left-4 md:bg-white md:px-3 md:py-1.5 md:text-xs">
            {product.badge}
          </span>
        )}
        <SaleTag product={product} className="absolute right-2.5 bottom-2.5 md:right-4 md:bottom-4" />
      </button>

      {/* Quick add — puts the set straight into the bag */}
      <button
        onClick={() => addToBag(product.id)}
        aria-label={`Add ${product.name} to bag`}
        className="absolute top-2 right-2 flex h-9 w-9 items-center justify-center rounded-full bg-clix-purple text-white shadow-[0_4px_12px_rgba(61,54,49,0.18)] transition hover:scale-105 hover:bg-clix-purple-dark md:top-4 md:right-4 md:h-11 md:w-11"
      >
        <span className="relative">
          <ShoppingBag size={17} strokeWidth={2.2} className="md:h-5 md:w-5" />
          <Plus size={11} strokeWidth={3.5} className="absolute -right-1.5 -bottom-1 rounded-full bg-clix-purple" />
        </span>
      </button>
      </div>

      <div className="mt-2.5 md:mt-3.5">
        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between md:gap-3">
          <h3 className="text-base font-bold tracking-tight md:text-[21px]">
            <button onClick={open} className="text-left">
              {product.name}
            </button>
          </h3>
          <span className="order-last md:order-none md:shrink-0">
            <Price product={product} />
          </span>
        </div>
        <p className="mt-0.5 text-xs text-clix-muted md:mt-1.5 md:text-[15px]">{product.meta}</p>
        <button onClick={open} className="mt-2 hidden text-sm font-bold text-clix-purple underline underline-offset-4 md:block">
          Discover set
        </button>
      </div>
    </article>
  )
}
