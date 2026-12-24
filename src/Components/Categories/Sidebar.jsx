import React, { useState } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronRight, Search, X } from 'lucide-react';

const Sidebar = ({ data = [], search, searchQuery = '', setSearchQuery, onItemSelect }) => {
    const [open, setOpen] = useState(null);
    const [localQuery, setLocalQuery] = useState('');
    const query = setSearchQuery ? searchQuery : localQuery;
    const setQuery = setSearchQuery || setLocalQuery;

    const groupedCategories = data.reduce((acc, item) => {
        const categoryName = item.category || 'Other';
        if (!acc[categoryName]) {
            acc[categoryName] = [];
        }
        acc[categoryName].push(item);
        return acc;
    }, {});

    const handleToggle = (categoryName) => {
        if (categoryName) {
            setOpen((prev) => (prev === categoryName ? null : categoryName));
        }
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (search) {
            search(query);
        }
    };

    const handleQueryChange = (e) => {
        const val = e.target.value;
        setQuery(val);
        if (search) {
            search(val);
        }
    };

    const handleClear = () => {
        setQuery('');
        if (search) {
            search('');
        }
    };

    return (
        <aside className="mocha w-full border-b border-[#3d2a1f] p-5 text-cream md:h-full md:overflow-y-auto md:border-b-0 md:border-r">
            <form onSubmit={handleSearchSubmit} className="mb-[15px] w-full">
                <div className="relative mt-6 flex items-center md:mt-10">
                    <input
                        type="text"
                        value={query}
                        onChange={handleQueryChange}
                        placeholder="What are you looking for?"
                        className="w-full rounded-full border border-[#3d2a1f] bg-[#1a110c] py-2.5 pl-4 pr-16 text-sm text-cream placeholder-[#8f7b69] shadow-sm outline-none transition-all duration-200 focus:border-[#c9a063] focus:ring-2 focus:ring-[#c9a063]/20"
                    />
                    {query && (
                        <button
                            type="button"
                            onClick={handleClear}
                            aria-label="Clear search"
                            className="absolute right-9 cursor-pointer text-muted transition-colors hover:text-cream"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    )}
                    <button
                        type="submit"
                        aria-label="Search menu"
                        className="absolute right-3 cursor-pointer text-gold transition-colors hover:text-goldsoft"
                    >
                        <Search className="h-4 w-4" />
                    </button>
                </div>
            </form>

            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                Filter Menu
            </p>
            <h2 className="mt-1 mb-6 text-xl font-bold tracking-tight text-cream">
                Categories
            </h2>

            <div className="flex flex-col gap-3">
                {Object.entries(groupedCategories).map(([categoryName, items]) => {
                    const isOpen = open === categoryName;
                    return (
                        <div key={categoryName}>
                            <button
                                type="button"
                                onClick={() => handleToggle(categoryName)}
                                aria-expanded={isOpen}
                                className={`btn-outline flex w-full items-center justify-between text-xs font-semibold shadow-[inset_0_2px_6px_rgba(0,0,0,0.45)] transition-all duration-300 ${
                                    isOpen ? 'border-[#c9a063] bg-[#1a110c] text-gold' : ''
                                }`}
                            >
                                <span>{categoryName}</span>
                                <ChevronRight
                                    className={`h-4 w-4 transition-transform duration-300 ease-out ${
                                        isOpen ? 'rotate-90 text-gold' : 'rotate-0 text-goldsoft'
                                    }`}
                                />
                            </button>

                            <AnimatePresence initial={false}>
                                {isOpen && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                                        className="overflow-hidden"
                                    >
                                        <div className="mt-2 ml-2 flex flex-col gap-1 border-l border-[#3d2a1f] pl-3 pb-1">
                                            {items.map((item, idx) => (
                                                <motion.div
                                                    key={item._id}
                                                    initial={{ opacity: 0, x: -6 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{
                                                        duration: 0.2,
                                                        delay: Math.min(idx * 0.03, 0.2),
                                                    }}
                                                >
                                                    <Link
                                                        to={`/home/categories/details/${item._id}`}
                                                        onClick={onItemSelect}
                                                        className="block cursor-pointer rounded-lg px-2.5 py-1.5 text-sm text-parchment transition-all duration-200 hover:translate-x-1 hover:bg-[#1a110c]/70 hover:text-goldsoft"
                                                    >
                                                        {item.name}
                                                    </Link>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    );
                })}
            </div>
        </aside>
    );
};

export default Sidebar;
