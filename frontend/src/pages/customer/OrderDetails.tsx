import { Link, useNavigate, useParams } from 'react-router-dom';
import { FileUp, XCircle, Truck, Package, CheckCircle, Clock, FileText } from 'lucide-react';
import { PageIntro } from '../../components/common/PageIntro';
import { useStore } from '../../context/StoreContext';
import { OrderStatus } from '../../types';

export const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    getOrderById,
    getProductById,
    getPrescriptionByOrderId,
    cancelOrder,
    setSelectedOrderId,
  } = useStore();

  const order = getOrderById(id as string);
  const prescription = order ? getPrescriptionByOrderId(order.id) : undefined;

  if (!order) {
    return (
      <div className="page-shell pb-6">
        <PageIntro
          eyebrow="Order Details"
          title="Order not found."
          description="Select an order from My Orders to review its details."
          actions={<Link to="/my-orders" className="button-primary">Back to Orders</Link>}
        />
      </div>
    );
  }

  const canCancel = !['Paid', 'Packed', 'Shipped', 'Delivered', 'Cancelled'].includes(order.status);
  const canPay = order.status === 'Approved' || order.status === 'Awaiting Payment';
  const needsPrescription = order.status === 'Pending Prescription' || (!prescription && order.status !== 'Awaiting Payment');

  const getStepLevel = (status: OrderStatus) => {
    if (['Cancelled', 'Rejected'].includes(status)) return -1;
    if (['Draft', 'Pending Prescription', 'Pending Approval', 'Awaiting Payment'].includes(status)) return 0;
    if (status === 'Paid' || status === 'Approved') return 1;
    if (status === 'Packed') return 2;
    if (status === 'Shipped') return 3;
    if (status === 'Delivered') return 4;
    return 0;
  };

  const stepIndex = getStepLevel(order.status);
  
  const steps = [
    { label: 'Confirmed', icon: Clock, level: 0 },
    { label: 'Processing', icon: Package, level: 1 },
    { label: 'Packed', icon: Package, level: 2 },
    { label: 'Shipped', icon: Truck, level: 3 },
    { label: 'Delivered', icon: CheckCircle, level: 4 }
  ];

  return (
    <div className="page-shell pb-6">
      <PageIntro
        eyebrow="Order Details"
        title={order.orderNumber}
        description="Review your order timeline, invoice, and tracking details."
      />

      <section className="section-wrap mt-8">
        
        {/* Tracking Timeline Component */}
        <div className="story-card mb-6 p-6 md:p-8 bg-gradient-to-br from-white to-[var(--bg-soft)] overflow-x-auto text-center">
          <h3 className="font-bold text-[var(--text)] text-left mb-6 text-xl">Track Package</h3>
          
          {stepIndex === -1 ? (
            <div className="rounded-2xl bg-red-50 p-6 border border-red-100 flex items-center gap-3 text-red-700 font-bold">
               <XCircle /> Order has been {order.status}
            </div>
          ) : (
            <div className="flex items-center min-w-[600px] justify-between relative px-4">
              {/* Progress Line */}
              <div className="absolute top-1/2 left-10 right-10 h-1 bg-[var(--line)] -translate-y-1/2 rounded-full z-0 overflow-hidden">
                 <div 
                    className="h-full bg-[var(--brand)] transition-all duration-1000 ease-in-out"
                    style={{ width: `${(stepIndex / (steps.length - 1)) * 100}%` }}
                 ></div>
              </div>
              
              {/* Steps Node */}
              {steps.map((step, index) => {
                const isPassed = stepIndex >= step.level;
                const isActive = stepIndex === step.level;
                const Icon = step.icon;
                return (
                  <div key={step.label} className="relative z-10 flex flex-col items-center gap-2">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center border-[3px] transition-colors duration-500 bg-white
                        ${isPassed ? 'border-[var(--brand)] text-[var(--brand)]' : 'border-[var(--line)] text-gray-300'}
                        ${isActive ? 'shadow-[0_0_0_6px_rgba(31,107,82,0.1)]' : ''}
                      `}>
                      <Icon size={20} />
                    </div>
                    <span className={`text-sm font-semibold ${isPassed ? 'text-[var(--brand-strong)]' : 'text-gray-400'}`}>
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* Premium Tracking Timeline Log */}
          {stepIndex >= 0 && (
            <div className="mt-12 text-left">
              <h4 className="font-bold text-[var(--text)] mb-8 text-xl">Tracking History</h4>
              <div className="relative border-l-[3px] border-[var(--brand)]/10 ml-3 md:ml-4 space-y-8 pb-4">
                
                {order.deliveredAt && (
                  <div className="relative pl-6 md:pl-8 fade-up">
                    <div className="absolute -left-[10px] top-1 w-4 h-4 rounded-full bg-[var(--brand)] shadow-[0_0_0_6px_rgba(31,107,82,0.1)]"></div>
                    <p className="text-base font-bold text-[var(--text)]">Delivered</p>
                    <p className="text-xs font-semibold text-[var(--text-muted)] mt-1">{new Date(order.deliveredAt).toLocaleString()}</p>
                    <p className="text-sm text-[var(--text-muted)] mt-2">Package handed over to resident.</p>
                  </div>
                )}

                {order.status === 'Shipped' && (
                  <div className="relative pl-6 md:pl-8 fade-up">
                    <div className="absolute -left-[10px] top-1 w-4 h-4 rounded-full bg-[var(--brand)] shadow-[0_0_0_6px_rgba(31,107,82,0.2)] animate-pulse"></div>
                    <p className="text-base font-bold text-[var(--text)]">Out for Delivery / In Transit</p>
                    <p className="text-xs font-semibold text-[var(--brand-strong)] mt-1">Pending delivery update</p>
                    <p className="text-sm text-[var(--text-muted)] mt-2">Your package is moving through the logistics network.</p>
                  </div>
                )}

                {order.shippedAt && (
                  <div className="relative pl-6 md:pl-8 fade-up">
                    <div className={`absolute -left-[10px] top-1 w-4 h-4 rounded-full ${order.deliveredAt ? 'bg-[var(--brand)]' : 'bg-gray-300'}`}></div>
                    <p className="text-base font-bold text-[var(--text)]">Shipped via {order.courierName}</p>
                    <p className="text-xs font-semibold text-[var(--text-muted)] mt-1">{new Date(order.shippedAt).toLocaleString()}</p>
                    {order.trackingNumber && (
                      <div className="mt-4 p-4 bg-white rounded-2xl border border-[var(--line)] inline-block min-w-[280px]">
                        <p className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-1">Tracking AWB</p>
                        <p className="font-bold text-lg text-[var(--brand-strong)]">{order.trackingNumber}</p>
                        <a 
                          href={`https://www.google.com/search?q=${order.courierName}+tracking+${order.trackingNumber}`} 
                          target="_blank" 
                          rel="noreferrer"
                          className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[var(--brand)] hover:underline"
                        >
                          Track on Courier Website &rarr;
                        </a>
                      </div>
                    )}
                  </div>
                )}

                {stepIndex >= 2 && (
                  <div className="relative pl-6 md:pl-8 fade-up">
                    <div className={`absolute -left-[10px] top-1 w-4 h-4 rounded-full ${order.shippedAt ? 'bg-[var(--brand)]' : 'bg-gray-300'}`}></div>
                    <p className="text-base font-bold text-[var(--text)]">Order Packed</p>
                    <p className="text-sm text-[var(--text-muted)] mt-1">Shipment packed and awaiting courier pickup.</p>
                  </div>
                )}

                {stepIndex >= 1 && (
                  <div className="relative pl-6 md:pl-8 fade-up">
                    <div className={`absolute -left-[10px] top-1 w-4 h-4 rounded-full ${stepIndex >= 2 ? 'bg-[var(--brand)]' : 'bg-gray-300'}`}></div>
                    <p className="text-base font-bold text-[var(--text)]">Order Verified & Processing</p>
                    <p className="text-xs font-semibold text-[var(--text-muted)] mt-1">{new Date(order.updatedAt).toLocaleString()}</p>
                    <p className="text-sm text-[var(--text-muted)] mt-1">Your order has been verified and is being processed.</p>
                  </div>
                )}

                <div className="relative pl-6 md:pl-8 fade-up">
                  <div className="absolute -left-[10px] top-1 w-4 h-4 rounded-full bg-[var(--brand)]"></div>
                  <p className="text-base font-bold text-[var(--text)]">Order Placed</p>
                  <p className="text-xs font-semibold text-[var(--text-muted)] mt-1">{new Date(order.createdAt).toLocaleString()}</p>
                  <p className="text-sm text-[var(--text-muted)] mt-1">We received your order.</p>
                </div>

              </div>
            </div>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="story-card p-6">
            <h3 className="font-bold text-xl mb-4 text-[var(--text)]">Items Ordered</h3>
            <div className="grid gap-3">
              {order.items.map((item) => {
                const product = getProductById(item.productId);
                return (
                  <div key={item.productId} className="flex justify-between rounded-[20px] border border-[var(--line)] bg-white/70 p-4 items-center">
                    <div>
                      <p className="font-bold text-[var(--text)]">{product?.name ?? `Product #${item.productId}`}</p>
                      <p className="text-sm text-[var(--text-muted)] mt-1">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-bold text-[var(--brand-strong)]">₹{item.unitPrice * item.quantity}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <aside className="story-card p-6 flex flex-col justify-between">
            <div>
              <div className="rounded-[24px] bg-[var(--bg-soft)] p-5">
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-[var(--text-muted)]">Order Summary</p>
                <div className="mt-4 space-y-2 text-sm">
                   <div className="flex justify-between"><span className="text-[var(--text-muted)]">Subtotal</span><span className="font-medium">₹{order.subtotal}</span></div>
                   {order.discountRate > 0 && <div className="flex justify-between text-green-600"><span>Discount</span><span>-{(order.discountRate * 100).toFixed(0)}%</span></div>}
                   <div className="flex justify-between border-t border-[var(--line)] pt-2 mt-2"><span className="font-bold text-[var(--text)]">Total</span><span className="font-black text-xl text-[var(--brand-strong)]">₹{order.total}</span></div>
                </div>
                <p className="mt-3 text-xs leading-5 text-[var(--text-muted)]">Delivery to: {order.address}</p>
              </div>

              <div className="mt-5 grid gap-3">
                <Link to={`/orders/${order.id}/invoice`} className="button-secondary w-full">
                  <FileText size={16} /> View Invoice
                </Link>

                {needsPrescription ? (
                  <button type="button" onClick={() => { setSelectedOrderId(order.id); navigate(`/orders/${order.id}/upload-prescription`); }} className="button-primary w-full">
                    <FileUp size={16} /> Upload Prescription
                  </button>
                ) : null}

                {canPay ? (
                  <button type="button" onClick={() => { setSelectedOrderId(order.id); navigate('/payment'); }} className="button-primary w-full">
                    Proceed to Payment
                  </button>
                ) : null}

                {canCancel ? (
                  <button type="button" onClick={() => cancelOrder(order.id)} className="button-secondary w-full border-red-200 text-red-600 hover:bg-red-50">
                    <XCircle size={16} /> Cancel Order
                  </button>
                ) : null}
              </div>
            </div>

            <div className="mt-5 rounded-[20px] bg-blue-50/50 border border-blue-100 p-4 text-xs leading-6 text-blue-800">
              {prescription ? <p>Prescription status: <strong>{prescription.status}</strong></p> : 'No prescription currently uploaded.'}
              {order.status === 'Approved' ? ' Payment has been unlocked by admin.' : ''}
              {order.status === 'Pending Approval' ? ' Awaiting admin verification of limits or prescription.' : ''}
            </div>
          </aside>
        </div>

      </section>
    </div>
  );
};
