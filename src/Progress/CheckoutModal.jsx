import { useContext, useState } from 'react';
import {
    CheckCircle2,
    CreditCard,
    Mail,
    MapPin,
    Phone,
    ShoppingBag,
    Truck,
    User,
    X,
} from 'lucide-react';
import { format } from 'date-fns';
import { contextprovider } from '../Auth/AuthContext';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const BD_PHONE_REGEX = /^01[3-9]\d{8}$/;

const CheckoutModal = ({
    modalId = 'checkout-modal-1',
    subtotal = 0,
    cart = [],
    onOrderPlaced,
}) => {
    const { user, setOrders } = useContext(contextprovider);
    const isGoogleUser = Boolean(
        user?.providerData?.some((provider) => provider.providerId === 'google.com')
    );

    const [formData, setFormData] = useState({
        username: null,
        email: null,
        phone: '',
        address: '',
    });
    const [deliveryArea, setDeliveryArea] = useState(''); // 'inside' | 'outside'
    const [paymentMethod, setPaymentMethod] = useState('');
    const [agreedTerms, setAgreedTerms] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState('');
    const [touched, setTouched] = useState({});

    const usernameValue = isGoogleUser
        ? (user?.displayName || '').trim().slice(0, 15)
        : (formData.username ?? (user?.displayName || '').slice(0, 15));
    const emailValue = isGoogleUser
        ? user?.email || ''
        : (formData.email ?? (user?.email || ''));

    const deliveryCost =
        deliveryArea === 'inside' ? 60 : deliveryArea === 'outside' ? 85 : 0;
    const grandTotal = (Number(subtotal) + deliveryCost).toFixed(2);

    const trimmedUsername = usernameValue.trim();
    const trimmedEmail = emailValue.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedAddress = formData.address.trim();

    const errors = {
        username:
            trimmedUsername.length < 1
                ? 'Username is required (minimum 1 character).'
                : trimmedUsername.length > 15
                  ? 'Username cannot exceed 15 characters.'
                  : '',
        email: !trimmedEmail
            ? 'Email is required.'
            : !EMAIL_REGEX.test(trimmedEmail)
              ? 'Enter a valid email address.'
              : '',
        phone: !trimmedPhone
            ? 'Phone number is required.'
            : !/^\d+$/.test(trimmedPhone)
              ? 'Only numbers are allowed.'
              : !BD_PHONE_REGEX.test(trimmedPhone)
                ? 'Enter a valid 11-digit Bangladesh number (e.g. 017XXXXXXXX).'
                : '',
        address: !trimmedAddress ? 'Delivery address is required.' : '',
        deliveryArea: !deliveryArea ? 'Please select a delivery area.' : '',
        paymentMethod: !paymentMethod ? 'Please select a payment method.' : '',
        agreedTerms: !agreedTerms ? 'You must agree to the Terms and Conditions.' : '',
    };

    const isFormValid = Object.values(errors).every((err) => err === '');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        if (isGoogleUser && (name === 'username' || name === 'email')) {
            return;
        }
        setFormData((prev) => ({ ...prev, [name]: value }));
        setTouched((prev) => ({ ...prev, [name]: true }));
    };

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        setTouched({
            username: true,
            email: true,
            phone: true,
            address: true,
            deliveryArea: true,
            paymentMethod: true,
            agreedTerms: true,
        });

        if (!isFormValid || isSubmitting) {
            return;
        }

        const productIds = cart.map((item) => item?._id).filter(Boolean);
        const orderData = {
            username: trimmedUsername,
            email: trimmedEmail,
            phone: trimmedPhone,
            total: Number(grandTotal),
            deliveryArea,
            paymentMethod,
            address: trimmedAddress,
            date: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
            productId: productIds.length === 1 ? productIds[0] : productIds,
            items: cart.map(({ _id, ...rest }) => ({
                ...rest,
                productId: _id,
            })),
        };

        setIsSubmitting(true);
        setSubmitError('');

        try {
            const response = await fetch('http://localhost:3000/user/orders', {
                method: 'POST',
                headers: {
                    'content-type': 'application/json',
                },
                body: JSON.stringify(orderData),
            });

            if (!response.ok) {
                throw new Error('Failed to place order. Please try again.');
            }

            const result = await response.json().catch(() => ({}));
            setOrders((prevOrders) => [
                { ...orderData, _id: result?.insertedId || Date.now().toString() },
                ...prevOrders,
            ]);

            setOrderSuccess(true);
            setTimeout(() => {
                const modalEl = document.getElementById(modalId);
                if (modalEl && typeof modalEl.hidePopover === 'function') {
                    modalEl.hidePopover();
                }
                if (onOrderPlaced) {
                    onOrderPlaced();
                }
            }, 1500);
        } catch (err) {
            setSubmitError(err?.message || 'Failed to place order. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="modal" id={modalId} popover="auto">
            <div className="modal-box w-11/12 max-w-4xl rounded-3xl border border-[#c9a063]/40 bg-[#1a110c] p-6 text-cream shadow-[0_25px_70px_rgba(0,0,0,0.75)] sm:p-8">
                {/* Modal Header */}
                <div className="mb-6 flex items-center justify-between border-b border-[#3d2a1f] pb-4">
                    <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                            Checkout Details
                        </p>
                        <h3 className="mt-1 text-2xl font-bold text-cream">
                            Complete Your Order
                        </h3>
                    </div>
                    <button
                        type="button"
                        popoverTarget={modalId}
                        popoverTargetAction="hide"
                        aria-label="Close modal"
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#3d2a1f] bg-[#241711] text-parchment transition-colors hover:border-[#c9a063] hover:text-gold"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                {orderSuccess ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                        <CheckCircle2 className="mb-4 h-14 w-14 text-gold" />
                        <h4 className="text-2xl font-bold text-cream">Order Placed Successfully!</h4>
                        <p className="mt-2 text-sm text-parchment">
                            Thank you, {trimmedUsername}. Your dishes are being prepared.
                        </p>
                    </div>
                ) : (
                    <form onSubmit={handlePlaceOrder} className="flex flex-col gap-6 md:flex-row">
                        {/* Left Side: User Information */}
                        <div className="flex-1 space-y-4 rounded-2xl border border-[#3d2a1f] bg-[#241711] p-5">
                            <h4 className="border-b border-[#3d2a1f] pb-2 text-sm font-semibold uppercase tracking-wider text-goldsoft">
                                User Information
                            </h4>

                            <div>
                                <label className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-parchment">
                                    <User className="h-4 w-4 text-gold" />
                                    Username
                                </label>
                                <input
                                    type="text"
                                    name="username"
                                    maxLength={15}
                                    readOnly={isGoogleUser}
                                    value={usernameValue}
                                    onChange={handleInputChange}
                                    placeholder="Enter your name (1-15 characters)"
                                    className={`w-full rounded-xl border border-[#3d2a1f] bg-[#1a110c] px-3.5 py-2.5 text-sm text-cream placeholder:text-muted focus:border-[#c9a063] focus:outline-none ${isGoogleUser ? 'cursor-not-allowed opacity-75' : ''}`}
                                />
                                {touched.username && errors.username && (
                                    <p className="mt-1 text-xs text-red-400">{errors.username}</p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-parchment">
                                    <Mail className="h-4 w-4 text-gold" />
                                    Email
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    readOnly={isGoogleUser}
                                    value={emailValue}
                                    onChange={handleInputChange}
                                    placeholder="you@example.com"
                                    className={`w-full rounded-xl border border-[#3d2a1f] bg-[#1a110c] px-3.5 py-2.5 text-sm text-cream placeholder:text-muted focus:border-[#c9a063] focus:outline-none ${isGoogleUser ? 'cursor-not-allowed opacity-75' : ''}`}
                                />
                                {touched.email && errors.email && (
                                    <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-parchment">
                                    <Phone className="h-4 w-4 text-gold" />
                                    Phone
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    maxLength={11}
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    placeholder="01XXXXXXXXX (11 digits)"
                                    className="w-full rounded-xl border border-[#3d2a1f] bg-[#1a110c] px-3.5 py-2.5 text-sm text-cream placeholder:text-muted focus:border-[#c9a063] focus:outline-none"
                                />
                                {touched.phone && errors.phone && (
                                    <p className="mt-1 text-xs text-red-400">{errors.phone}</p>
                                )}
                            </div>

                            <div>
                                <label className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-parchment">
                                    <MapPin className="h-4 w-4 text-gold" />
                                    Address
                                </label>
                                <textarea
                                    rows={3}
                                    name="address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    placeholder="House, road, area..."
                                    className="w-full resize-none rounded-xl border border-[#3d2a1f] bg-[#1a110c] px-3.5 py-2.5 text-sm text-cream placeholder:text-muted focus:border-[#c9a063] focus:outline-none"
                                />
                                {touched.address && errors.address && (
                                    <p className="mt-1 text-xs text-red-400">{errors.address}</p>
                                )}
                            </div>
                        </div>

                        {/* Right Side: Subtotal, Delivery Area, Payment Methods & Terms */}
                        <div className="flex flex-1 flex-col justify-between space-y-5 rounded-2xl border border-[#3d2a1f] bg-[#241711] p-5">
                            <div className="space-y-5">
                                {/* Subtotal */}
                                <div className="flex items-center justify-between border-b border-[#3d2a1f] pb-3">
                                    <span className="flex items-center gap-2 text-sm font-medium text-parchment">
                                        <ShoppingBag className="h-4 w-4 text-gold" />
                                        Subtotal
                                    </span>
                                    <span className="text-lg font-bold text-cream">
                                        ${Number(subtotal).toFixed(2)}
                                    </span>
                                </div>

                                {/* Delivery Area Checkboxes */}
                                <div>
                                    <p className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-goldsoft">
                                        <Truck className="h-4 w-4 text-gold" />
                                        Delivery Area
                                    </p>
                                    <div className="space-y-2">
                                        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#3d2a1f] bg-[#1a110c] px-3.5 py-2.5 text-sm transition-colors hover:border-[#c9a063]/60">
                                            <span className="flex items-center gap-2.5 text-cream">
                                                <input
                                                    type="checkbox"
                                                    checked={deliveryArea === 'inside'}
                                                    onChange={() => {
                                                        setDeliveryArea(
                                                            deliveryArea === 'inside' ? '' : 'inside'
                                                        );
                                                        setTouched((prev) => ({
                                                            ...prev,
                                                            deliveryArea: true,
                                                        }));
                                                    }}
                                                    className="checkbox checkbox-sm border-[#c9a063] checked:bg-[#c9a063] checked:text-[#1a110c]"
                                                />
                                                Inside Dhaka
                                            </span>
                                            <span className="font-semibold text-gold">$60</span>
                                        </label>

                                        <label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#3d2a1f] bg-[#1a110c] px-3.5 py-2.5 text-sm transition-colors hover:border-[#c9a063]/60">
                                            <span className="flex items-center gap-2.5 text-cream">
                                                <input
                                                    type="checkbox"
                                                    checked={deliveryArea === 'outside'}
                                                    onChange={() => {
                                                        setDeliveryArea(
                                                            deliveryArea === 'outside' ? '' : 'outside'
                                                        );
                                                        setTouched((prev) => ({
                                                            ...prev,
                                                            deliveryArea: true,
                                                        }));
                                                    }}
                                                    className="checkbox checkbox-sm border-[#c9a063] checked:bg-[#c9a063] checked:text-[#1a110c]"
                                                />
                                                Outside Dhaka
                                            </span>
                                            <span className="font-semibold text-gold">$85</span>
                                        </label>
                                    </div>
                                    {touched.deliveryArea && errors.deliveryArea && (
                                        <p className="mt-1 text-xs text-red-400">
                                            {errors.deliveryArea}
                                        </p>
                                    )}
                                </div>

                                {/* Payment Methods */}
                                <div>
                                    <p className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-goldsoft">
                                        <CreditCard className="h-4 w-4 text-gold" />
                                        Payment Methods
                                    </p>
                                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                                        {['Cash on Delivery', 'Bkash', 'Card'].map((method) => (
                                            <label
                                                key={method}
                                                className="flex cursor-pointer items-center gap-2 rounded-xl border border-[#3d2a1f] bg-[#1a110c] px-3 py-2 text-xs font-medium text-cream transition-colors hover:border-[#c9a063]/60"
                                            >
                                                <input
                                                    type="checkbox"
                                                    checked={paymentMethod === method}
                                                    onChange={() => {
                                                        setPaymentMethod(
                                                            paymentMethod === method ? '' : method
                                                        );
                                                        setTouched((prev) => ({
                                                            ...prev,
                                                            paymentMethod: true,
                                                        }));
                                                    }}
                                                    className="checkbox checkbox-xs border-[#c9a063] checked:bg-[#c9a063] checked:text-[#1a110c]"
                                                />
                                                <span>{method}</span>
                                            </label>
                                        ))}
                                    </div>
                                    {touched.paymentMethod && errors.paymentMethod && (
                                        <p className="mt-1 text-xs text-red-400">
                                            {errors.paymentMethod}
                                        </p>
                                    )}
                                </div>

                                {/* Total Amount */}
                                <div className="flex items-center justify-between rounded-xl border border-[#c9a063]/40 bg-[#1a110c] px-4 py-3">
                                    <span className="text-sm font-semibold text-parchment">
                                        Total Amount
                                    </span>
                                    <span className="text-2xl font-bold text-gold">
                                        ${grandTotal}
                                    </span>
                                </div>
                            </div>

                            {/* Terms & Place Order */}
                            <div className="space-y-3 border-t border-[#3d2a1f] pt-4">
                                <label className="flex cursor-pointer items-start gap-2.5 text-xs text-parchment">
                                    <input
                                        type="checkbox"
                                        checked={agreedTerms}
                                        onChange={(e) => {
                                            setAgreedTerms(e.target.checked);
                                            setTouched((prev) => ({
                                                ...prev,
                                                agreedTerms: true,
                                            }));
                                        }}
                                        className="checkbox checkbox-xs mt-0.5 border-[#c9a063] checked:bg-[#c9a063] checked:text-[#1a110c]"
                                    />
                                    <span>
                                        I agree to the website&apos;s Terms and Conditions
                                    </span>
                                </label>
                                {touched.agreedTerms && errors.agreedTerms && (
                                    <p className="text-xs text-red-400">{errors.agreedTerms}</p>
                                )}

                                {submitError && (
                                    <p className="text-xs text-red-400">{submitError}</p>
                                )}

                                <button
                                    type="submit"
                                    disabled={!isFormValid || isSubmitting}
                                    className="btn w-full text-xs disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    {isSubmitting ? 'Placing Order...' : 'Place Order'}
                                </button>
                            </div>
                        </div>
                    </form>
                )}
            </div>

            <div className="modal-backdrop">
                <button type="button" popoverTarget={modalId} popoverTargetAction="hide">
                    close
                </button>
            </div>
        </div>
    );
};

export default CheckoutModal;
