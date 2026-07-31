import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Stethoscope } from 'lucide-react';
import { Product } from '../../types';

export const ProductCard = ({ product }: { product: Product }) => (
  <article className="product-card group h-full p-3 md:p-4">
    <div className="absolute right-3 top-3 md:right-4 md:top-4 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 md:px-3 md:py-1 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--brand-strong)] z-10">
      {product.medicineCode}
    </div>

    <div className="mb-3 md:mb-4 overflow-hidden rounded-[16px] md:rounded-[20px] bg-[linear-gradient(135deg,rgba(211,162,79,0.16),rgba(31,107,82,0.08))] p-3 md:p-4">
      <img
        src={product.image}
        alt={product.name}
        className="h-28 md:h-44 w-full rounded-[12px] md:rounded-[16px] object-cover transition duration-300 group-hover:scale-[1.04]"
        loading="lazy"
      />
    </div>

    <div className="space-y-3 md:space-y-4">
      <div className="flex items-center gap-2 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--text-muted)]">
        <span>{product.category}</span>
        <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
        <span>{product.bottleSize}</span>
      </div>

      <div>
        <h3 className="display-font text-base md:text-xl font-bold text-[var(--text)] line-clamp-2">{product.name}</h3>
        <p className="mt-1 md:mt-2 text-xs md:text-[13px] leading-5 md:leading-6 text-[var(--text-muted)] line-clamp-2">{product.description}</p>
      </div>

      <div className="flex flex-wrap gap-1.5 md:gap-2">
        <span className="pill">
          <ShieldCheck size={12} />
          Quality checked
        </span>
        {product.prescriptionRequired ? (
          <span className="pill text-[var(--brand-strong)]">
            <Stethoscope size={12} />
            Prescription needed
          </span>
        ) : (
          <span className="pill text-[var(--brand-strong)]">
            <Stethoscope size={12} />
            Open purchase
          </span>
        )}
      </div>

      <div className="flex items-end justify-between gap-3 border-t border-[var(--line)] pt-3 md:pt-4">
        <div>
          <p className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">Price</p>
          <p className="text-xl md:text-2xl font-black text-[var(--brand-strong)]">₹{product.price}</p>
        </div>
        <Link to={`/product/${product.id}`} className="button-primary text-xs md:text-sm !px-3 !py-2 md:!px-4 md:!py-3">
          View
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  </article>
);
