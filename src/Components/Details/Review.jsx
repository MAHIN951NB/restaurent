import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { MessageSquareQuote, Star, User } from 'lucide-react';

const Review = ({ productId }) => {
    const { id: paramId } = useParams();
    const targetId = productId || paramId;

    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!targetId) {
            setLoading(false);
            return;
        }

        let isMounted = true;
        setLoading(true);
        setError('');

        fetch(`http://localhost:3000/details/product/${targetId}/reviews`)
            .then((res) => {
                if (!res.ok) {
                    throw new Error('Failed to load reviews');
                }
                return res.json();
            })
            .then((data) => {
                if (isMounted) {
                    setReviews(Array.isArray(data) ? data : []);
                }
            })
            .catch((err) => {
                if (isMounted) {
                    setError(err?.message || 'Could not fetch reviews');
                }
            })
            .finally(() => {
                if (isMounted) {
                    setLoading(false);
                }
            });

        return () => {
            isMounted = false;
        };
    }, [targetId]);

    const averageRating =
        reviews.length > 0
            ? (
                  reviews.reduce((sum, item) => sum + Number(item?.rating || 0), 0) /
                  reviews.length
              ).toFixed(1)
            : '0.0';

    return (
        <section className="mt-12 rounded-3xl border border-[#3d2a1f] bg-[#1a110c] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:p-10">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#3d2a1f] pb-6">
                <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">
                        Guest Impressions
                    </p>
                    <h2 className="mt-1 text-2xl font-bold text-cream sm:text-3xl">
                        Customer Reviews
                    </h2>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-[#3d2a1f] bg-[#241711] px-4 py-2.5">
                    <div className="flex items-center gap-1 text-gold">
                        <Star className="h-4 w-4 fill-[#c9a063] text-[#c9a063]" />
                        <span className="text-lg font-bold text-cream">{averageRating}</span>
                    </div>
                    <span className="h-4 w-px bg-[#3d2a1f]" />
                    <span className="text-xs font-medium text-parchment">
                        {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
                    </span>
                </div>
            </div>

            {/* Content */}
            {loading ? (
                <div className="flex flex-col items-center justify-center py-12">
                    <span className="loading loading-spinner loading-md text-[#c9a063]" />
                    <p className="mt-3 text-xs uppercase tracking-[0.2em] text-parchment">
                        Loading reviews...
                    </p>
                </div>
            ) : error ? (
                <div className="mt-6 rounded-2xl border border-red-500/30 bg-red-950/30 px-4 py-4 text-sm text-red-200">
                    {error}
                </div>
            ) : reviews.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                    <MessageSquareQuote className="mb-3 h-10 w-10 text-gold/70" />
                    <p className="text-base font-semibold text-cream">No reviews yet</p>
                    <p className="mt-1 text-sm text-parchment">
                        Be the first guest to share your thoughts on this dish.
                    </p>
                </div>
            ) : (
                <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
                    {reviews.map((review, index) => {
                        const ratingValue = Math.max(
                            0,
                            Math.min(5, Math.round(Number(review?.rating || 0)))
                        );

                        return (
                            <article
                                key={review?._id || `${review?.username || 'user'}-${index}`}
                                className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#3d2a1f] bg-[#241711] p-5 transition-colors hover:border-[#c9a063]/50"
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#c9a063]/50 bg-[#1a110c] text-gold">
                                                <User className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <h3 className="text-sm font-semibold text-cream">
                                                    {review?.username || 'Anonymous Guest'}
                                                </h3>
                                                <div
                                                    className="mt-1 flex items-center gap-0.5"
                                                    aria-label={`Rated ${ratingValue} out of 5`}
                                                >
                                                    {[1, 2, 3, 4, 5].map((star) => (
                                                        <Star
                                                            key={star}
                                                            className={`h-3.5 w-3.5 ${
                                                                star <= ratingValue
                                                                    ? 'fill-[#c9a063] text-[#c9a063]'
                                                                    : 'text-[#3d2a1f]'
                                                            }`}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        <span className="rounded-full border border-[#3d2a1f] bg-[#1a110c] px-2.5 py-0.5 text-xs font-semibold text-goldsoft">
                                            {review?.rating ?? ratingValue}/5
                                        </span>
                                    </div>

                                    <p className="mt-4 text-sm leading-relaxed text-parchment">
                                        &ldquo;{review?.comment}&rdquo;
                                    </p>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}
        </section>
    );
};

export default Review;
