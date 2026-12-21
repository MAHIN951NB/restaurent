import React from 'react';
import { Search } from 'lucide-react';

const Main = ({ data }) => {
    return (
        <div className="mocha min-h-screen w-full px-5 py-8 sm:px-8 lg:px-10">
            {/* Header & Top-Right Search Input */}
            <div className="mb-8 flex flex-col gap-5 border-b border-[#3d2a1f] pb-6 md:flex-row md:items-end md:justify-between">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                        Culinary Collection
                    </p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight text-cream sm:text-4xl">
                        Explore Our Menu
                    </h1>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-parchment">
                        Handcrafted dishes, signature grills, and refreshing pairings prepared fresh to order.
                    </p>
                </div>

                <div className="w-full md:w-80">
                    <div className="relative flex items-center">
                        <Search className="pointer-events-none absolute left-4 h-4 w-4 text-gold" />
                        <input
                            type="text"
                            placeholder="What are you looking for?"
                            className="w-full rounded-full border border-[#3d2a1f] bg-[#1a110c] py-3 pl-11 pr-4 text-sm text-cream placeholder-[#8f7b69] shadow-sm outline-none transition-all duration-200 focus:border-[#c9a063] focus:ring-2 focus:ring-[#c9a063]/20"
                        />
                    </div>
                </div>
            </div>

            {/* Responsive Menu Cards Grid */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {data.map((list) => (
                    <div
                        key={list._id}
                        className="group flex flex-col overflow-hidden rounded-2xl border border-[#3d2a1f] bg-[#1a110c] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#c9a063]/70 hover:shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
                    >
                        {/* Image */}
                        <div className="relative h-52 w-full overflow-hidden bg-[#2e1e16]">
                            <img
                                src={list.image}
                                alt={list.name}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <span className="absolute left-3 top-3 rounded-full border border-[#c9a063]/50 bg-[#1a110c]/85 px-3 py-1 text-xs font-medium tracking-wide text-goldsoft backdrop-blur-sm">
                                {list.category}
                            </span>
                        </div>

                        {/* Card Body */}
                        <div className="flex flex-1 flex-col justify-between p-5">
                            <div>
                                <h2 className="text-lg font-semibold leading-snug text-cream transition-colors group-hover:text-goldsoft">
                                    {list.name}
                                </h2>
                                <p className="mt-1 text-xs uppercase tracking-wider text-muted">
                                    {list.category}
                                </p>
                            </div>

                            <div className="mt-5 flex items-center justify-between border-t border-[#3d2a1f] pt-4">
                                <div>
                                    <span className="block text-[11px] uppercase tracking-wider text-muted">
                                        Price
                                    </span>
                                    <span className="text-xl font-bold text-gold">
                                        ${list.price}
                                    </span>
                                </div>

                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                                        list.stock > 0
                                            ? 'border border-[#a6693a]/50 bg-[#2e1e16] text-goldsoft'
                                            : 'border border-red-500/40 bg-red-950/40 text-red-300'
                                    }`}
                                >
                                    {list.stock > 0 ? `Stock: ${list.stock}` : 'Out of Stock'}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Main;
