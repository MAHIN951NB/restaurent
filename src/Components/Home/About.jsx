import { use } from 'react';

const About = ({ data }) => {
    const newdata = use(data);
    const mainItem = newdata?.[6] || newdata?.[0] || {};
    const sideItem = newdata?.[7] || newdata?.[2] || newdata?.[1] || {};

    return (
        <div className="min-h-150 grid grid-cols-1 md:grid-cols-3 gap-x-20 gap-y-8 w-[80%] m-auto">
            {/* Main Story Column (col-span-2) */}
            <div className="mt-20 md:col-span-2 relative min-h-[420px] rounded-3xl overflow-hidden border border-[#c9a063]/30 shadow-2xl group">
                {mainItem.image && (
                    <img
                        src={mainItem.image}
                        alt={mainItem.name || 'Our culinary story'}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-[#1a110c]/95 via-[#1a110c]/75 to-black/40" />

                <div className="relative z-10 h-full flex flex-col justify-between p-8 sm:p-12">
                    <div>
                        <span className="inline-block text-xs font-semibold uppercase tracking-[0.3em] text-[#e0c08a] mb-3">
                            Our Heritage
                        </span>
                        <p className="mea-culpa-regular text-3xl sm:text-4xl text-[#c9a063] leading-none mb-2">
                            A Taste of Tradition
                        </p>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#f3e9dc] leading-tight max-w-xl">
                            {mainItem.name || 'Crafted With Passion & Fire'}
                        </h2>
                        <p className="mt-4 text-sm sm:text-base font-normal text-[#cdbba5] max-w-lg leading-relaxed">
                            {mainItem.description ||
                                'Every dish tells a story of slow-simmered heritage, hand-roasted spices, and warm hospitality served at the heart of our kitchen.'}
                        </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-[#c9a063]/25 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex gap-8">
                            <div>
                                <p className="text-xl sm:text-2xl font-bold text-[#e0c08a]">15+</p>
                                <p className="text-xs uppercase tracking-wider text-[#8f7b69]">Years of Craft</p>
                            </div>
                            <div>
                                <p className="text-xl sm:text-2xl font-bold text-[#e0c08a]">100%</p>
                                <p className="text-xs uppercase tracking-wider text-[#8f7b69]">Fresh Ingredients</p>
                            </div>
                        </div>
                        <button className="btn">Our Story</button>
                    </div>
                </div>
            </div>

            {/* Side Spotlight Column */}
            <div className="mt-20 relative min-h-[420px] rounded-3xl overflow-hidden border border-[#c9a063]/30 shadow-2xl group">
                {sideItem.image && (
                    <img
                        src={sideItem.image}
                        alt={sideItem.name || 'Chef spotlight'}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a110c] via-[#1a110c]/50 to-transparent" />

                <div className="relative z-10 h-full flex flex-col justify-end p-8">
                    <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#c9a063] mb-2">
                        Chef&apos;s Pick
                    </span>
                    <h3 className="text-2xl font-bold text-[#f3e9dc] leading-snug">
                        {sideItem.name || 'Evening Tasting'}
                    </h3>
                    <p className="mt-2 text-sm text-[#cdbba5] line-clamp-3 leading-relaxed">
                        {sideItem.description ||
                            'Curated daily by our head chef using the finest seasonal produce.'}
                    </p>
                    <button className="btn-outline mt-5 w-fit text-xs font-semibold">
                        View Menu
                    </button>
                </div>
            </div>
        </div>
    );
};

export default About;
