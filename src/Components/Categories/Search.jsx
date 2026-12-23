import React from 'react';
import { Link } from 'react-router';
import { Search as SearchIcon, X } from 'lucide-react';

const Search = ({ data = [], query = '', onClear }) => {
    return (
        <div className="mocha min-h-screen w-full px-5 py-8 sm:px-8 lg:px-10">
            {/* Header */}
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#3d2a1f] pb-6">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                        Search Results
                    </p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight text-cream sm:text-4xl">
                        Results for &ldquo;{query}&rdquo;
                    </h1>
                    <p className="mt-2 text-sm text-parchment">
                        Found {data.length} {data.length === 1 ? 'dish' : 'dishes'} matching your search.
                    </p>
                </div>

                {onClear && (
                    <button
                        type="button"
                        onClick={onClear}
                        className="btn-outline inline-flex items-center gap-2 text-xs font-semibold"
                    >
                        <X className="h-4 w-4" />
                        Clear Search
                    </button>
                )}
            </div>

            {data.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {data.map((list) => (
                        <Link
                            to={`/home/categories/details/${list._id}`}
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
                        </Link>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-[#3d2a1f] bg-[#1a110c] px-6 py-16 text-center">
                    <SearchIcon className="mb-3 h-10 w-10 text-gold" />
                    <h2 className="text-xl font-semibold text-cream">No dishes found</h2>
                    <p className="mt-1 text-sm text-parchment">
                        Try searching another dish name or category.
                    </p>
                    {onClear && (
                        <button
                            type="button"
                            onClick={onClear}
                            className="btn mt-6 text-xs"
                        >
                            Show All Menu
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

export default Search;
