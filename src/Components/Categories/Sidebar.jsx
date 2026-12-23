import React, { useState } from 'react';
import { Link } from 'react-router';
import { ChevronDown, ChevronRight, Search } from 'lucide-react';

const Sidebar = ({ data = [], search, searchQuery = '', setSearchQuery }) => {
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
            setOpen(open === categoryName ? null : categoryName);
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
        if (!val.trim() && search) {
            search('');
        }
    };

    return (
        <aside className="mocha w-full border-b border-[#3d2a1f] p-5 text-cream md:h-full md:overflow-y-auto md:border-b-0 md:border-r">
            <form onSubmit={handleSearchSubmit} className="mb-[15px] w-full">
                <div className="relative flex items-center">
                    <input
                        type="text"
                        value={query}
                        onChange={handleQueryChange}
                        placeholder="What are you looking for?"
                        className="w-full mt-10 rounded-full border border-[#3d2a1f] bg-[#1a110c] py-2.5 pl-4 pr-10 text-sm text-cream placeholder-[#8f7b69] shadow-sm outline-none transition-all duration-200 focus:border-[#c9a063] focus:ring-2 focus:ring-[#c9a063]/20"
                    />
                    <button
                        type="submit"
                        aria-label="Search menu"
                        className="absolute right-3 cursor-pointer text-gold transition-colors hover:text-goldsoft"
                    >
                        <Search className="h-4 w-4 mt-10" />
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
                {Object.entries(groupedCategories).map(([categoryName, items]) => (
                    <div key={categoryName}>
                        <button
                            onClick={() => handleToggle(categoryName)}
                            className={`btn-outline flex w-full items-center justify-between text-xs font-semibold shadow-[inset_0_2px_6px_rgba(0,0,0,0.45)] ${
                                open === categoryName ? 'border-[#c9a063] bg-[#1a110c] text-gold' : ''
                            }`}
                        >
                            <span>{categoryName}</span>
                            {open === categoryName ? (
                                <ChevronDown className="h-4 w-4 text-gold" />
                            ) : (
                                <ChevronRight className="h-4 w-4 text-goldsoft" />
                            )}
                        </button>

                        {open === categoryName && (
                            <div className="mt-2 ml-2 flex flex-col gap-1 border-l border-[#3d2a1f] pl-3">
                                {items.map((item) => (
                                    <Link
                                        key={item._id}
                                        to={`/home/categories/details/${item._id}`}
                                        className="cursor-pointer rounded-lg px-2.5 py-1.5 text-sm text-parchment transition-colors hover:bg-[#1a110c]/70 hover:text-goldsoft"
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </aside>
    );
};

export default Sidebar;
