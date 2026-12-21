import { use } from 'react';

const SplitCards = ({ data }) => {
    const newdata = use(data);
    const leftItem = newdata?.[4] || newdata?.[0] || {};
    const rightItem = newdata?.[5] || newdata?.[1] || {};
    const bgImage = leftItem.image || rightItem.image || newdata?.[0]?.image;

    return (
        <section className="relative bg-black overflow-hidden py-16 sm:py-20 md:py-24 my-16">
            {/* Blurred Background Image */}
            {bgImage && (
                <img
                    src={bgImage}
                    alt={leftItem.name || 'Featured culinary showcase'}
                    className="absolute inset-0 w-full h-full object-cover blur-md scale-105 opacity-55"
                />
            )}

            {/* Dark Gradient Overlay for Contrast */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-[#1a110c]/60 to-black/80" />

            {/* Responsive Centered Split Card */}
            <div className="relative z-10 w-[92%] sm:w-[85%] lg:w-[70%] mx-auto rounded-3xl overflow-hidden border border-[#c9a063]/35 shadow-2xl flex flex-col md:flex-row">
                {/* Left Split Panel */}
                <div className="w-full md:w-1/2 mr-auto bg-[#241711]/90 backdrop-blur-sm text-white p-8 sm:p-10 md:p-12 flex flex-col justify-between gap-6">
                    <div>
                        <span className="inline-block text-xs font-semibold uppercase tracking-[0.28em] text-[#e0c08a] mb-3">
                            Chef&apos;s Signature
                        </span>
                        <p className="mea-culpa-regular text-3xl sm:text-4xl text-[#c9a063] leading-none mb-2">
                            Crafted to Savor
                        </p>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#f3e9dc] leading-tight">
                            {leftItem.name || 'Artisan Tasting Plate'}
                        </h2>
                        <p className="mt-4 text-sm sm:text-base font-normal text-[#cdbba5] leading-relaxed">
                            {leftItem.description ||
                                'Slow-cooked flavors layered with roasted spices, warm aromatics, and a delicate house glaze.'}
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#c9a063]/20">
                        <div>
                            <p className="text-xs uppercase tracking-widest text-[#8f7b69] font-semibold">
                                Serving Style
                            </p>
                            <p className="text-base sm:text-lg font-semibold text-[#e0c08a]">
                                Freshly Plated Daily
                            </p>
                        </div>
                        <button className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#c9a063] to-[#a6693a] text-[#1a110c] text-xs sm:text-sm font-bold uppercase tracking-wider hover:brightness-110 transition cursor-pointer">
                            Reserve Table
                        </button>
                    </div>
                </div>

                {/* Right Split Panel */}
                <div className="w-full md:w-1/2 ml-auto bg-gradient-to-br from-[#c9a063] via-[#b8864b] to-[#a6693a] text-[#1a110c] p-8 sm:p-10 md:p-12 flex flex-col justify-between gap-6">
                    {rightItem.image && (
                        <div className="h-44 sm:h-52 w-full rounded-2xl overflow-hidden shadow-lg border border-[#1a110c]/15">
                            <img
                                src={rightItem.image}
                                alt={rightItem.name || 'Featured dish'}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    )}

                    <div>
                        <span className="inline-block text-xs font-bold uppercase tracking-[0.25em] text-[#241711]/80 mb-2">
                            House Pairing
                        </span>
                        <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#1a110c] leading-snug">
                            {rightItem.name || 'Golden Reserve Pairing'}
                        </h3>
                        <p className="mt-3 text-sm sm:text-base font-medium text-[#241711]/90 leading-relaxed">
                            {rightItem.description ||
                                'Balanced notes of caramelized spice and velvety richness crafted to complement every course.'}
                        </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-[#1a110c]/20">
                        <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#241711]">
                            Evening Special
                        </span>
                        <span className="text-lg sm:text-xl font-bold text-[#1a110c]">
                            Limited Batch
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SplitCards;
