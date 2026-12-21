import { use } from 'react';

const cardShapes = [
    'rounded-tr-[45%]',
    'rounded-tr-[45%] rounded-tl-[20%]',
    'rounded-tr-[30%] rounded-tl-[30%]',
];

const Design = ({ data }) => {
    const newdata = use(data);
    const items = [
        newdata?.[0] || {},
        newdata?.[1] || {},
        newdata?.[2] || {},
    ];

    return (
        <div className="min-h-142 flex flex-col w-[90%] m-auto">
            <div className="flex flex-1 flex-col md:flex-row gap-x-6 gap-y-8">
                {items.map((item, idx) => (
                    <div
                        key={item._id || idx}
                        className={`relative w-full min-h-[460px] overflow-hidden group border border-[#c9a063]/30 shadow-2xl ${cardShapes[idx]}`}
                    >
                        {item.image && (
                            <img
                                src={item.image}
                                alt={item.name || 'Culinary dish'}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/35" />

                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 gap-2.5">
                            <h2 className="text-3xl sm:text-4xl font-bold text-[#f3e9dc] leading-tight">
                                {item.name || 'Signature Plate'}
                            </h2>
                            <p className="text-lg sm:text-xl font-semibold text-[#e0c08a]">
                                {item.name || 'Chef Selection'}
                            </p>
                            <p className="text-sm sm:text-base font-medium text-[#cdbba5] max-w-xs line-clamp-2">
                                {item.description || 'Crafted with seasonal ingredients and rich house spices.'}
                            </p>
                            <p className="text-xs font-normal uppercase tracking-[0.25em] text-[#c9a063]">
                                {item.name || 'Maison Doré'}
                            </p>

                            <button className="btn !bg-transparent !bg-none !text-[#f3e9dc] border border-[#c9a063]/70 mt-3">
                                Explore
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Design;
