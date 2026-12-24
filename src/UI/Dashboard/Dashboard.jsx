import { useContext, useEffect } from 'react';
import { Link } from 'react-router';
import {
    CalendarClock,
    CreditCard,
    Mail,
    MapPin,
    PackageCheck,
    Phone,
    ShoppingBag,
    Truck,
    User,
} from 'lucide-react';
import { contextprovider } from '../../Auth/AuthContext';

const Dashboard = () => {
    const { user, orders = [], setOrders, ordersLoading, setOrdersLoading } = useContext(contextprovider);

    useEffect(() => {
        if (!user?.email) {
            return;
        }

        let isMounted = true;
        setOrdersLoading(true);

        fetch(`http://localhost:3000/user/orders?email=${encodeURIComponent(user.email)}`)
            .then((res) => (res.ok ? res.json() : []))
            .then((data) => {
                if (isMounted) {
                    setOrders(Array.isArray(data) ? data : []);
                }
            })
            .catch(() => {
                // Keep existing orders in state if network request fails
            })
            .finally(() => {
                if (isMounted) {
                    setOrdersLoading(false);
                }
            });

        return () => {
            isMounted = false;
        };
    }, [user?.email, setOrders, setOrdersLoading]);

    const totalSpent = orders.reduce((sum, order) => sum + Number(order?.total || 0), 0);

    return (
        <div className="mocha min-h-screen w-full px-4 pt-28 pb-16 text-cream sm:px-8 lg:px-12">
            <div className="mx-auto max-w-6xl space-y-8">
                {/* Header & User Summary */}
                <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#3d2a1f] bg-[#1a110c] p-5 shadow-[0_20px_50px_rgba(0,0,0,0.45)] md:flex-row md:items-center sm:p-8">
                    <div className="flex min-w-0 items-center gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#c9a063]/60 bg-[#241711] text-gold sm:h-16 sm:w-16">
                            {user?.photoURL ? (
                                <img
                                    src={user.photoURL}
                                    alt={user.displayName || 'User avatar'}
                                    referrerPolicy="no-referrer"
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <User className="h-7 w-7" />
                            )}
                        </div>
                        <div className="min-w-0">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                                Member Dashboard
                            </p>
                            <h1 className="mt-1 truncate text-xl font-bold text-cream sm:text-3xl">
                                {user?.displayName || 'Valued Guest'}
                            </h1>
                            <p className="mt-1 flex items-center gap-1.5 break-all text-xs text-parchment sm:text-sm">
                                <Mail className="h-4 w-4 shrink-0 text-gold" />
                                <span>{user?.email}</span>
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        <div className="min-w-0 rounded-2xl border border-[#3d2a1f] bg-[#241711] px-4 py-3 text-center">
                            <p className="text-[10px] uppercase tracking-wider text-muted sm:text-[11px]">Orders</p>
                            <p className="mt-1 truncate text-base font-bold text-gold sm:text-xl">{orders.length}</p>
                        </div>
                        <div className="min-w-0 rounded-2xl border border-[#3d2a1f] bg-[#241711] px-4 py-3 text-center">
                            <p className="text-[10px] uppercase tracking-wider text-muted sm:text-[11px]">Spent</p>
                            <p className="mt-1 truncate text-base font-bold text-gold sm:text-xl">${totalSpent.toFixed(2)}</p>
                        </div>
                    </div>
                </div>

                {/* Orders Section */}
                <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#3d2a1f] pb-4">
                        <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                                Order History
                            </p>
                            <h2 className="mt-1 text-xl font-bold text-cream sm:text-2xl">
                                Your Placed Orders
                            </h2>
                        </div>
                        <Link to="/home/categories" className="btn-outline text-xs font-semibold">
                            Order More
                        </Link>
                    </div>

                    {ordersLoading && orders.length === 0 ? (
                        <div className="flex flex-col items-center justify-center rounded-3xl border border-[#3d2a1f] bg-[#1a110c] py-16">
                            <span className="loading loading-spinner loading-lg text-[#c9a063]" />
                            <p className="mt-3 text-sm text-parchment">Loading your orders...</p>
                        </div>
                    ) : orders.length === 0 ? (
                        <div className="flex flex-col items-center justify-center rounded-3xl border border-[#3d2a1f] bg-[#1a110c] px-6 py-16 text-center shadow-lg">
                            <ShoppingBag className="mb-4 h-12 w-12 text-gold" />
                            <h3 className="text-xl font-semibold text-cream">No orders placed yet</h3>
                            <p className="mt-2 max-w-md text-sm text-parchment">
                                Once you place an order, all your dishes and delivery details will appear right here.
                            </p>
                            <Link to="/home/categories" className="btn mt-6 text-xs">
                                Explore Menu
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                            {orders.map((order, index) => (
                                <div
                                    key={order?._id || `${order?.date || 'order'}-${index}`}
                                    className="flex min-w-0 flex-col rounded-3xl border border-[#3d2a1f] bg-[#1a110c] p-5 shadow-lg transition-colors hover:border-[#c9a063]/40 sm:p-6"
                                >
                                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#3d2a1f] pb-4">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-goldsoft">
                                                <PackageCheck className="h-4 w-4 text-gold" />
                                                <span>Order #{String(order?._id || index + 1).slice(-6)}</span>
                                            </div>
                                            <p className="flex items-center gap-1.5 text-xs text-parchment">
                                                <CalendarClock className="h-3.5 w-3.5 text-gold" />
                                                {order?.date || 'Just now'}
                                            </p>
                                        </div>

                                        <div className="text-right">
                                            <p className="text-[11px] uppercase tracking-wider text-muted">
                                                Total Paid
                                            </p>
                                            <p className="text-2xl font-bold text-gold">
                                                ${Number(order?.total || 0).toFixed(2)}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Delivery & Payment Meta */}
                                    <div className="mt-4 grid grid-cols-1 gap-3 rounded-2xl border border-[#3d2a1f] bg-[#241711] p-4 text-xs text-parchment sm:grid-cols-3">
                                        <div className="flex items-start gap-2">
                                            <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                                            <div>
                                                <p className="text-[10px] uppercase tracking-wider text-muted">Phone</p>
                                                <p className="text-cream">{order?.phone || 'N/A'}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <Truck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                                            <div>
                                                <p className="text-[10px] uppercase tracking-wider text-muted">Delivery</p>
                                                <p className="text-cream">
                                                    {order?.deliveryArea === 'inside'
                                                        ? 'Inside Dhaka'
                                                        : order?.deliveryArea === 'outside'
                                                          ? 'Outside Dhaka'
                                                          : order?.deliveryArea || 'N/A'}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <CreditCard className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                                            <div>
                                                <p className="text-[10px] uppercase tracking-wider text-muted">Payment</p>
                                                <p className="text-cream">{order?.paymentMethod || 'N/A'}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-2 sm:col-span-3">
                                            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                                            <div>
                                                <p className="text-[10px] uppercase tracking-wider text-muted">Address</p>
                                                <p className="text-cream">{order?.address || 'N/A'}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Ordered Items */}
                                    {Array.isArray(order?.items) && order.items.length > 0 && (
                                        <div className="mt-4 space-y-2.5">
                                            {order.items.map((item, itemIdx) => {
                                                const qty = Number(item?.quantity || 1);
                                                const itemTotal = Number(item?.price || 0) * qty;
                                                return (
                                                    <div
                                                        key={`${item?.productId || item?.name || 'dish'}-${itemIdx}`}
                                                        className="flex min-w-0 items-center justify-between gap-3 overflow-hidden rounded-2xl border border-[#3d2a1f] bg-[#241711] p-3"
                                                    >
                                                        <div className="flex min-w-0 flex-1 items-center gap-3">
                                                            {item?.image && (
                                                                <img
                                                                    src={item.image}
                                                                    alt={item.name}
                                                                    className="h-12 w-12 shrink-0 rounded-xl object-cover sm:h-14 sm:w-14"
                                                                />
                                                            )}
                                                            <div className="min-w-0 flex-1">
                                                                {item?.category && (
                                                                    <p className="truncate text-[10px] font-semibold uppercase tracking-wider text-goldsoft">
                                                                        {item.category}
                                                                    </p>
                                                                )}
                                                                <p className="truncate text-sm font-semibold text-cream">
                                                                    {item?.name}
                                                                </p>
                                                                <p className="text-xs text-parchment">
                                                                    ${item?.price} &times; {qty}
                                                                </p>
                                                            </div>
                                                        </div>
                                                        <span className="shrink-0 text-sm font-bold text-gold">
                                                            ${itemTotal.toFixed(2)}
                                                        </span>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
