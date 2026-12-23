import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
import { ArrowRight, Sparkles } from 'lucide-react';

const YouMayLikeCarousel = ({ cart = [] }) => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;
        fetch('http://localhost:3000/categories')
            .then((res) => res.json())
            .then((data) => {
                if (!isMounted) return;
                const list = Array.isArray(data) ? data : [];
                const cartIds = new Set(cart.map((c) => c?._id).filter(Boolean));
                const filtered = list.filter((item) => !cartIds.has(item?._id));
                setItems(filtered.length > 0 ? filtered : list);
                setLoading(false);
            })
            .catch(() => {
                if (isMounted) setLoading(false);
            });

        return () => {
            isMounted = false;
        };
    }, [cart]);

    if (loading) {
        return (
            <section className="mt-16 border-t border-[#3d2a1f] pt-12">
                <div className="mb-8 text-center">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                        Chef&apos;s Recommendations
                    </p>
                    <h2 className="mea-culpa-regular mt-2 text-3xl text-cream">
                        You May Like More
                    </h2>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {[1, 2, 3].map((n) => (
                        <div
                            key={n}
                            className="h-72 animate-pulse rounded-2xl border border-[#3d2a1f] bg-[#1a110c]"
                        />
                    ))}
                </div>
            </section>
        );
    }

    if (items.length === 0) return null;

    return (
        <section className="mt-16 border-t border-[#3d2a1f] pt-12">
            <div className="mb-8 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
                <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                        <Sparkles className="h-3.5 w-3.5" />
                        Chef&apos;s Recommendations
                    </p>
                    <h2 className="mea-culpa-regular mt-1 text-3xl text-cream">
                        You May Like More
                    </h2>
                </div>

                <Link
                    to="/home/categories"
                    className="btn-outline inline-flex items-center gap-2 text-xs font-semibold"
                >
                    Explore Full Menu
                    <ArrowRight className="h-4 w-4" />
                </Link>
            </div>

            <Splide
                aria-label="You May Like More"
                options={{
                    type: items.length > 3 ? 'loop' : 'slide',
                    perPage: 3,
                    gap: '1.25rem',
                    autoplay: true,
                    pauseOnHover: true,
                    breakpoints: {
                        1024: {
                            perPage: 2,
                        },
                        768: {
                            perPage: 1,
                        },
                    },
                }}
            >
                {items.map((dish, idx) => (
                    <SplideSlide key={dish?._id || idx}>
                        <Link
                            to={`/home/categories/details/${dish._id}`}
                            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#3d2a1f] bg-[#1a110c] shadow-lg transition-all duration-300 hover:border-[#c9a063]/70"
                        >
                            <div className="relative h-56 w-full overflow-hidden bg-[#2e1e16]">
                                <img
                                    src={dish.image}
                                    alt={dish.name}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                {dish.category && (
                                    <span className="absolute left-3 top-3 rounded-full border border-[#c9a063]/50 bg-[#1a110c]/85 px-3 py-1 text-xs font-medium tracking-wide text-goldsoft backdrop-blur-sm">
                                        {dish.category}
                                    </span>
                                )}
                            </div>

                            <div className="flex flex-1 items-center justify-between gap-3 p-4">
                                <div className="min-w-0">
                                    <h3 className="truncate text-base font-semibold text-cream transition-colors group-hover:text-goldsoft">
                                        {dish.name}
                                    </h3>
                                    <p className="mt-0.5 text-xs text-muted">
                                        Tap to select quantity
                                    </p>
                                </div>
                                <span className="shrink-0 text-lg font-bold text-gold">
                                    ${dish.price}
                                </span>
                            </div>
                        </Link>
                    </SplideSlide>
                ))}
            </Splide>
        </section>
    );
};

export default YouMayLikeCarousel;
