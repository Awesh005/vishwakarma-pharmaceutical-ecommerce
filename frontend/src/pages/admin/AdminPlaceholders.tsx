import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ImagePlus, X, Loader2 } from 'lucide-react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useStore } from '../../context/StoreContext';
import { uploadProductImage } from '../../firebase/storage';
import { BottleSize, Product, ProductCategory } from '../../types';

const categoryOptions: ProductCategory[] = [
  'Spagiric Medicine',
  'Dilution Medicine',
  'Compound Medicine',
  'Patient Medicine',
  'Special Medicines',
  'Tonics & Syrups',
];

const bottleSizes: BottleSize[] = ['15ml', '30ml', '60ml', '120ml', '250ml'];

const blankProduct: Omit<Product, 'id'> = {
  name: '',
  medicineCode: '',
  category: 'Spagiric Medicine',
  bottleSize: '30ml',
  price: 0,
  description: '',
  prescriptionRequired: false,
  stock: 0,
  image: '',
  gallery: [],
};

const ProductForm = ({
  value,
  onChange,
  onSubmit,
  submitLabel,
}: {
  value: Omit<Product, 'id'>;
  onChange: (value: Omit<Product, 'id'>) => void;
  onSubmit: () => void;
  submitLabel: string;
}) => {
  const [uploading, setUploading] = useState(false);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const currentCount = (value.image ? 1 : 0) + (value.gallery?.length || 0);
    if (currentCount + files.length > 5) {
      alert('You can only attach a maximum of 5 images per product.');
      return;
    }

    setUploading(true);
    try {
      const newUrls = await Promise.all(files.map((f: File) => uploadProductImage(f)));
      let newImage = value.image;
      let newGallery = value.gallery || [];
      
      if (!newImage) {
         newImage = newUrls[0];
         newGallery = [...newGallery, ...newUrls.slice(1)];
      } else {
         newGallery = [...newGallery, ...newUrls];
      }

      onChange({ ...value, image: newImage, gallery: newGallery });
    } catch (err) {
      console.error(err);
      alert('Failed to upload image(s). Ensure Storage is fully set up in Firebase.');
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (urlToRemove: string) => {
    if (value.image === urlToRemove) {
      const newGallery = value.gallery || [];
      const newImage = newGallery.length > 0 ? newGallery[0] : '';
      onChange({ ...value, image: newImage, gallery: newGallery.slice(1) });
    } else {
      const newGallery = (value.gallery || []).filter(url => url !== urlToRemove);
      onChange({ ...value, gallery: newGallery });
    }
  };

  const allImages = value.image ? [value.image, ...(value.gallery || [])] : [];

  return (
    <div className="grid gap-6">
      <div className="rounded-[24px] border border-[var(--line)] bg-[var(--bg-soft)] p-6">
         <h3 className="font-bold text-[var(--text)] mb-3">Product Images (Max 5)</h3>
         <div className="flex flex-wrap gap-4 items-center">
            {allImages.map((imgUrl, index) => (
               <div key={index} className="relative w-24 h-24 rounded-[16px] overflow-hidden border border-[var(--line-strong)] bg-white">
                 <img src={imgUrl} alt="product" className="w-full h-full object-cover" />
                 <button 
                   onClick={() => removeImage(imgUrl)}
                   className="absolute top-1 right-1 w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 shadow-md"
                 >
                   <X size={14} />
                 </button>
               </div>
            ))}
            {allImages.length < 5 && (
              <label className="w-24 h-24 rounded-[16px] border-2 border-dashed border-[var(--brand)]/40 bg-white flex flex-col items-center justify-center cursor-pointer hover:bg-[var(--line)]/30 transition-colors">
                 {uploading ? <Loader2 size={24} className="animate-spin text-[var(--brand)]" /> : <ImagePlus size={24} className="text-[var(--brand)]" />}
                 <span className="text-[10px] mt-1 font-bold text-[var(--brand)]">{uploading ? 'Uploading' : 'Add Photo'}</span>
                 <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploading} />
              </label>
            )}
         </div>
         {allImages.length === 0 && <p className="text-xs text-red-600 mt-2 font-semibold">Minimum 1 photo is required.</p>}
      </div>

      <input
        value={value.name}
        onChange={(event) => onChange({ ...value, name: event.target.value })}
        placeholder="Product name"
        className="rounded-[22px] border border-[var(--line)] bg-white px-4 py-3 text-sm text-black outline-none"
      />
      
      <div className="grid gap-4 md:grid-cols-2">
        <input
          value={value.medicineCode}
          onChange={(event) => onChange({ ...value, medicineCode: event.target.value })}
          placeholder="Medicine code"
          className="rounded-[22px] border border-[var(--line)] bg-white px-4 py-3 text-sm text-black outline-none"
        />
        <select
          value={value.category}
          onChange={(event) => onChange({ ...value, category: event.target.value as ProductCategory })}
          className="rounded-[22px] border border-[var(--line)] bg-white px-4 py-3 text-sm outline-none"
        >
          {categoryOptions.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <select
          value={value.bottleSize}
          onChange={(event) => onChange({ ...value, bottleSize: event.target.value as BottleSize })}
          className="rounded-[22px] border border-[var(--line)] bg-white px-4 py-3 text-sm outline-none"
        >
          {bottleSizes.map((size) => (
            <option key={size} value={size}>{size}</option>
          ))}
        </select>
        <input
          value={value.price === 0 ? '' : value.price}
          onChange={(event) => onChange({ ...value, price: event.target.value === '' ? 0 : Number(event.target.value) })}
          type="number"
          placeholder="Price (₹)"
          className="rounded-[22px] border border-[var(--line)] bg-white px-4 py-3 text-sm text-black outline-none"
        />
        <input
          value={value.stock === 0 ? '' : value.stock}
          onChange={(event) => onChange({ ...value, stock: event.target.value === '' ? 0 : Number(event.target.value) })}
          type="number"
          placeholder="Stock Count"
          className="rounded-[22px] border border-[var(--line)] bg-white px-4 py-3 text-sm text-black outline-none"
        />
      </div>

      <textarea
        value={value.description}
        onChange={(event) => onChange({ ...value, description: event.target.value })}
        rows={4}
        placeholder="Full description"
        className="rounded-[22px] border border-[var(--line)] bg-white px-4 py-3 text-sm text-black outline-none"
      />

      <label className="inline-flex items-center gap-3 text-sm font-semibold text-[var(--text)] bg-[var(--bg-soft)] p-4 rounded-[20px] w-fit">
        <input
          type="checkbox"
          checked={value.prescriptionRequired}
          onChange={(event) => onChange({ ...value, prescriptionRequired: event.target.checked })}
          className="w-5 h-5 rounded border-gray-300 text-[var(--brand)] focus:ring-[var(--brand)]"
        />
        Requires Doctor's Prescription
      </label>

      <button type="button" onClick={onSubmit} disabled={uploading || allImages.length === 0} className="button-primary w-full md:w-auto md:px-12 disabled:opacity-50 mt-2">
        {submitLabel}
      </button>
    </div>
  );
};

export const AdminProducts = () => {
  const { products, deleteProduct, updateProduct } = useStore();
  const [editingId, setEditingId] = useState<number | null>(null);
  const editingProduct = products.find((product) => product.id === editingId) ?? null;
  const [draft, setDraft] = useState<Omit<Product, 'id'>>(blankProduct);

  const startEdit = (product: Product) => {
    setEditingId(product.id);
    const { id: _id, ...rest } = product;
    setDraft(rest);
  };

  return (
    <AdminLayout
      title="Products"
      description="Edit or delete products from the live catalogue. Changes are reflected immediately in customer-facing product pages."
      actions={<Link to="/admin/add-product" className="button-primary">Add Product</Link>}
    >
      {editingProduct ? (
        <section className="story-card p-6">
          <h2 className="display-font text-3xl font-bold text-[var(--text)]">Edit Product</h2>
          <div className="mt-5">
            <ProductForm
              value={draft}
              onChange={setDraft}
              onSubmit={() => {
                updateProduct(editingProduct.id, draft);
                setEditingId(null);
                setDraft(blankProduct);
              }}
              submitLabel="Update Product"
            />
          </div>
        </section>
      ) : null}

      <section className="grid gap-4">
        {products.map((product) => (
          <article key={product.id} className="story-card p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">{product.category}</p>
                <h2 className="display-font mt-2 text-3xl font-bold text-[var(--text)]">{product.name}</h2>
                <p className="mt-2 text-sm text-[var(--text-muted)]">{product.medicineCode} · ₹{product.price} · Stock {product.stock}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button type="button" onClick={() => startEdit(product)} className="button-secondary">Edit</button>
                <button type="button" onClick={() => deleteProduct(product.id)} className="button-secondary">Delete</button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </AdminLayout>
  );
};

export const AdminAddProduct = () => {
  const { createProduct } = useStore();
  const [draft, setDraft] = useState<Omit<Product, 'id'>>(blankProduct);

  return (
    <AdminLayout
      title="Add Product"
      description="Create a new catalogue item with full local CRUD support."
    >
      <section className="story-card p-6 md:p-8">
        <ProductForm
          value={draft}
          onChange={setDraft}
          onSubmit={() => {
            createProduct(draft);
            setDraft(blankProduct);
          }}
          submitLabel="Create Product"
        />
      </section>
    </AdminLayout>
  );
};

export const AdminPayments = () => {
  const { payments, orders } = useStore();

  return (
    <AdminLayout
      title="Payments"
      description="Monitor recorded payments generated through the storefront payment flow."
    >
      <section className="grid gap-4">
        {payments.map((payment) => {
          const order = orders.find((item) => item.id === payment.orderId);
          return (
            <article key={payment.id} className="story-card p-6">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">{order?.orderNumber ?? `Order ${payment.orderId}`}</p>
              <h2 className="display-font mt-2 text-3xl font-bold text-[var(--text)]">₹{payment.amount}</h2>
              <p className="mt-2 text-sm text-[var(--text-muted)]">{payment.method} · {payment.status}</p>
            </article>
          );
        })}
      </section>
    </AdminLayout>
  );
};

export const AdminStock = () => {
  const { products, updateProduct, lowStockProducts } = useStore();
  const [restockMap, setRestockMap] = useState<Record<number, number>>({});

  return (
    <AdminLayout
      title="Stock"
      description="Adjust current stock levels and spot products that need attention."
    >
      <section className="story-card p-6">
        <h2 className="display-font text-3xl font-bold text-[var(--text)]">Low Stock Alerts</h2>
        <div className="mt-5 grid gap-3">
          {lowStockProducts.map((product) => (
            <div key={product.id} className="rounded-[20px] bg-[var(--bg-soft)] p-4 text-sm text-[var(--text)]">
              {product.name} is down to {product.stock} units.
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4">
        {products.map((product) => (
          <article key={product.id} className="story-card p-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="display-font text-3xl font-bold text-[var(--text)]">{product.name}</h2>
                <p className="mt-2 text-sm text-[var(--text-muted)]">Current stock: {product.stock}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <input
                  value={restockMap[product.id] ?? product.stock}
                  onChange={(event) => setRestockMap((current) => ({ ...current, [product.id]: Number(event.target.value) }))}
                  type="number"
                  className="rounded-full border border-[var(--line)] bg-white px-4 py-3 text-sm outline-none"
                />
                <button
                  type="button"
                  onClick={() => updateProduct(product.id, { ...product, stock: restockMap[product.id] ?? product.stock })}
                  className="button-secondary"
                >
                  Update Stock
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </AdminLayout>
  );
};

export const AdminCustomers = () => {
  const { customers, orders } = useStore();

  return (
    <AdminLayout
      title="Customers"
      description="Customer records are generated from signup/login and linked to order history."
    >
      <section className="grid gap-4 md:grid-cols-2">
        {customers.map((customer) => {
          const totalOrders = orders.filter((order) => order.customerId === customer.id).length;
          return (
            <article key={customer.id} className="story-card p-6">
              <h2 className="display-font text-3xl font-bold text-[var(--text)]">{customer.name}</h2>
              <p className="mt-2 text-sm text-[var(--text-muted)]">{customer.email}</p>
              <p className="mt-1 text-sm text-[var(--text-muted)]">{customer.phone || 'No phone on record'}</p>
              <p className="mt-4 text-sm font-semibold text-[var(--brand-strong)]">{totalOrders} order(s)</p>
            </article>
          );
        })}
      </section>
    </AdminLayout>
  );
};

export const AdminReports = () => {
  const { orders, products, payments } = useStore();

  const report = useMemo(() => {
    const revenue = payments.filter((payment) => payment.status === 'Paid').reduce((sum, payment) => sum + payment.amount, 0);
    const inventoryUnits = products.reduce((sum, product) => sum + product.stock, 0);
    return { revenue, inventoryUnits, totalOrders: orders.length };
  }, [orders, payments, products]);

  return (
    <AdminLayout
      title="Reports"
      description="Simple reporting generated from live catalogue, order, and payment data."
    >
      <section className="grid gap-4 md:grid-cols-3">
        <article className="story-card p-6">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">Revenue</p>
          <p className="mt-2 text-4xl font-black text-[var(--brand-strong)]">₹{report.revenue}</p>
        </article>
        <article className="story-card p-6">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">Orders</p>
          <p className="mt-2 text-4xl font-black text-[var(--brand-strong)]">{report.totalOrders}</p>
        </article>
        <article className="story-card p-6">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">Inventory Units</p>
          <p className="mt-2 text-4xl font-black text-[var(--brand-strong)]">{report.inventoryUnits}</p>
        </article>
      </section>
    </AdminLayout>
  );
};
