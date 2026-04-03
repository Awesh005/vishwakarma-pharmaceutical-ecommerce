import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Stethoscope } from 'lucide-react';
import { Product } from '../../types';

export const ProductCard = ({ product }: { product: Product }) => (
  <article className="product-card group h-full p-4 md:p-5">
    <div className="absolute right-4 top-4 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--brand-strong)]">
      {product.medicineCode}
    </div>

    <div className="mb-5 overflow-hidden rounded-[24px] bg-[linear-gradient(135deg,rgba(211,162,79,0.16),rgba(31,107,82,0.08))] p-4">
      <img
        src={product.image}
        alt={product.name}
        className="h-52 w-full rounded-[20px] object-cover transition duration-300 group-hover:scale-[1.04]"
      />
    </div>

    <div className="space-y-4">
      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--text-muted)]">
        <span>{product.category}</span>
        <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
        <span>{product.bottleSize}</span>
      </div>

      <div>
        <h3 className="display-font text-2xl font-bold text-[var(--text)]">{product.name}</h3>
        <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">{product.description}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        <span className="pill">
          <ShieldCheck size={14} />
          Quality checked
        </span>
        {product.prescriptionRequired ? (
          <span className="pill text-[var(--brand-strong)]">
            <Stethoscope size={14} />
            Prescription needed
          </span>
        ) : (
          <span className="pill text-[var(--brand-strong)]">
            <Stethoscope size={14} />
            Open purchase
          </span>
        )}
      </div>

      <div className="flex items-end justify-between gap-4 border-t border-[var(--line)] pt-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)]">Price</p>
          <p className="text-2xl font-black text-[var(--brand-strong)]">₹{product.price}</p>
        </div>
        <Link to={`/product/${product.id}`} className="button-primary text-sm">
          View Details
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  </article>
);
