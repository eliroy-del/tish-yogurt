import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Minus,
  Plus,
  ShoppingBag,
  Smartphone,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {
  tishYogurtConfig,
  type IngredientTheme,
  type OrderProductId,
} from '../data/tishYogurtData';
import { BottleImage } from './BottleImage';

export interface CartItem {
  productId: OrderProductId;
  quantity: number;
}

type OrderStep = 'catalog' | 'checkout' | 'confirmed';
type PaymentMethod = 'momo' | 'card' | 'cod';
type MomoNetwork = 'MTN MoMo' | 'Telecel Cash' | 'AT Money';

interface ConfirmedReceipt {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  paymentSummary: string;
  items: Array<{
    name: string;
    quantity: number;
    unitPrice: number;
  }>;
  subtotal: number;
  deliveryFee: number;
  total: number;
}

interface OrderDrawerProps {
  isOpen: boolean;
  cart: CartItem[];
  onUpdateQuantity: (productId: OrderProductId, quantity: number) => void;
  onAddTrioPack: () => void;
  onClearCart: () => void;
  onClose: () => void;
}

function formatMoney(amount: number): string {
  return `${tishYogurtConfig.ordering.currencySymbol} ${amount.toFixed(2)}`;
}

export function OrderDrawer({
  isOpen,
  cart,
  onUpdateQuantity,
  onAddTrioPack,
  onClearCart,
  onClose,
}: OrderDrawerProps) {
  const { products, orderPack, ordering, contact } = tishYogurtConfig;
  const catalogItems = [...products, orderPack];

  const [step, setStep] = useState<OrderStep>('catalog');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryNote, setDeliveryNote] = useState('');

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('momo');
  const [momoNetwork, setMomoNetwork] = useState<MomoNetwork>('MTN MoMo');
  const [momoNumber, setMomoNumber] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');

  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [receipt, setReceipt] = useState<ConfirmedReceipt | null>(null);

  useEffect(() => {
    if (isOpen) {
      setError('');
      setIsProcessing(false);
      if (step === 'confirmed' && !receipt) {
        setStep('catalog');
      }
    }
  }, [isOpen, step, receipt]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const getQty = (id: OrderProductId): number => {
    return cart.find((item) => item.productId === id)?.quantity ?? 0;
  };

  const cartLines = cart
    .filter((item) => item.quantity > 0)
    .map((item) => {
      const product = catalogItems.find((p) => p.id === item.productId);
      return product ? { product, quantity: item.quantity } : null;
    })
    .filter((line): line is { product: (typeof catalogItems)[number]; quantity: number } => line !== null);

  const totalItems = cartLines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = cartLines.reduce(
    (sum, line) => sum + line.product.price * line.quantity,
    0
  );
  const deliveryFee =
    totalItems === 0 || subtotal >= ordering.freeDeliveryThreshold ? 0 : ordering.deliveryFee;
  const total = subtotal + deliveryFee;
  const amountToFreeDelivery = Math.max(0, ordering.freeDeliveryThreshold - subtotal);

  const handleCardNumberChange = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 16);
    const grouped = digits.replace(/(.{4})/g, '$1 ').trim();
    setCardNumber(grouped);
  };

  const handleCardExpiryChange = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) {
      setCardExpiry(`${digits.slice(0, 2)}/${digits.slice(2)}`);
    } else {
      setCardExpiry(digits);
    }
  };

  const handleCheckoutSubmit = (event: FormEvent) => {
    event.preventDefault();
    setError('');

    if (cartLines.length === 0) {
      setError('Your cart is empty. Add at least one bottle to place an order.');
      return;
    }

    const trimmedName = customerName.trim();
    const trimmedPhone = customerPhone.trim();
    const trimmedAddress = deliveryAddress.trim();

    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }

    if (trimmedPhone.replace(/\D/g, '').length < 9) {
      setError('Please enter a valid contact phone number.');
      return;
    }

    if (trimmedAddress.length < 5) {
      setError('Please enter your delivery address or neighborhood.');
      return;
    }

    let paymentSummary = 'Cash on Delivery';

    if (paymentMethod === 'momo') {
      const momoDigits = momoNumber.replace(/\D/g, '');
      if (momoDigits.length < 9) {
        setError('Please enter a valid Mobile Money wallet number.');
        return;
      }
      paymentSummary = `Paid via ${momoNetwork} (${momoNumber.trim()})`;
    } else if (paymentMethod === 'card') {
      const cardDigits = cardNumber.replace(/\D/g, '');
      if (cardDigits.length < 13) {
        setError('Please enter a valid card number.');
        return;
      }
      if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
        setError('Please enter a valid expiry date (MM/YY).');
        return;
      }
      if (cardCvc.replace(/\D/g, '').length < 3) {
        setError('Please enter a valid 3 or 4 digit CVC.');
        return;
      }
      paymentSummary = `Paid by Card ending in ${cardDigits.slice(-4)}`;
    }

    setIsProcessing(true);

    window.setTimeout(() => {
      const orderNum = `#${Math.floor(1000 + Math.random() * 9000)}`;
      setReceipt({
        orderNumber: orderNum,
        customerName: trimmedName,
        customerPhone: trimmedPhone,
        deliveryAddress: trimmedAddress,
        paymentSummary,
        items: cartLines.map((line) => ({
          name: line.product.name,
          quantity: line.quantity,
          unitPrice: line.product.price,
        })),
        subtotal,
        deliveryFee,
        total,
      });
      onClearCart();
      setIsProcessing(false);
      setStep('confirmed');
    }, 550);
  };

  const handleOrderMore = () => {
    setReceipt(null);
    setError('');
    setStep('catalog');
  };

  const handleDone = () => {
    setReceipt(null);
    setError('');
    setStep('catalog');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1B18]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex h-full w-full max-w-xl flex-col border-l border-[#DFDBD2] bg-[#FAF4EF] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#DFDBD2] bg-white px-5 py-4 sm:px-6 sm:py-5">
          <div>
            {step === 'checkout' ? (
              <button
                type="button"
                onClick={() => {
                  setError('');
                  setStep('catalog');
                }}
                className="mb-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#243E2D] transition-colors hover:text-[#19120E]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to the 3 Yogurts</span>
              </button>
            ) : (
              <p className="text-xs font-medium text-[#243E2D]">
                Tish Yogurt · Small-Batch Chilled Order
              </p>
            )}
            <h2
              id="order-drawer-title"
              className="font-serif text-xl font-normal text-[#231B16] sm:text-2xl"
            >
              {step === 'catalog' && 'Select Your Bottles'}
              {step === 'checkout' && 'Cart & Payment'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close order drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#DFDBD2] bg-white text-[#231B16] transition-colors hover:border-[#243E2D] hover:text-[#243E2D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243E2D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Step 1: The 3 Yogurts Catalog */}
        {step === 'catalog' && (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                <p className="text-xs text-[#5C4E46]">
                  350 ml bottles &amp; 12-bottle pack · Chilled small-batch delivery
                </p>
                <button
                  type="button"
                  onClick={onAddTrioPack}
                  className="text-xs font-medium text-[#243E2D] underline decoration-[#CFCAC0] underline-offset-4 transition-colors hover:decoration-[#243E2D] whitespace-nowrap shrink-0"
                >
                  + Add all 3 (Trio Pack)
                </button>
              </div>

              {catalogItems.map((product) => {
                const qty = getQty(product.id);
                return (
                  <div
                    key={product.id}
                    className="flex items-center gap-4 rounded-xl border border-[#DFDBD2] bg-white p-3.5 sm:p-4"
                  >
                    <div
                      className="flex h-24 w-24 shrink-0 items-center justify-center rounded-lg p-1.5 sm:h-28 sm:w-28"
                      style={{ backgroundColor: product.accentTint }}
                    >
                      <BottleImage
                        src={product.imageSrc}
                        alt={product.imageAlt}
                        label={product.name}
                        tintColor={product.accentTint}
                        className="h-full w-full object-contain mix-blend-multiply"
                        priority
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-serif text-lg font-normal text-[#231B16] leading-snug">
                            {product.name}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#5C4E46]">
                            {product.volume} · {product.textureProfile}
                          </p>
                        </div>
                        <span className="text-sm font-semibold tabular-nums text-[#231B16] whitespace-nowrap shrink-0">
                          {formatMoney(product.price)}
                        </span>
                      </div>

                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#4C4039]">
                        {product.shortDescription}
                      </p>

                      <div className="mt-3 flex items-center justify-between gap-3">
                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, 1)}
                            className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full bg-[#2B1F19] px-4 py-1.5 text-xs font-medium text-[#FAF6F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#19120E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B1F19]"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Add to Cart</span>
                          </button>
                        ) : (
                          <div className="inline-flex items-center rounded-full border border-[#DFDBD2] bg-[#FAF4EF]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, qty - 1)}
                              aria-label={`Decrease ${product.name} quantity`}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-l-full text-[#231B16] transition-colors hover:bg-[#EFE8DF]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[2rem] text-center text-xs font-semibold tabular-nums text-[#231B16]">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, qty + 1)}
                              aria-label={`Increase ${product.name} quantity`}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-r-full text-[#231B16] transition-colors hover:bg-[#EFE8DF]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}

                        {qty > 0 && (
                          <span className="text-xs font-medium tabular-nums text-[#243E2D]">
                            {formatMoney(product.price * qty)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Catalog Sticky Footer */}
            <div className="border-t border-[#DFDBD2] bg-white px-5 py-4 sm:px-6">
              <div className="mb-3 flex items-center justify-between text-xs text-[#5C4E46]">
                <span>
                  {totalItems === 0
                    ? 'Cart is empty'
                    : `${totalItems} ${totalItems === 1 ? 'item' : 'items'} selected`}
                </span>
                <span className="tabular-nums">
                  {totalItems > 0 && amountToFreeDelivery > 0
                    ? `Add ${formatMoney(amountToFreeDelivery)} more for free delivery`
                    : totalItems > 0
                      ? 'Qualifies for free chilled delivery'
                      : `Free chilled delivery from ${formatMoney(ordering.freeDeliveryThreshold)}`}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#5C4E46]">
                    Subtotal
                  </span>
                  <span className="font-serif text-xl font-medium tabular-nums text-[#231B16]">
                    {formatMoney(subtotal)}
                  </span>
                </div>

                <button
                  type="button"
                  disabled={totalItems === 0}
                  onClick={() => {
                    setError('');
                    setStep('checkout');
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#2B1F19] px-6 py-2.5 text-sm font-medium text-[#FAF6F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#19120E] disabled:cursor-not-allowed disabled:bg-[#CFCAC0] disabled:text-[#5C4E46]"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  <span>Proceed to Payment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </>
        )}

        {/* Step 2: Cart Review, Delivery & Payment */}
        {step === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="flex flex-1 flex-col overflow-hidden" noValidate>
            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-[#B91C1C]/30 bg-[#FEF2F2] px-4 py-3 text-xs font-medium text-[#991B1B]"
                >
                  {error}
                </div>
              )}

              {/* Cart Items Summary */}
              {cartLines.length === 0 ? (
                <div className="rounded-xl border border-[#DFDBD2] bg-white p-6 text-center">
                  <p className="text-sm text-[#4C4039]">Your cart has no bottles yet.</p>
                  <button
                    type="button"
                    onClick={() => setStep('catalog')}
                    className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#2B1F19] px-5 py-2 text-xs font-medium text-[#FAF6F0]"
                  >
                    Browse the 3 Yogurts
                  </button>
                </div>
              ) : (
                <div className="rounded-xl border border-[#DFDBD2] bg-white divide-y divide-[#EFECE5]">
                  {cartLines.map(({ product, quantity }) => (
                    <div key={product.id} className="flex items-center justify-between gap-3 p-3.5">
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className="flex h-12 w-10 shrink-0 items-center justify-center rounded-md p-1"
                          style={{ backgroundColor: product.accentTint }}
                        >
                          <BottleImage
                            src={product.imageSrc}
                            alt={product.imageAlt}
                            label={product.name}
                            tintColor={product.accentTint}
                            className="h-full w-full object-contain mix-blend-multiply"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-serif text-sm font-medium text-[#231B16]">
                            {product.name}
                          </p>
                          <p className="text-xs tabular-nums text-[#5C4E46]">
                            {formatMoney(product.price)} each
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <div className="inline-flex items-center rounded-full border border-[#DFDBD2] bg-[#FAF4EF]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, quantity - 1)}
                            aria-label={`Decrease ${product.name} quantity`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-l-full text-[#231B16] hover:bg-[#EFE8DF]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-[1.5rem] text-center text-xs font-semibold tabular-nums text-[#231B16]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, quantity + 1)}
                            aria-label={`Increase ${product.name} quantity`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-r-full text-[#231B16] hover:bg-[#EFE8DF]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="w-20 text-right text-xs font-semibold tabular-nums text-[#231B16]">
                          {formatMoney(product.price * quantity)}
                        </span>

                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, 0)}
                          aria-label={`Remove ${product.name} from cart`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#5C4E46] transition-colors hover:bg-[#FAF4EF] hover:text-[#991B1B]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="space-y-1.5 bg-[#FDFBF9] px-4 py-3 text-xs">
                    <div className="flex justify-between text-[#5C4E46]">
                      <span>Subtotal</span>
                      <span className="tabular-nums text-[#231B16]">{formatMoney(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-[#5C4E46]">
                      <span>
                        Chilled Delivery (Free over {formatMoney(ordering.freeDeliveryThreshold)})
                      </span>
                      <span className="tabular-nums text-[#231B16]">
                        {deliveryFee === 0 ? 'Free' : formatMoney(deliveryFee)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-[#EFECE5] pt-2 text-sm font-semibold text-[#231B16]">
                      <span>Total</span>
                      <span className="tabular-nums">{formatMoney(total)}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Delivery Details */}
              <div className="space-y-3.5">
                <h3 className="font-serif text-base font-medium text-[#231B16]">
                  Delivery Details
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="order-name"
                      className="block text-xs font-medium text-[#231B16]"
                    >
                      Full Name
                    </label>
                    <input
                      id="order-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ama Mensah"
                      className="mt-1 w-full rounded-md border border-[#CFCAC0] bg-white px-3 py-2 text-sm text-[#231B16] placeholder:text-[#8E8A80] focus:border-[#243E2D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="order-phone"
                      className="block text-xs font-medium text-[#231B16]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="order-phone"
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="055 000 0000"
                      className="mt-1 w-full rounded-md border border-[#CFCAC0] bg-white px-3 py-2 text-sm tabular-nums text-[#231B16] placeholder:text-[#8E8A80] focus:border-[#243E2D] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-address"
                    className="block text-xs font-medium text-[#231B16]"
                  >
                    Delivery Address / Landmark
                  </label>
                  <input
                    id="order-address"
                    type="text"
                    required
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Street, neighborhood, or landmark"
                    className="mt-1 w-full rounded-md border border-[#CFCAC0] bg-white px-3 py-2 text-sm text-[#231B16] placeholder:text-[#8E8A80] focus:border-[#243E2D] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="order-note"
                    className="block text-xs font-medium text-[#231B16]"
                  >
                    Delivery Note (Optional)
                  </label>
                  <input
                    id="order-note"
                    type="text"
                    value={deliveryNote}
                    onChange={(e) => setDeliveryNote(e.target.value)}
                    placeholder="Call on arrival, leave with reception, etc."
                    className="mt-1 w-full rounded-md border border-[#CFCAC0] bg-white px-3 py-2 text-sm text-[#231B16] placeholder:text-[#8E8A80] focus:border-[#243E2D] focus:outline-none"
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div className="space-y-3.5">
                <h3 className="font-serif text-base font-medium text-[#231B16]">
                  Payment Method
                </h3>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('momo')}
                    className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                      paymentMethod === 'momo'
                        ? 'border-[#2B1F19] bg-[#2B1F19] text-[#FAF6F0]'
                        : 'border-[#DFDBD2] bg-white text-[#4C4039] hover:border-[#2B1F19]'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Mobile Money</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                      paymentMethod === 'card'
                        ? 'border-[#2B1F19] bg-[#2B1F19] text-[#FAF6F0]'
                        : 'border-[#DFDBD2] bg-white text-[#4C4039] hover:border-[#2B1F19]'
                    }`}
                  >
                    <CreditCard className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                      paymentMethod === 'cod'
                        ? 'border-[#2B1F19] bg-[#2B1F19] text-[#FAF6F0]'
                        : 'border-[#DFDBD2] bg-white text-[#4C4039] hover:border-[#2B1F19]'
                    }`}
                  >
                    <Truck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Pay on Delivery</span>
                  </button>
                </div>

                {paymentMethod === 'momo' && (
                  <div className="space-y-3 rounded-xl border border-[#DFDBD2] bg-white p-4">
                    <div>
                      <label
                        htmlFor="momo-network"
                        className="block text-xs font-medium text-[#231B16]"
                      >
                        Network
                      </label>
                      <select
                        id="momo-network"
                        value={momoNetwork}
                        onChange={(e) => setMomoNetwork(e.target.value as MomoNetwork)}
                        className="mt-1 w-full rounded-md border border-[#CFCAC0] bg-white px-3 py-2 text-sm text-[#231B16] focus:border-[#243E2D] focus:outline-none"
                      >
                        <option value="MTN MoMo">MTN MoMo</option>
                        <option value="Telecel Cash">Telecel Cash</option>
                        <option value="AT Money">AT Money</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="momo-number"
                        className="block text-xs font-medium text-[#231B16]"
                      >
                        Mobile Money Number
                      </label>
                      <input
                        id="momo-number"
                        type="tel"
                        value={momoNumber}
                        onChange={(e) => setMomoNumber(e.target.value)}
                        placeholder="055 000 0000"
                        className="mt-1 w-full rounded-md border border-[#CFCAC0] bg-white px-3 py-2 text-sm tabular-nums text-[#231B16] placeholder:text-[#8E8A80] focus:border-[#243E2D] focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === 'card' && (
                  <div className="space-y-3 rounded-xl border border-[#DFDBD2] bg-white p-4">
                    <div>
                      <label
                        htmlFor="card-number"
                        className="block text-xs font-medium text-[#231B16]"
                      >
                        Card Number
                      </label>
                      <input
                        id="card-number"
                        type="text"
                        inputMode="numeric"
                        value={cardNumber}
                        onChange={(e) => handleCardNumberChange(e.target.value)}
                        placeholder="1234 5678 9012 3456"
                        className="mt-1 w-full rounded-md border border-[#CFCAC0] bg-white px-3 py-2 text-sm tabular-nums text-[#231B16] placeholder:text-[#8E8A80] focus:border-[#243E2D] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label
                          htmlFor="card-expiry"
                          className="block text-xs font-medium text-[#231B16]"
                        >
                          Expiry (MM/YY)
                        </label>
                        <input
                          id="card-expiry"
                          type="text"
                          inputMode="numeric"
                          value={cardExpiry}
                          onChange={(e) => handleCardExpiryChange(e.target.value)}
                          placeholder="08/28"
                          className="mt-1 w-full rounded-md border border-[#CFCAC0] bg-white px-3 py-2 text-sm tabular-nums text-[#231B16] placeholder:text-[#8E8A80] focus:border-[#243E2D] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="card-cvc"
                          className="block text-xs font-medium text-[#231B16]"
                        >
                          CVC
                        </label>
                        <input
                          id="card-cvc"
                          type="text"
                          inputMode="numeric"
                          maxLength={4}
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, ''))}
                          placeholder="123"
                          className="mt-1 w-full rounded-md border border-[#CFCAC0] bg-white px-3 py-2 text-sm tabular-nums text-[#231B16] placeholder:text-[#8E8A80] focus:border-[#243E2D] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'cod' && (
                  <div className="rounded-xl border border-[#DFDBD2] bg-white p-4 text-xs leading-relaxed text-[#4C4039]">
                    Pay <span className="font-semibold tabular-nums text-[#231B16]">{formatMoney(total)}</span>{' '}
                    in cash or Mobile Money directly to our rider when your chilled bottles arrive.
                  </div>
                )}
              </div>
            </div>

            {/* Checkout Submit Footer */}
            <div className="border-t border-[#DFDBD2] bg-white px-5 py-4 sm:px-6">
              <button
                type="submit"
                disabled={isProcessing || cartLines.length === 0}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#2B1F19] px-6 py-3 text-sm font-medium text-[#FAF6F0] transition-colors duration-150 hover:bg-[#19120E] disabled:cursor-not-allowed disabled:bg-[#CFCAC0] disabled:text-[#5C4E46]"
              >
                {isProcessing ? (
                  <span>Processing Payment...</span>
                ) : (
                  <>
                    <span className="tabular-nums">
                      {paymentMethod === 'cod'
                        ? `Confirm Order · ${formatMoney(total)}`
                        : `Pay ${formatMoney(total)}`}
                    </span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Order Confirmed & Receipt */}
        {step === 'confirmed' && receipt && (
          <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-6">
            <div className="rounded-xl border border-[#DFDBD2] bg-white p-6">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#243E2D] text-[#FAF6F0]">
                <Check className="h-5 w-5" aria-hidden="true" />
              </div>

              <h3 className="mt-4 font-serif text-2xl font-normal text-[#231B16]">
                Order {receipt.orderNumber} Confirmed — Preparing Chilled Dispatch
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#4C4039]">
                Thank you, {receipt.customerName}. Your small-batch bottles are queued for chilled
                delivery to {receipt.deliveryAddress}.
              </p>

              <div className="mt-5 space-y-2 border-t border-[#EFECE5] pt-4 text-xs">
                {receipt.items.map((item) => (
                  <div key={item.name} className="flex justify-between gap-4 text-[#231B16]">
                    <span>
                      {item.quantity} × {item.name}
                    </span>
                    <span className="font-medium tabular-nums">
                      {formatMoney(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                ))}

                <div className="flex justify-between gap-4 pt-2 text-[#5C4E46]">
                  <span>Chilled Delivery</span>
                  <span className="tabular-nums">
                    {receipt.deliveryFee === 0 ? 'Free' : formatMoney(receipt.deliveryFee)}
                  </span>
                </div>

                <div className="flex justify-between gap-4 border-t border-[#EFECE5] pt-2 text-sm font-semibold text-[#231B16]">
                  <span>Total</span>
                  <span className="tabular-nums">{formatMoney(receipt.total)}</span>
                </div>
              </div>

              <dl className="mt-5 space-y-2 border-t border-[#EFECE5] pt-4 text-xs text-[#5C4E46]">
                <div className="flex justify-between gap-4">
                  <dt>Payment</dt>
                  <dd className="text-right font-medium text-[#231B16]">
                    {receipt.paymentSummary}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Contact Phone</dt>
                  <dd className="font-medium tabular-nums text-[#231B16]">
                    {receipt.customerPhone}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Dispatch Support</dt>
                  <dd className="font-medium tabular-nums text-[#231B16]">
                    {contact.phone}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleDone}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#2B1F19] px-6 py-2 text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#19120E]"
                >
                  Done
                </button>
                <button
                  type="button"
                  onClick={handleOrderMore}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#DFDBD2] bg-white px-5 py-2 text-sm font-medium text-[#231B16] transition-colors hover:border-[#243E2D]"
                >
                  Order Again
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
