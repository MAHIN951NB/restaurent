import { useContext } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, ShoppingBag, Trash2 } from 'lucide-react';
import { contextprovider } from '../../Auth/AuthContext';
import OrderSummary from './OrderSummary';
import YouMayLikeCarousel from './YouMayLikeCarousel';
import CartPerks from './CartPerks';

const Cart = () => {
    const { cart, setCart } = useContext(contextprovider);

    const handleRemove = (indexToRemove) => {
        setCart(cart.filter((_, index) => index !== indexToRemove));
    };

    const handleRemoveAll = () => {
        setCart([]);
    };

    const totalPrice = cart.reduce(
        (sum, item) => sum + Number(item?.price || 0) * Number(item?.quantity || 1),
        0
    );

    return (
        <div className="mocha min-h-screen w-full px-4 pt-28 pb-16 text-cream sm:px-8 lg:px-12">
            <div className="mx-auto max-w-6xl">
                {/* Header */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#3d2a1f] pb-6">
                    <div>
                        <Link
                            to="/home/categories"
                            className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-goldsoft transition-colors hover:text-gold"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Back to Menu
                        </Link>
                        <h1 className="text-3xl font-bold tracking-tight text-cream sm:text-4xl">
                            Your Cart
                        </h1>
                        <p className="mt-1 text-sm text-parchment">
                            {cart.length} {cart.length === 1 ? 'item' : 'items'} added
                        </p>
                    </div>

                    {cart.length > 0 && (
                        <button
                            type="button"
                            onClick={handleRemoveAll}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-red-500/40 bg-red-950/40 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-red-300 transition-colors hover:border-red-400 hover:bg-red-900/50 hover:text-red-200"
                        >
                            <Trash2 className="h-4 w-4" />
                            Remove All
                        </button>
                    )}
                </div>

                {/* Cart Content */}
                {cart.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-3xl border border-[#3d2a1f] bg-[#1a110c] px-6 py-16 text-center shadow-lg">
                        <ShoppingBag className="mb-4 h-12 w-12 text-gold" />
                        <h2 className="text-xl font-semibold text-cream">Your cart is empty</h2>
                        <p className="mt-2 max-w-md text-sm text-parchment">
                            Explore our menu and add your favorite dishes to the cart.
                        </p>
                        <Link to="/home/categories" className="btn mt-6 text-xs">
                            Browse Categories
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
                        {/* Left: Cart Items */}
                        <div className="space-y-4 lg:col-span-2">
                            {cart.map((item, index) => {
                                const qty = Number(item?.quantity || 1);
                                const lineTotal = Number(item?.price || 0) * qty;

                                return (
                                    <div
                                        key={`${item?._id || item?.name || 'item'}-${index}`}
                                        className="flex flex-col justify-between gap-4 rounded-2xl border border-[#3d2a1f] bg-[#1a110c] p-4 shadow-lg transition-colors hover:border-[#c9a063]/50 sm:flex-row sm:items-center sm:p-5"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="h-22 w-26 shrink-0 overflow-hidden rounded-xl bg-[#2e1e16]">
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>
                                            <div>
                                                {item.category && (
                                                    <span className="text-[11px] font-semibold uppercase tracking-wider text-goldsoft">
                                                        {item.category}
                                                    </span>
                                                )}
                                                <h2 className="text-lg font-semibold text-cream">
                                                    {item.name}
                                                </h2>
                                                <div className="mt-1.5 flex flex-wrap items-center gap-3">
                                                    <p className="text-base font-bold text-gold">
                                                        ${lineTotal}
                                                    </p>
                                                    <span className="rounded-full border border-[#3d2a1f] bg-[#241711] px-2.5 py-0.5 text-xs text-parchment">
                                                        ${item.price} &times; {qty}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-end gap-3">
                                            {item._id && (
                                                <Link
                                                    to={`/home/categories/details/${item._id}`}
                                                    className="btn-outline text-xs font-semibold"
                                                >
                                                    View
                                                </Link>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => handleRemove(index)}
                                                aria-label={`Remove ${item.name} from cart`}
                                                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-red-500/40 bg-red-950/40 text-red-300 transition-colors hover:border-red-400 hover:bg-red-900/50 hover:text-red-200"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Right: Order Summary */}
                        <div className="lg:col-span-1">
                            <OrderSummary
                                cart={cart}
                                totalPrice={totalPrice}
                                onClearCart={handleRemoveAll}
                            />
                        </div>
                    </div>
                )}

                {/* Chef's Recommendations Carousel: You May Like More */}
                <YouMayLikeCarousel cart={cart} />

                {/* Dining Perks */}
                <CartPerks />
            </div>
        </div>
    );
};

export default Cart;
