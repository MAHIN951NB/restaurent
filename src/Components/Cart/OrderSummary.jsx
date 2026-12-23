import { useState } from 'react';
import { CreditCard, ShieldCheck, Sparkles, Tag } from 'lucide-react';
import CheckoutModal from '../../Progress/CheckoutModal';

const OrderSummary = ({ cart, totalPrice, onClearCart }) => {
    const [promoCode, setPromoCode] = useState('');
    const [promoApplied, setPromoApplied] = useState(false);
    const [orderNote, setOrderNote] = useState('');

    const itemCount = cart.reduce((sum, item) => sum + Number(item?.quantity || 1), 0);
    const discount = promoApplied ? Math.round(totalPrice * 0.1 * 100) / 100 : 0;
    const finalSubtotal = Math.max(0, totalPrice - discount);
    const finalTotal = finalSubtotal.toFixed(2);

    const handleApplyPromo = (e) => {
        e.preventDefault();
        if (promoCode.trim()) {
            setPromoApplied(true);
        }
    };

    return (
        <aside className="rounded-3xl border border-[#3d2a1f] bg-[#1a110c] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)] lg:sticky lg:top-24">
            <div className="flex items-center justify-between border-b border-[#3d2a1f] pb-4">
                <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                        Order Summary
                    </p>
                    <h2 className="mt-1 text-xl font-bold text-cream">
                        Table &amp; Checkout
                    </h2>
                </div>
                <span className="rounded-full border border-[#c9a063]/40 bg-[#241711] px-3 py-1 text-xs font-semibold text-goldsoft">
                    {itemCount} {itemCount === 1 ? 'dish' : 'dishes'}
                </span>
            </div>

            {/* Promo Code */}
            <form onSubmit={handleApplyPromo} className="mt-5">
                <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-parchment">
                    <Tag className="h-3.5 w-3.5 text-gold" />
                    Promo Code
                </label>
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="e.g. MAISON10"
                        className="w-full rounded-xl border border-[#3d2a1f] bg-[#241711] px-3.5 py-2 text-sm text-cream placeholder:text-muted focus:border-[#c9a063] focus:outline-none"
                    />
                    <button
                        type="submit"
                        className="btn-outline shrink-0 text-xs font-semibold"
                    >
                        Apply
                    </button>
                </div>
                {promoApplied && (
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-goldsoft">
                        <Sparkles className="h-3.5 w-3.5 text-gold" />
                        10% Maison courtesy discount applied!
                    </p>
                )}
            </form>

            {/* Special Dining Note */}
            <div className="mt-5">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-parchment">
                    Chef&apos;s Note / Allergies
                </label>
                <textarea
                    rows={2}
                    value={orderNote}
                    onChange={(e) => setOrderNote(e.target.value)}
                    placeholder="Spice level, allergies, or plating request..."
                    className="w-full resize-none rounded-xl border border-[#3d2a1f] bg-[#241711] px-3.5 py-2 text-sm text-cream placeholder:text-muted focus:border-[#c9a063] focus:outline-none"
                />
            </div>

            {/* Price Breakdown */}
            <div className="mt-6 space-y-3 border-t border-[#3d2a1f] pt-5 text-sm">
                <div className="flex items-center justify-between text-parchment">
                    <span>Subtotal</span>
                    <span className="font-semibold text-cream">${totalPrice.toFixed(2)}</span>
                </div>
                {promoApplied && (
                    <div className="flex items-center justify-between text-goldsoft">
                        <span>Courtesy Discount (10%)</span>
                        <span>-${discount.toFixed(2)}</span>
                    </div>
                )}
                <div className="flex items-center justify-between border-t border-[#3d2a1f] pt-3 text-base">
                    <span className="font-semibold text-cream">Estimated Total</span>
                    <span className="text-2xl font-bold text-gold">${finalTotal}</span>
                </div>
            </div>

            {/* Checkout Button (Opens DaisyUI Popover Modal) */}
            <button
                type="button"
                popoverTarget="checkout-modal-1"
                className="btn mt-6 flex w-full items-center justify-center gap-2 text-xs"
            >
                <CreditCard className="h-4 w-4" />
                Proceed to Checkout
            </button>

            <CheckoutModal
                modalId="checkout-modal-1"
                subtotal={finalSubtotal}
                cart={cart}
                onOrderPlaced={onClearCart}
            />

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted">
                <ShieldCheck className="h-4 w-4 text-gold" />
                <span>Freshly prepared to order • Secure checkout</span>
            </div>
        </aside>
    );
};

export default OrderSummary;
