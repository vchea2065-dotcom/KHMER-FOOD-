import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { copy } from '../i18n/translations';
import type { CartItem, Language, OrderType } from '../types/restaurant';
import { DishArtwork } from './KhmerMotifs';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  items: CartItem[];
  onUpdateQty: (menuItemId: number, delta: number) => void;
  onRemoveItem: (menuItemId: number) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  onClose,
  lang,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const t = copy[lang];
  const [orderType, setOrderType] = useState<OrderType>('dine_in');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [tableOrAddress, setTableOrAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    totalAmount: number;
  } | null>(null);

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, entry) => sum + entry.menuItem.price * entry.quantity,
    0
  );

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (items.length === 0) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName,
          customerPhone,
          orderType,
          tableOrAddress,
          notes,
          items: items.map((entry) => ({
            menuItemId: entry.menuItem.id,
            quantity: entry.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not place order.');
      }
      setConfirmedOrder({
        orderNumber: data.orderNumber,
        totalAmount: data.totalAmount,
      });
      onClearCart();
      setCustomerName('');
      setCustomerPhone('');
      setTableOrAddress('');
      setNotes('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit order.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#171717]/65 backdrop-blur-xs" role="dialog" aria-modal="true" aria-label={t.cart.title}>
      <div className="flex-1" onClick={onClose} />
      <aside className="w-full max-w-md bg-[#FFFFFF] text-[#171717] h-full flex flex-col shadow-2xl border-l border-[#C8A45D]/25">
        <div className="px-6 py-5 border-b border-[#171717]/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#8B1E24]" />
            <h2 className="font-serif text-xl font-semibold">{t.cart.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order drawer"
            className="w-10 h-10 rounded-md flex items-center justify-center hover:bg-[#F8F3E9] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {confirmedOrder ? (
            <div className="py-10 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#8B1E24] mx-auto" />
              <h3 className="font-serif text-2xl font-semibold text-[#171717]">
                {t.cart.confirmedTitle}
              </h3>
              <p className="text-sm text-[#171717]/75 leading-relaxed max-w-xs mx-auto">
                {t.cart.confirmedSubtitle}
              </p>
              <div className="bg-[#F8F3E9] rounded-lg p-5 border border-[#C8A45D]/30 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#171717]/65">{t.cart.orderNumberLabel}</span>
                  <span className="font-mono font-semibold text-[#171717]">
                    {confirmedOrder.orderNumber}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#171717]/65">{t.cart.subtotal}</span>
                  <span className="font-mono tabular-nums font-semibold text-[#8B1E24]">
                    ${confirmedOrder.totalAmount.toFixed(2)}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  onClose();
                }}
                className="mt-4 px-6 py-3 bg-[#171717] text-[#F8F3E9] text-xs font-semibold uppercase tracking-wider rounded-md"
              >
                {t.cart.newOrder}
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <ShoppingBag className="w-10 h-10 text-[#171717]/25 mx-auto" />
              <p className="text-sm text-[#171717]/70 max-w-xs mx-auto leading-relaxed">
                {t.cart.empty}
              </p>
              <a
                href="#menu"
                onClick={onClose}
                className="inline-block px-5 py-2.5 bg-[#8B1E24] text-[#FFFFFF] text-xs font-semibold uppercase tracking-wider rounded-md"
              >
                {t.cart.browseMenu}
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="divide-y divide-[#171717]/10">
                {items.map((entry) => (
                  <li key={entry.menuItem.id} className="py-4 flex gap-3.5 items-start">
                    <div className="w-16 h-16 rounded-md overflow-hidden bg-[#171717] shrink-0">
                      <DishArtwork
                        imageUrl={entry.menuItem.imageUrl}
                        nameEn={entry.menuItem.nameEn}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-serif text-base font-semibold text-[#171717] truncate">
                            {entry.menuItem.nameEn}
                          </p>
                          <p className="font-khmer text-xs text-[#8B1E24]">
                            {entry.menuItem.nameKm}
                          </p>
                        </div>
                        <span className="font-mono tabular-nums text-sm font-semibold">
                          ${(entry.menuItem.price * entry.quantity).toFixed(2)}
                        </span>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#171717]/15 rounded">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(entry.menuItem.id, -1)}
                            className="w-7 h-7 flex items-center justify-center hover:bg-[#F8F3E9]"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-7 text-center font-mono tabular-nums text-xs font-medium">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(entry.menuItem.id, 1)}
                            className="w-7 h-7 flex items-center justify-center hover:bg-[#F8F3E9]"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(entry.menuItem.id)}
                          className="text-[#171717]/45 hover:text-[#8B1E24] p-1.5 transition-colors"
                          aria-label={`Remove ${entry.menuItem.nameEn}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <form onSubmit={handleSubmitOrder} className="pt-4 border-t border-[#171717]/10 space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#171717]/70 mb-2">
                    {t.cart.orderType}
                  </label>
                  <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F8F3E9] rounded-md">
                    {(['dine_in', 'pickup', 'delivery'] as OrderType[]).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setOrderType(mode)}
                        className={`py-2 text-xs font-medium rounded transition-colors ${
                          orderType === mode
                            ? 'bg-[#FFFFFF] text-[#8B1E24] shadow-xs font-semibold'
                            : 'text-[#171717]/70 hover:text-[#171717]'
                        }`}
                      >
                        {mode === 'dine_in'
                          ? t.cart.dineIn
                          : mode === 'pickup'
                          ? t.cart.pickup
                          : t.cart.delivery}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="order-name" className="block text-xs font-medium text-[#171717]/80 mb-1">
                    {t.cart.nameLabel}
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    required
                    minLength={2}
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[42px] bg-[#F8F3E9]/60 border border-[#171717]/15 rounded-md text-sm focus:outline-none focus:border-[#8B1E24]"
                  />
                </div>

                <div>
                  <label htmlFor="order-phone" className="block text-xs font-medium text-[#171717]/80 mb-1">
                    {t.cart.phoneLabel}
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    required
                    minLength={6}
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 min-h-[42px] bg-[#F8F3E9]/60 border border-[#171717]/15 rounded-md text-sm focus:outline-none focus:border-[#8B1E24]"
                  />
                </div>

                {orderType !== 'pickup' && (
                  <div>
                    <label htmlFor="order-location" className="block text-xs font-medium text-[#171717]/80 mb-1">
                      {t.cart.tableOrAddressLabel}
                    </label>
                    <input
                      id="order-location"
                      type="text"
                      value={tableOrAddress}
                      onChange={(e) => setTableOrAddress(e.target.value)}
                      placeholder={
                        orderType === 'dine_in' ? t.cart.tablePlaceholder : t.cart.addressPlaceholder
                      }
                      className="w-full px-3.5 py-2.5 min-h-[42px] bg-[#F8F3E9]/60 border border-[#171717]/15 rounded-md text-sm focus:outline-none focus:border-[#8B1E24]"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="order-notes" className="block text-xs font-medium text-[#171717]/80 mb-1">
                    {t.cart.notesLabel}
                  </label>
                  <textarea
                    id="order-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.cart.notesPlaceholder}
                    className="w-full px-3.5 py-2 bg-[#F8F3E9]/60 border border-[#171717]/15 rounded-md text-sm focus:outline-none focus:border-[#8B1E24]"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs text-[#8B1E24] font-medium bg-[#8B1E24]/8 px-3 py-2 rounded">
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2 space-y-3">
                  <div className="flex items-center justify-between text-base font-semibold">
                    <span>{t.cart.subtotal}</span>
                    <span className="font-mono tabular-nums text-lg text-[#8B1E24]">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 min-h-[46px] bg-[#8B1E24] hover:bg-[#a1242b] disabled:opacity-60 text-[#FFFFFF] text-sm font-semibold rounded-md transition-colors"
                  >
                    {submitting ? t.cart.submitting : t.cart.placeOrder}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
