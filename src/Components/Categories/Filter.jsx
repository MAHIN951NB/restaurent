import React, { useState } from 'react';
import { Link, useLoaderData, useParams } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, SlidersHorizontal, X } from 'lucide-react';
import Main from './Main';
import Sidebar from './Sidebar';
import Search from './Search';

const Filter = () => {
    const loaderData = useLoaderData();
    const filteredData = Array.isArray(loaderData)
        ? loaderData
        : loaderData?.filteredData || [];
    const allData = Array.isArray(loaderData)
        ? loaderData
        : loaderData?.allData || [];

    const { name } = useParams();
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState(null);
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

    const search = (query) => {
        const trimmed = query.trim();
        setSearchQuery(query);

        if (!trimmed) {
            setSearchResults(null);
            return;
        }

        const words = trimmed.split(/\s+/).map(
            (word) => new RegExp(word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')
        );
        const list = Array.isArray(allData) ? allData : [];
        const matched = list.filter((item) =>
            words.every(
                (regex) => regex.test(item.name || '') || regex.test(item.category || '')
            )
        );
        setSearchResults(matched);
    };

    const handleClearSearch = () => {
        setSearchQuery('');
        setSearchResults(null);
    };

    return (
        <div className="pt-18 mocha select-none">
            {/* Mobile Filter Trigger */}
            <div className="flex items-center justify-between border-b border-[#3d2a1f] px-5 py-3 min-[796px]:hidden">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-goldsoft">
                    Menu Explorer
                </span>
                <button
                    type="button"
                    onClick={() => setMobileSidebarOpen(true)}
                    className="btn-outline inline-flex items-center gap-2 text-xs font-semibold"
                >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                    Categories &amp; Search
                </button>
            </div>

            {/* Mobile Slide-Over Sidebar */}
            <AnimatePresence>
                {mobileSidebarOpen && (
                    <div className="fixed inset-0 z-120 min-[796px]:hidden">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            onClick={() => setMobileSidebarOpen(false)}
                            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
                        />
                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="mocha relative z-10 h-full w-80 max-w-[85vw] overflow-y-auto border-r border-[#3d2a1f] shadow-2xl"
                        >
                            <button
                                type="button"
                                onClick={() => setMobileSidebarOpen(false)}
                                aria-label="Close sidebar"
                                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-[#3d2a1f] bg-[#1a110c] text-parchment hover:border-[#c9a063] hover:text-gold"
                            >
                                <X className="h-4 w-4" />
                            </button>
                            <Sidebar
                                data={allData}
                                search={search}
                                searchQuery={searchQuery}
                                setSearchQuery={setSearchQuery}
                                onItemSelect={() => setMobileSidebarOpen(false)}
                            />
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <main className="grid grid-cols-1 items-start min-[796px]:grid-cols-5">
                <aside className="mocha hidden h-screen min-[796px]:sticky min-[796px]:top-18 min-[796px]:col-span-1 min-[796px]:block">
                    <Sidebar
                        data={allData}
                        search={search}
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                    />
                </aside>

                <section className="mocha col-span-1 min-h-screen min-[796px]:col-span-4">
                    <AnimatePresence mode="wait">
                        {searchResults !== null ? (
                            <motion.div
                                key="filter-search-view"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.25 }}
                            >
                                <Search
                                    data={searchResults}
                                    query={searchQuery.trim()}
                                    onClear={handleClearSearch}
                                />
                            </motion.div>
                        ) : (
                            <motion.div
                                key={`filter-${name || 'all'}`}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.25 }}
                            >
                                <div className="flex flex-wrap items-center justify-between gap-4 px-5 pt-6 sm:px-8 lg:px-10">
                                    <Link
                                        to="/home/categories"
                                        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-goldsoft transition-colors hover:text-gold"
                                    >
                                        <ArrowLeft className="h-4 w-4" />
                                        All Categories
                                    </Link>

                                    <span className="rounded-full border border-[#c9a063]/50 bg-[#1a110c] px-4 py-1 text-xs font-semibold tracking-wide text-goldsoft">
                                        Category: {decodeURIComponent(name || '')} ({filteredData.length})
                                    </span>
                                </div>

                                {filteredData.length > 0 ? (
                                    <Main data={filteredData} allData={allData} />
                                ) : (
                                    <div className="px-5 py-16 text-center text-parchment sm:px-8 lg:px-10">
                                        No items found in this category.
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </section>
            </main>
        </div>
    );
};

export default Filter;
