import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, BadgeCheck, ChevronLeft, ChevronRight, HeartPulse, ShoppingCart, ShieldCheck } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getProductById, addToCart } = useStore();
  const [activeImg, setActiveImg] = useState(0);

  const product = getProductById(id as string);

  if (!product) {
    return (
      <div className="page-shell pb-6">
        <section className="section-wrap pt-6 md:pt-8">
          <div className="story-card p-6 md:p-8">
            <h1 className="display-font text-2xl md:text-4xl font-bold text-[var(--text)]">Product not found</h1>
            <Link to="/products" className="button-primary mt-6 w-fit">
              Back to Products
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const allImages = [product.image, ...(product.gallery || [])].filter(Boolean);

  const handleAddToCart = () => {
    addToCart(product.id, 1);
    navigate('/cart');
  };

  return (
    <div className="page-shell pb-6">
      <section className="section-wrap pt-4 md:pt-8">
        <div className="mb-3 md:mb-4">
          <Link to="/products" className="inline-flex items-center gap-2 text-xs md:text-sm font-semibold text-[var(--text-muted)]">
            <ArrowLeft size={14} />
            Back to catalogue
          </Link>
        </div>

        <div className="flex flex-col gap-4 md:gap-6 max-w-3xl mx-auto">
          {/* Image Section with Gallery */}
          <div className="product-card p-3 md:p-6">
            <div className="overflow-hidden rounded-[16px] md:rounded-[28px] bg-[linear-gradient(135deg,rgba(211,162,79,0.18),rgba(31,107,82,0.08))] p-3 md:p-4 relative">
              <img 
                src={allImages[activeImg] || product.image} 
                alt={product.name} 
                className="h-[250px] md:h-[420px] w-full rounded-[12px] md:rounded-[24px] object-cover" 
              />
              {/* Arrows for gallery nav */}
              {allImages.length > 1 && (
                <>
                  <button 
                    onClick={() => setActiveImg(i => i > 0 ? i - 1 : allImages.length - 1)}
                    className="absolute left-5 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/80 backdrop-blur flex items-center justify-center shadow-lg"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button 
                    onClick={() => setActiveImg(i => i < allImages.length - 1 ? i + 1 : 0)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/80 backdrop-blur flex items-center justify-center shadow-lg"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>
            {/* Thumbnail dots */}
            {allImages.length > 1 && (
              <div className="flex gap-2 justify-center mt-3">
                {allImages.map((img, i) => (
                  <button 
                    key={i} 
                    onClick={() => setActiveImg(i)}
                    className={`w-12 h-12 md:w-14 md:h-14 rounded-xl overflow-hidden border-2 transition ${activeImg === i ? 'border-[var(--brand)] shadow-md' : 'border-transparent opacity-60'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="story-card p-4 md:p-8">
            <div className="flex flex-wrap gap-2 md:gap-3">
              <span className="pill">{product.category}</span>
              <span className="pill">{product.bottleSize}</span>
              <span className="pill">{product.medicineCode}</span>
            </div>

            <h1 className="display-font mt-3 md:mt-5 text-2xl md:text-4xl lg:text-5xl font-bold text-[var(--text)]">{product.name}</h1>
            <p className="mt-2 md:mt-4 text-xs md:text-sm leading-6 md:leading-7 text-[var(--text-muted)] whitespace-pre-line">{product.description}</p>

            <div className="mt-4 md:mt-6 grid gap-3 md:gap-4 grid-cols-3">
              <div className="rounded-[16px] md:rounded-[24px] bg-[var(--bg-soft)] p-3 md:p-4">
                <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">Price</p>
                <p className="mt-1 md:mt-2 text-xl md:text-3xl font-black text-[var(--brand-strong)]">₹{product.price}</p>
              </div>
              <div className="rounded-[16px] md:rounded-[24px] bg-[var(--bg-soft)] p-3 md:p-4">
                <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">Stock</p>
                <p className="mt-1 md:mt-2 text-xl md:text-3xl font-black text-[var(--brand-strong)]">{product.stock}</p>
              </div>
              <div className="rounded-[16px] md:rounded-[24px] bg-[var(--bg-soft)] p-3 md:p-4">
                <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">Prescription</p>
                <p className="mt-1 md:mt-2 text-sm md:text-lg font-black text-[var(--brand-strong)]">
                  {product.prescriptionRequired ? 'Required' : 'Not Req.'}
                </p>
              </div>
            </div>

            <div className="mt-4 md:mt-6 grid gap-2 md:gap-3">
              <div className="flex items-center gap-3 rounded-[14px] md:rounded-[20px] border border-[var(--line)] bg-white/70 p-3 md:p-4">
                <ShieldCheck size={16} className="text-[var(--brand-strong)] shrink-0" />
                <p className="text-xs md:text-sm text-[var(--text)]">Quality checked and verified product presentation.</p>
              </div>
              <div className="flex items-center gap-3 rounded-[14px] md:rounded-[20px] border border-[var(--line)] bg-white/70 p-3 md:p-4">
                <BadgeCheck size={16} className="text-[var(--brand-strong)] shrink-0" />
                <p className="text-xs md:text-sm text-[var(--text)]">Suitable for catalogue browsing and repeat ordering.</p>
              </div>
              <div className="flex items-center gap-3 rounded-[14px] md:rounded-[20px] border border-[var(--line)] bg-white/70 p-3 md:p-4">
                <HeartPulse size={16} className="text-[var(--brand-strong)] shrink-0" />
                <p className="text-xs md:text-sm text-[var(--text)]">Prescription items move into admin approval workflow automatically.</p>
              </div>
            </div>

            <div className="mt-5 md:mt-8 flex flex-col md:flex-row gap-3">
              <button type="button" onClick={handleAddToCart} className="button-primary w-full md:w-auto">
                <ShoppingCart size={16} />
                Add to Cart
              </button>
              <Link to="/products" className="button-secondary w-full md:w-auto text-center">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
